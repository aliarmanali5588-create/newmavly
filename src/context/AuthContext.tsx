import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import {
  isSupabaseConfigured,
  supabase,
  supabaseUrl,
} from '../lib/supabaseClient';
import {
  buildOAuthCallbackUrl,
  clearOAuthFlowState,
  describeOAuthError,
  DEFAULT_AUTH_DESTINATION,
  getAuthOrigin,
  getEnabledOAuthProviders,
  isOAuthProviderOption,
  logAuthDiagnostic,
  rememberOAuthDestination,
  rememberOAuthFlow,
  sanitizeRedirectPath,
  type OAuthProviderOption,
} from '../lib/authOAuth';

export type { OAuthProviderOption } from '../lib/authOAuth';

export type AuthStatus =
  | 'loading'
  | 'authenticated'
  | 'unauthenticated'
  | 'unavailable';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  accessToken: string | null;
  isLoading: boolean;
  status: AuthStatus;
  isSupabaseConfigured: boolean;
  retrySessionRestore: () => void;
  signInWithOAuth: (
    provider: OAuthProviderOption,
    options?: { next?: string }
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Upper bound for a single session-restore attempt. Supabase retries transient
// network failures internally with backoff; without a bound, a real outage can
// leave the UI on "Checking your session…" for a very long time.
const SESSION_RESTORE_TIMEOUT_MS = 4000;
const SESSION_RESTORE_MAX_ATTEMPTS = 2;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<AuthStatus>(
    isSupabaseConfigured ? 'loading' : 'unauthenticated'
  );
  const [restoreNonce, setRestoreNonce] = useState(0);

  const isLoading = status === 'loading';

  const retrySessionRestore = useCallback(() => {
    setRestoreNonce((nonce) => nonce + 1);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setSession(null);
      setStatus('unauthenticated');
      return;
    }

    let cancelled = false;
    let sawExplicitEvent = false;
    let retryTimer: number | null = null;

    const client = supabase;

    setStatus('loading');

    // `INITIAL_SESSION` is intentionally ignored. Supabase emits it with a
    // `null` session both when there is genuinely no session and when session
    // recovery failed transiently (offline, aborted request, Supabase outage).
    // Treating that event as authoritative would log a valid user out during a
    // temporary outage. The restore routine below owns the initial decision.
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((event, nextSession) => {
      if (cancelled) return;
      if (event === 'INITIAL_SESSION') return;

      // Any real auth event (including a cross-tab broadcast) supersedes a
      // still-pending initial restore.
      sawExplicitEvent = true;
      setSession(nextSession ?? null);
      setStatus(nextSession ? 'authenticated' : 'unauthenticated');

      logAuthDiagnostic('auth_state_change', {
        event,
        has_session: Boolean(nextSession),
        provider:
          typeof nextSession?.user?.app_metadata?.provider === 'string'
            ? nextSession.user.app_metadata.provider
            : null,
      });
    });

    const restoreSession = async (attempt: number): Promise<void> => {
      let timedOut = false;
      let timeoutId: number | null = null;

      const sessionPromise = client.auth.getSession();
      const timeoutPromise = new Promise<null>((resolve) => {
        timeoutId = window.setTimeout(() => {
          timedOut = true;
          resolve(null);
        }, SESSION_RESTORE_TIMEOUT_MS);
      });

      let outcome: Awaited<typeof sessionPromise> | null = null;
      try {
        outcome = await Promise.race([sessionPromise, timeoutPromise]);
      } catch {
        outcome = null;
      } finally {
        if (timeoutId !== null) {
          window.clearTimeout(timeoutId);
        }
      }

      if (cancelled) return;

      if (outcome && !outcome.error && !timedOut) {
        logAuthDiagnostic('auth_restore_result', {
          attempt,
          has_session: Boolean(outcome.data.session),
          superseded: sawExplicitEvent,
        });

        if (sawExplicitEvent) return;

        setSession(outcome.data.session ?? null);
        setStatus(outcome.data.session ? 'authenticated' : 'unauthenticated');
        return;
      }

      // If a slow restoration eventually succeeds, adopt it instead of leaving
      // the user on the recoverable error screen.
      if (timedOut) {
        sessionPromise
          .then((result) => {
            if (cancelled || sawExplicitEvent || result.error) return;
            if (!result.data.session) return;
            logAuthDiagnostic('auth_restore_recovered', { attempt });
            setSession(result.data.session);
            setStatus('authenticated');
          })
          .catch(() => {
            // The user still has the manual retry action.
          });
      }

      logAuthDiagnostic('auth_restore_attempt_failed', {
        attempt,
        timed_out: timedOut,
        error_name: outcome?.error?.name ?? null,
      });

      // Transient failures are retried briefly before surfacing a recoverable
      // "unavailable" state. A refresh-token rejection is permanent and
      // `getSession` resolves without a session instead of throwing, so it
      // still results in the normal signed-out state.
      if (attempt < SESSION_RESTORE_MAX_ATTEMPTS - 1) {
        retryTimer = window.setTimeout(
          () => void restoreSession(attempt + 1),
          900
        );
        return;
      }

      setStatus((previous) =>
        previous === 'authenticated' ? previous : 'unavailable'
      );
    };

    void restoreSession(0);

    return () => {
      cancelled = true;
      if (retryTimer !== null) {
        window.clearTimeout(retryTimer);
      }
      subscription.unsubscribe();
    };
  }, [restoreNonce]);

  const signInWithOAuth = useCallback(
    async (
      provider: OAuthProviderOption,
      options: { next?: string } = {}
    ): Promise<{ error: string | null }> => {
      if (!supabase) {
        return {
          error:
            'Supabase authentication is not configured yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
        };
      }

      if (typeof window === 'undefined') {
        return { error: 'OAuth sign-in is only available in the browser.' };
      }

      // The provider is always the explicit argument supplied by the clicked
      // button. There is no shared mutable provider state to overwrite.
      if (!isOAuthProviderOption(provider)) {
        logAuthDiagnostic('oauth_invalid_provider', { provider: String(provider) });
        return { error: describeOAuthError('unsupported provider') };
      }

      const destination = sanitizeRedirectPath(
        options.next ?? DEFAULT_AUTH_DESTINATION
      );
      const origin = getAuthOrigin();
      const redirectTo = buildOAuthCallbackUrl(destination, origin);

      // Fail fast (with friendly copy) when the Supabase project has not
      // enabled this provider, instead of landing on a raw JSON error page.
      const providers = await getEnabledOAuthProviders();
      if (providers && providers[provider] === false) {
        logAuthDiagnostic('oauth_provider_disabled', { provider });
        return { error: describeOAuthError('provider is not enabled') };
      }

      try {
        logAuthDiagnostic('oauth_start', {
          provider,
          origin,
          destination,
          provider_settings: providers ? 'available' : 'unavailable',
        });

        // Keep control of the navigation until the flow id and destination
        // have been recorded. This also avoids a redirect racing the state
        // update in the click handler.
        const { data, error } = await supabase.auth.signInWithOAuth({
          provider,
          options: {
            redirectTo,
            skipBrowserRedirect: true,
          },
        });

        if (error) {
          logAuthDiagnostic('oauth_start_failed', {
            provider,
            error_code: error.code ?? null,
          });
          return {
            error: describeOAuthError(error.code, error.message),
          };
        }

        if (!data?.url) {
          return {
            error: describeOAuthError(
              'oauth_error',
              'The authentication provider did not return a sign-in URL.'
            ),
          };
        }

        // Defense in depth: only navigate to the configured Supabase project.
        let authUrl: URL;
        try {
          authUrl = new URL(data.url);
        } catch {
          return { error: describeOAuthError('oauth_error') };
        }

        // `skipBrowserRedirect` adds a control flag intended for callers that
        // open the URL themselves. It is not part of the provider flow; remove
        // it before navigating so Supabase performs its normal 302 redirect.
        authUrl.searchParams.delete('skip_http_redirect');

        let expectedSupabaseOrigin = '';
        try {
          expectedSupabaseOrigin = new URL(supabaseUrl).origin;
        } catch {
          expectedSupabaseOrigin = '';
        }

        if (
          !/^https?:$/.test(authUrl.protocol) ||
          (expectedSupabaseOrigin && authUrl.origin !== expectedSupabaseOrigin)
        ) {
          logAuthDiagnostic('oauth_unexpected_origin', {
            provider,
            auth_host: authUrl.host,
          });
          return { error: describeOAuthError('oauth_error') };
        }

        rememberOAuthDestination(destination);
        rememberOAuthFlow(provider, data.flowId ?? null);

        logAuthDiagnostic('oauth_redirect', {
          provider,
          flow_id_present: Boolean(data.flowId),
          auth_host: authUrl.host,
        });

        window.location.assign(authUrl.toString());
        return { error: null };
      } catch (err) {
        clearOAuthFlowState();
        logAuthDiagnostic('oauth_exception', {
          provider,
          error_name: err instanceof Error ? err.name : 'unknown',
        });
        return {
          error: describeOAuthError(
            'network',
            err instanceof Error ? err.message : ''
          ),
        };
      }
    },
    []
  );

  const signOut = useCallback(async () => {
    clearOAuthFlowState();
    if (!supabase) return;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        // Offline or already-revoked sessions still have to clear this device,
        // otherwise the next refresh would silently sign the user back in.
        await supabase.auth.signOut({ scope: 'local' });
      }
    } catch {
      try {
        await supabase.auth.signOut({ scope: 'local' });
      } catch {
        // Ignore: local state is still cleared below.
      }
    } finally {
      setSession(null);
      setStatus('unauthenticated');
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      accessToken: session?.access_token ?? null,
      isLoading,
      status,
      isSupabaseConfigured,
      retrySessionRestore,
      signInWithOAuth,
      signOut,
    }),
    [
      session,
      isLoading,
      status,
      retrySessionRestore,
      signInWithOAuth,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
