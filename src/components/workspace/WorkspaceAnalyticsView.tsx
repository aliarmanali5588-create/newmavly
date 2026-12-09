import React from 'react';
import { BarChart3 } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';

interface WorkspaceAnalyticsViewProps {
  onManageDomains: () => void;
}

export const WorkspaceAnalyticsView: React.FC<WorkspaceAnalyticsViewProps> = ({
  onManageDomains,
}) => {
  return (
    <div className="mx-auto max-w-[820px] space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
          Analytics
        </h1>
        <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
          Traffic and visitor insights for this project.
        </p>
      </div>

      {/* Honest Empty State — Zero fabricated numbers or charts */}
      <section className="flex min-h-[280px] sm:min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-10 sm:px-6 sm:py-14 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
          <BarChart3 className="h-6 w-6" strokeWidth={1.75} />
        </span>

        <h2 className="mt-4 text-[18px] font-semibold text-[var(--color-text-primary)]">
          Publish your site first.
        </h2>

        <p className="mt-2 max-w-[440px] text-[13.5px] leading-[1.6] text-[var(--color-text-secondary)]">
          Analytics information will become available after your website is
          published and receives visitor activity.
        </p>

        <div className="mt-6">
          <MavlyButton
            type="button"
            variant="primary"
            size="md"
            onClick={onManageDomains}
          >
            Manage Domains
          </MavlyButton>
        </div>
      </section>
    </div>
  );
};
