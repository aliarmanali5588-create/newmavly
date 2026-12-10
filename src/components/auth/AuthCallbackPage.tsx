import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../../lib/supabaseClient';
import {
  DEFAULT_AUTH_DESTINATION,
  describeOAuthError,
  readRawNextParam,
  readRememberedOAuthDestination,
  sanitizeRedirectPath,
} from '../../lib/authOAuth';
import { MavlyLogo } from '../MavlyLogo';

/**
 * Handles the redirect from Supabase OAuth for both Google and GitHub.
 *
 * Supabase's client (with `detectSessionInUrl` + PKCE) may exchange the code
 * during initialization; this page waits for that, falls back to an explicit
 * exchange, verifies the user, then leaves the callback (so it can never loop).
 */
export const AuthCallbackPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isCompleting, setIsCompleting] = useState(true);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    let cancelled = false;

    const fail = (message: string) => {
      if (cancelled) return;
      setError(message);
      setIsCompleting(false);
    };

    if (!isSupabaseConfigured || !supabase) {
      fail(
        'Authentication is not configured. Please contact support if this continues.'
      );
      return;
    }

    const client = supabase;
    const rawNext = readRawNextParam();
    const next = rawNext
      ? sanitizeRedirectPath(rawNext)
      : readRememberedOAuthDestination() ?? DEFAULT_AUTH_DESTINATION;
    const query = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));

    const providerError = query.get('error') ?? hash.get('error');
    const providerErrorDescription =
      query.get('error_description') ?? hash.get('error_description');

    if (providerError || providerErrorDescription) {
      fail(describeOAuthError(providerError, providerErrorDescription));
      return;
    }

    const completeSignIn = async () => {
      try {
        // Resolves after the Supabase client finishes URL detection, including
        // the automatic PKCE code exchange when it already ran.
        const { data: initial, error: initialError } =
          await client.auth.getSession();
        if (initialError) throw initialError;

        if (!initial.session) {
          const code = query.get('code');
          if (code) {
            const { data, error: exchangeError } =
              await client.auth.exchangeCodeForSession(code);
            if (exchangeError) throw exchangeError;
            if (!data.session) {
              throw new Error('The sign-in session could not be established.');
            }
          } else {
            // Fallback for providers configured with the implicit flow.
            const accessToken = hash.get('access_token');
            const refreshToken = hash.get('refresh_token');
            if (!accessToken || !refreshToken) {
              throw new Error(
                'The sign-in link is missing its authorization code.'
              );
            }
            const { error: setSessionError } = await client.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });
            if (setSessionError) throw setSessionError;
          }
        }

        const { data: verified, error: verifyError } =
          await client.auth.getSession();
        if (verifyError) throw verifyError;
        if (!verified.session?.user) {
          throw new Error('We could not verify your session.');
        }

        if (cancelled) return;
        setIsCompleting(false);
        window.location.replace(next);
      } catch (err) {
        const message = err instanceof Error ? err.message : '';
        const code =
          err && typeof err === 'object' && 'code' in err
            ? String((err as { code?: unknown }).code ?? '')
            : '';
        fail(describeOAuthError(code, message));
      }
    };

    void completeSignIn();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-[var(--color-background)] px-4 py-10">
      <section
        aria-label={error ? 'Sign-in problem' : 'Completing sign-in'}
        aria-live="polite"
        className="w-full max-w-[400px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center shadow-[var(--color-shadow-card)] sm:p-9"
      >
        <div className="mb-7 flex justify-center">
          <MavlyLogo size="auth" />
        </div>

        {error ? (
          <>
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3 py-2.5 text-left text-[12.5px] text-[var(--color-danger)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href="/login"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[14px] font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)]/45 hover:text-[var(--color-accent)]"
              >
                Back to sign in
              </a>
              <a
                href="/"
                className="text-[12.5px] font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                Return to Mavly
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center gap-2 text-[14px] font-medium text-[var(--color-text-primary)]">
              <Loader2
                aria-hidden="true"
                className="h-4 w-4 animate-spin text-[var(--color-accent)]"
                strokeWidth={2}
              />
              <span>Completing sign-in…</span>
            </div>
            <p className="mt-2 text-[12.5px] text-[var(--color-text-muted)]">
              {isCompleting
                ? 'Securing your Mavly session.'
                : 'Redirecting to your workspace.'}
            </p>
          </>
        )}
      </section>
    </main>
  );
};
