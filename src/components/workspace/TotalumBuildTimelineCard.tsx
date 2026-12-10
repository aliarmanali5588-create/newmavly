import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileCode2,
  KeyRound,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import type {
  TotalumChangedFile,
  TotalumProgressStep,
} from '../../services/totalumApi';

export interface LiveBuildTimelineState {
  status: string;
  stage: string;
  message: string | null;
  steps: TotalumProgressStep[];
  changedFiles: TotalumChangedFile[];
  secretsNeeded: Array<
    string | { key?: string; name?: string; description?: string }
  >;
  buildError: string | null;
  creditsSpent: number | null;
  isPolling: boolean;
  pollingTimedOut: boolean;
  retryInSeconds: number | null;
  pollError: string | null;
  needsAuth?: boolean;
}

interface TotalumBuildTimelineCardProps {
  state: LiveBuildTimelineState;
  onRefreshStatus: () => void;
  onResumePolling: () => void;
  onNavigateLogin?: () => void;
  onOpenSampleWorkspace?: () => void;
}

function formatStageLabel(stage: string, status: string): string {
  const raw = (stage || status || 'queued').toLowerCase();
  const labels: Record<string, string> = {
    init: 'Starting agent',
    queued: 'Queued',
    provisioning: 'Provisioning sandbox',
    sandbox: 'Preparing sandbox',
    starting: 'Starting agent',
    thinking: 'Planning architecture',
    working: 'Writing files',
    running: 'Building app',
    build: 'Compiling Next.js app',
    deploy: 'Deploying preview worker',
    fixing: 'Fixing build issue',
    'wrapping-up': 'Wrapping up',
    'entry-page': 'Finalizing entry page',
    finishing: 'Finishing run',
    deploying: 'Publishing to production',
    migration: 'Applying database migration',
    upload: 'Uploading build',
    probe: 'Verifying live site',
    done: 'Build complete',
    completed: 'Build complete',
    idle: 'Ready',
    error: 'Build failed',
    failed: 'Build failed',
    cancelled: 'Cancelled',
    incomplete: 'Build incomplete',
  };
  return labels[raw] ?? raw.charAt(0).toUpperCase() + raw.slice(1);
}

function getFileActionBadge(action?: string): {
  label: string;
  className: string;
} {
  const norm = (action ?? 'edit').toLowerCase();
  if (norm === 'create' || norm === 'add') {
    return {
      label: 'Create',
      className:
        'bg-[var(--color-accent-tint)] text-[var(--color-accent)] border-[var(--color-accent)]/25',
    };
  }
  if (norm === 'delete' || norm === 'remove') {
    return {
      label: 'Delete',
      className:
        'bg-[var(--color-danger-bg)] text-[var(--color-danger)] border-[var(--color-danger-border)]',
    };
  }
  return {
    label: 'Edit',
    className:
      'bg-[var(--color-surface-subtle)] text-[var(--color-text-secondary)] border-[var(--color-border)]',
  };
}

export const TotalumBuildTimelineCard: React.FC<
  TotalumBuildTimelineCardProps
