import React from 'react';
import { Info, Plug, ShieldCheck } from 'lucide-react';

interface ConnectorsPanelProps {
  projectId: string | null;
}

export const ConnectorsPanel: React.FC<ConnectorsPanelProps> = ({
  projectId,
}) => {
  return (
    <div className="mx-auto max-w-[760px] space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Connectors
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Integrations for your generated application.
          </p>
        </div>
        <span className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-text-muted)]">
          {projectId ? 'Totalum V2' : 'No live project'}
        </span>
      </div>

      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
            <Plug className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <h2 className="text-[15px] font-semibold text-[var(--color-text-primary)]">
              Connector management is not exposed by the Totalum V2 API
            </h2>
            <p className="mt-1.5 text-[13px] leading-[1.65] text-[var(--color-text-secondary)]">
              There is no documented project connector endpoint to list,
              configure or disconnect integrations for this project. This screen
              therefore shows no connection state: displaying “connected”
              providers here would be invented.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3.5">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--color-text-primary)]">
            <Info className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            How integrations are actually wired
          </p>
          <p className="mt-1.5 text-[12.5px] leading-[1.65] text-[var(--color-text-secondary)]">
            Connectors are configured inside the generated application &mdash; in
            its server code and environment secrets through the Totalum agent or
            Code workspace. Provider status is owned by each provider&apos;s
            dashboard and is never mirrored here.
          </p>
        </div>

        <p className="mt-4 flex items-start gap-1.5 text-[11.5px] leading-[1.6] text-[var(--color-text-muted)]">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          No provider keys, credentials or secret values are ever sent to the
          browser by Mavly.
        </p>
      </section>
    </div>
  );
};
