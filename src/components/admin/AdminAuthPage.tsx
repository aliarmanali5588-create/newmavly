import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import { MavlyLogo } from '../MavlyLogo';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured } from '../../lib/supabaseClient';
import { ADMIN_ROUTES } from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const GoogleIcon: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

interface AdminAuthPageProps {
  onNavigate: (path: string) => void;
  redirectedFromGuard?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
}

export const AdminAuthPage: React.FC<AdminAuthPageProps> = ({
  redirectedFromGuard = false,
  errorMessage = null,
  onRetry,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { signInWithOAuth } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const displayError = error ?? errorMessage;

  const handleGoogleSignIn = async () => {
    if (isSigningIn) return;
    setError(null);

    if (!isSupabaseConfigured) {
      setError(
        'Supabase authentication is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'
      );
      return;
    }

    setIsSigningIn(true);
    const result = await signInWithOAuth('google', {
      next: ADMIN_ROUTES.overview,
    });
    if (result.error) {
      setError(result.error);
      setIsSigningIn(false);
      return;
    }
    // A successful start navigates the browser to Google. Keep the disabled
    // state until the redirect happens so the button cannot double-submit.
  };

  return (
    <main className="flex min-h-[100dvh] w-full flex-col items-center justify-center bg-[var(--color-background)] px-4 py-10 text-[var(--color-text-primary)] sm:px-5 sm:py-12">
      <motion.section
        aria-labelledby="admin-auth-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.42, ease: easeMinimal }}
        className="w-full max-w-[420px] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 shadow-[var(--color-shadow-card)] sm:p-9"
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5">
            <MavlyLogo size="auth" />
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-accent)]">
              Admin
            </span>
          </div>

          <h1
            id="admin-auth-heading"
            className="mt-7 text-[23px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] text-balance"
          >
            Welcome to Mavly Admin.
          </h1>
          <p className="mt-2.5 text-[14px] leading-[1.55] text-[var(--color-text-secondary)]">
            Sign in to manage your platform, users and business operations.
          </p>
        </div>

        {redirectedFromGuard && (
          <div
            role="status"
            className="mt-5 rounded-lg border border-[var(--color-accent)]/25 bg-[var(--color-accent-tint-soft)] px-3.5 py-2.5 text-[12.5px] leading-[1.45] text-[var(--color-text-secondary)]"
          >
            Sign in with the authorized Google account to continue to the admin
            console.
          </div>
        )}

        {displayError && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3.5 py-2.5 text-[12.5px] leading-[1.45] text-[var(--color-danger)]"
          >
            {displayError}
          </div>
        )}

        {/* ONLY ONE authentication button: Continue with Google */}
        <div className="mt-7">
          <MavlyButton
            type="button"
            variant="secondary"
            size="lg"
            fullWidth
            onClick={onRetry ?? handleGoogleSignIn}
            disabled={isSigningIn}
          >
            {onRetry ? null : <GoogleIcon />}
            <span>
              {onRetry
                ? 'Retry verification'
                : isSigningIn
                  ? 'Redirecting to Google…'
                  : 'Continue with Google'}
            </span>
          </MavlyButton>
        </div>

        {/* Security Notice */}
        <div className="mt-7 border-t border-[var(--color-divider)] pt-5">
          <div className="flex items-start gap-2.5 rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
              strokeWidth={1.85}
            />
            <div className="text-[12px] leading-[1.5] text-[var(--color-text-secondary)]">
              <p className="font-medium text-[var(--color-text-primary)]">
                Restricted administrator access
              </p>
              <p className="mt-0.5 text-[var(--color-text-muted)]">
                Google sign-in is verified by Supabase Auth. Only the single
                authorized administrator email can open this console.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
};