> = ({
  state,
  onRefreshStatus,
  onResumePolling,
  onNavigateLogin,
  onOpenSampleWorkspace,
}) => {
  const normalizedStatus = (state.status || '').toLowerCase();
  const isError =
    normalizedStatus === 'error' ||
    normalizedStatus === 'failed' ||
    Boolean(state.buildError);
  const isDone =
    !isError &&
    (normalizedStatus === 'done' ||
      normalizedStatus === 'completed' ||
      normalizedStatus === 'idle');

  const stageLabel = formatStageLabel(state.stage, state.status);
  const recentSteps = state.steps.slice(-6);
  const recentFiles = state.changedFiles.slice(0, 8);

  return (
    <section
      aria-label="Live build activity"
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3.5"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          {isError ? (
            <AlertTriangle
              className="h-4 w-4 shrink-0 text-[var(--color-danger)]"
              strokeWidth={1.85}
            />
          ) : isDone ? (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
              strokeWidth={1.85}
            />
          ) : (
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-[var(--color-accent)]"
              strokeWidth={1.85}
            />
          )}
          <div className="min-w-0">
            <h3 className="truncate text-[12.5px] font-semibold text-[var(--color-text-primary)]">
              {stageLabel}
            </h3>
            {state.creditsSpent !== null && (
              <p className="text-[11px] text-[var(--color-text-muted)] tabular-nums">
                {state.creditsSpent} credits used
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onRefreshStatus}
          title="Refresh build status"
          aria-label="Refresh build status"
          className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 text-[11px] font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-accent)]/45 hover:text-[var(--color-text-primary)]"
        >
          <RefreshCw className="h-3 w-3" strokeWidth={1.85} />
          <span>Sync</span>
        </button>
      </div>

      {state.message && (
        <p className="mt-2.5 text-[12.5px] leading-[1.5] text-[var(--color-text-secondary)]">
          {state.message}
        </p>
      )}

      {/* Rate-limit / Timeout / Polling Error Notices */}
      {state.retryInSeconds !== null && state.retryInSeconds > 0 && (
        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-2 text-[11.5px] text-[var(--color-text-secondary)]">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
          <span className="tabular-nums">
            Rate limit cooldown — retrying automatically in{' '}
            {state.retryInSeconds}s.
          </span>
        </div>
      )}

      {state.pollingTimedOut && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-2 text-[11.5px] text-[var(--color-text-secondary)]">
          <span>Build polling paused after 45 minutes.</span>
          <button
            type="button"
            onClick={onResumePolling}
            className="cursor-pointer font-medium text-[var(--color-accent)] hover:underline"
          >
            Resume status check
          </button>
        </div>
      )}

      {state.pollError && (
        <div
          role="alert"
          className="mt-2.5 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-2.5 py-2 text-[12px] text-[var(--color-danger)]"
        >
          <p>{state.pollError}</p>
          {state.needsAuth && (onNavigateLogin || onOpenSampleWorkspace) && (
            <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-[var(--color-danger-border)]/50 pt-2">
              {onNavigateLogin && (
                <button
                  type="button"
                  onClick={onNavigateLogin}
                  className="cursor-pointer font-semibold underline hover:opacity-80"
                >
                  Sign in to Mavly
                </button>
              )}
              {onOpenSampleWorkspace && (
                <button
                  type="button"
                  onClick={onOpenSampleWorkspace}
                  className="cursor-pointer font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  Open Sample Workspace
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {state.buildError && (
        <div
          role="alert"
          className="mt-2.5 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-2.5 py-2 text-[12px] text-[var(--color-danger)]"
        >
          <p className="font-medium">Build issue detected</p>
          <p className="mt-0.5 break-words opacity-90">{state.buildError}</p>
        </div>
      )}

      {/* Secrets Needed Notice */}
      {state.secretsNeeded.length > 0 && (
        <div className="mt-3 rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent-tint-soft)] px-2.5 py-2 text-[12px]">
          <div className="flex items-center gap-1.5 font-medium text-[var(--color-text-primary)]">
            <KeyRound className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            <span>Environment secrets requested</span>
          </div>
          <ul className="mt-1 space-y-0.5 text-[11.5px] text-[var(--color-text-secondary)]">
            {state.secretsNeeded.map((item, idx) => {
              const label =
                typeof item === 'string'
                  ? item
                  : item.key || item.name || 'SECRET';
              const desc =
                typeof item === 'string' ? undefined : item.description;
              return (
                <li key={`${label}-${idx}`} className="font-mono text-[11px]">
                  {label}
                  {desc ? ` — ${desc}` : ''}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Recent Build Steps */}
      {recentSteps.length > 0 && (
        <div className="mt-3 space-y-1.5 border-t border-[var(--color-divider)] pt-2.5">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
            Agent steps
          </p>
          <ul className="space-y-1">
            {recentSteps.map((step, idx) => {
              const text = step.file
                ? `${step.kind ?? 'edit'} · ${step.file}`
                : step.task
                  ? `${step.kind ?? 'command'} · ${step.task}`
                  : step.title ||
                    step.label ||
                    step.message ||
                    `Step ${idx + 1}`;
              const stepStatus =
                step.status ??
                (step.ok === true ? 'done' : step.ok === false ? 'error' : '');
              return (
                <li
                  key={step.id || step.at || `${text}-${idx}`}
                  className="flex items-start gap-2 text-[12px] text-[var(--color-text-secondary)]"
                >
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      stepStatus === 'done' || stepStatus === 'completed'
                        ? 'bg-[var(--color-accent)]'
                        : stepStatus === 'error' || stepStatus === 'failed'
                          ? 'bg-[var(--color-danger)]'
                          : 'bg-[var(--color-text-muted)]'
                    }`}
                  />
                  <span className="min-w-0 flex-1 break-words">{text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Changed Files */}
      {recentFiles.length > 0 && (
        <div className="mt-3 space-y-1.5 border-t border-[var(--color-divider)] pt-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
              Changed files
            </p>
            <span className="text-[11px] text-[var(--color-text-muted)] tabular-nums">
              {state.changedFiles.length} total
            </span>
          </div>
          <ul className="space-y-1">
            {recentFiles.map((file, idx) => {
              const badge = getFileActionBadge(file.change ?? file.action);
              const added = file.added ?? file.linesAdded;
              const removed = file.removed ?? file.linesRemoved;
              return (
                <li
                  key={`${file.path}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-md px-1.5 py-1 text-[11.5px] hover:bg-[var(--color-surface-subtle)]"
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]" />
                    <span className="truncate font-mono text-[11px] text-[var(--color-text-primary)]">
                      {file.path}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 tabular-nums">
                    {(typeof added === 'number' ||
                      typeof removed === 'number') && (
                      <span className="text-[10.5px] text-[var(--color-text-muted)]">
                        {typeof added === 'number' ? `+${added}` : ''}
                        {typeof added === 'number' &&
                        typeof removed === 'number'
                          ? ' / '
                          : ''}
                        {typeof removed === 'number' ? `-${removed}` : ''}
                      </span>
                    )}
                    <span
                      className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
};
