import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import { MavlyLogo } from '../MavlyLogo';
import {
  supportDestinationIsExternal,
  supportDestinationUrl,
} from '../../lib/supportDestination';

interface SuspendedAccountPageProps {
  reason: string | null;
  onSignOut: () => void;
}

export const SuspendedAccountPage: React.FC<SuspendedAccountPageProps> = ({
  reason,
  onSignOut,
}) => {
  const openSupport = () => {
    if (supportDestinationIsExternal) {
      window.open(supportDestinationUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    window.location.assign(supportDestinationUrl);
  };

  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-[var(--color-background)] px-4 py-10">
      <section
        aria-live="polite"
        className="w-full max-w-[440px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center shadow-[var(--color-shadow-card)] sm:p-9"
      >
        <div className="flex justify-center">
          <MavlyLogo size="auth" />
        </div>

        <span className="mx-auto mt-7 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] text-[var(--color-danger)]">
          <ShieldAlert className="h-6 w-6" strokeWidth={1.85} />
        </span>

        <h1 className="mt-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)]">
          Account Suspended
        </h1>
        <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--color-text-secondary)]">
          Your Mavly account has been temporarily suspended by our
          administration team.
        </p>

        <div className="mt-5 rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-3 text-left text-[12.5px] leading-[1.5] text-[var(--color-text-secondary)]">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
            Reason
          </p>
          <p className="mt-1 text-[var(--color-text-primary)]">
            {reason || 'No additional reason was provided.'}
          </p>
        </div>

        <p className="mt-4 text-[12.5px] leading-[1.55] text-[var(--color-text-muted)]">
          If you believe this action was taken by mistake or need assistance,
          please contact our support team.
        </p>

        <div className="mt-6 space-y-2.5">
          <MavlyButton
            type="button"
            variant="primary"
            size="lg"
            fullWidth
            onClick={openSupport}
          >
            Contact Support
          </MavlyButton>
          <MavlyButton
            type="button"
            variant="secondary"
            size="md"
            fullWidth
            onClick={onSignOut}
          >
            Sign out
          </MavlyButton>
        </div>
      </section>
    </main>
  );
};
