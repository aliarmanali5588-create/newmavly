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

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  accessToken: string | null;
  isLoading: boolean;
  isSupabaseConfigured: boolean;
  signInWithOAuth: (
    provider: OAuthProviderOption,
    options?: { next?: string }
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!isMounted) return;
        setSession(data.session ?? null);
        setIsLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setSession(null);
        setIsLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return;
      logAuthDiagnostic('auth_state_change', {
        event,
        has_session: Boolean(nextSession),
        provider:
          typeof nextSession?.user?.app_metadata?.provider === 'string'
            ? nextSession.user.app_metadata.provider
            : null,
      });
      setSession(nextSession ?? null);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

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
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      accessToken: session?.access_token ?? null,
      isLoading,
      isSupabaseConfigured,
      signInWithOAuth,
      signOut,
    }),
    [session, isLoading, signInWithOAuth, signOut]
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
