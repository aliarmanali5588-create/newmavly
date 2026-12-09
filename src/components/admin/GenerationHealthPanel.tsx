import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  Layers,
  RefreshCw,
  Server,
} from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import { MetricCard } from './MetricCard';
import {
  GENERATION_PERFORMANCE_PERIODS,
  SAMPLE_GENERATION_ERRORS,
  type GenerationHealthPeriod,
  type GenerationHealthSnapshot,
  type WorkerStatusState,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface GenerationHealthPanelProps {
  health: GenerationHealthSnapshot;
  onRefreshSample: () => void;
  onSetSampleWorkerState: (status: WorkerStatusState) => void;
}

export const GenerationHealthPanel: React.FC<GenerationHealthPanelProps> = ({
  health,
  onRefreshSample,
  onSetSampleWorkerState,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [period, setPeriod] = useState<GenerationHealthPeriod>('7d');
  const [refreshCount, setRefreshCount] = useState(0);

  const perf = GENERATION_PERFORMANCE_PERIODS[period];
  const maxBar = Math.max(
    ...perf.points.map((p) => p.successful + p.failed),
    1
  );

  const handleRefresh = () => {
    setRefreshCount((prev) => prev + 1);
    onRefreshSample();
  };

  const workerStatusTone =
    health.workerStatus === 'Online'
      ? 'border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
      : health.workerStatus === 'Offline'
      ? 'border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] text-[var(--color-danger)]'
      : 'border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] text-[var(--color-text-secondary)]';

  return (
    <div className="space-y-6">
      {/* Page Header + Refresh Button */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[24px]">
            Generation Health
          </h2>
          <p className="mt-1 text-[13.5px] text-[var(--color-text-secondary)]">
            Website generation queue, worker state, and illustrative run metrics
            (Sample data only).
          </p>
        </div>

        <MavlyButton variant="secondary" size="sm" onClick={handleRefresh}>
          <motion.span
            animate={
              shouldReduceMotion ? undefined : { rotate: refreshCount * 360 }
            }
            transition={{ duration: 0.4, ease: easeMinimal }}
            className="inline-flex"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.85} />
          </motion.span>
          <span>Refresh Sample</span>
        </MavlyButton>
      </div>

      {/* Honest Telemetry Disclaimer */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[12.5px] leading-[1.5] text-[var(--color-text-secondary)]">
        <span className="font-semibold text-[var(--color-text-primary)]">
          Demo / Sample Data Notice:
        </span>{' '}
        No live generation worker, Railway API, or Supabase health endpoint is
        connected. Worker status defaults to{' '}
        <span className="font-medium text-[var(--color-text-primary)]">Unknown</span> unless
        switched locally to preview state styles.
      </div>

      {/* A. Worker Status Panel */}
      <section
        aria-labelledby="worker-status-heading"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-divider)] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
              <Server className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <div>
              <h3
                id="worker-status-heading"
                className="text-[15.5px] font-semibold text-[var(--color-text-primary)]"
              >
                Worker Status
              </h3>
              <p className="text-[12px] text-[var(--color-text-muted)] tabular-nums">
                {health.refreshedAt}
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Preview worker status state"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-0.5"
          >
            {(['Unknown', 'Online', 'Offline'] as const).map((st) => {
              const active = health.workerStatus === st;
              return (
                <button
                  key={st}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetSampleWorkerState(st)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    active
                      ? 'border border-[var(--color-divider)] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {st} (Demo)
                </button>
              );
            })}
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3.5">
            <dt className="text-[11.5px] text-[var(--color-text-muted)]">
              Generation Worker Status
            </dt>
            <dd className="mt-1.5">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[12px] font-medium ${workerStatusTone}`}
              >
                {health.workerStatus} · Sample state
              </span>
            </dd>
          </div>

          <div className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3.5">
            <dt className="text-[11.5px] text-[var(--color-text-muted)]">Last Heartbeat</dt>
            <dd className="mt-1 text-[13px] font-medium text-[var(--color-text-primary)]">
              {health.lastHeartbeat}
            </dd>
          </div>

          <div className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3.5">
            <dt className="text-[11.5px] text-[var(--color-text-muted)]">
              Current Worker Mode
            </dt>
            <dd className="mt-1 text-[13px] font-medium text-[var(--color-text-primary)]">
              {health.workerMode}
            </dd>
          </div>

          <div className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3.5">
            <dt className="text-[11.5px] text-[var(--color-text-muted)]">Queue Status</dt>
            <dd className="mt-1 text-[13px] font-medium text-[var(--color-text-primary)]">
              {health.queueStatus}
            </dd>
          </div>
        </dl>
      </section>

      {/* B. Queue Overview Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Pending Jobs"
          value={String(health.pendingJobs)}
          helperText="Sample queued generations"
          icon={Clock}
        />
        <MetricCard
          label="Running Jobs"
          value={String(health.runningJobs)}
          helperText="Sample in-progress builds"
          icon={Activity}
        />
        <MetricCard
          label="Completed Jobs"
          value={health.completedJobs.toLocaleString('en-US')}
          helperText="Illustrative finished runs"
          icon={CheckCircle2}
        />
        <MetricCard
          label="Failed Jobs"
          value={String(health.failedJobs)}
          helperText="Illustrative failed runs"
          icon={AlertCircle}
        />
      </div>

      {/* C. Generation Performance Chart */}
      <section
        aria-labelledby="gen-perf-heading"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-divider)] pb-4">
          <div>
            <h3
              id="gen-perf-heading"
              className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
            >
              Generation Performance
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
              Illustrative successful vs failed runs ({perf.label})
            </p>
          </div>

          <div
            role="group"
            aria-label="Generation performance period"
            className="inline-flex flex-wrap items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-0.5"
          >
            {(['24h', '7d', '30d'] as const).map((id) => {
              const active = period === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPeriod(id)}
                  className={`cursor-pointer rounded-md px-3 py-1 text-[12px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    active
                      ? 'border border-[var(--color-divider)] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {GENERATION_PERFORMANCE_PERIODS[id].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 border-b border-[var(--color-divider)] pb-4 sm:grid-cols-3">
          <div>
            <p className="text-[12px] text-[var(--color-text-muted)]">
              Successful Generations (Demo)
            </p>
            <p className="mt-0.5 text-[20px] font-semibold text-[var(--color-text-primary)] tabular-nums">
              {perf.successful.toLocaleString('en-US')}
            </p>
          </div>
          <div>
            <p className="text-[12px] text-[var(--color-text-muted)]">
              Failed Generations (Demo)
            </p>
            <p className="mt-0.5 text-[20px] font-semibold text-[var(--color-warning)] tabular-nums">
              {perf.failed.toLocaleString('en-US')}
            </p>
          </div>
          <div>
            <p className="text-[12px] text-[var(--color-text-muted)]">
              Generation Success Rate (Demo)
            </p>
            <p className="mt-0.5 text-[20px] font-semibold text-[var(--color-accent)] tabular-nums">
              {perf.successRate}
            </p>
          </div>
        </div>

        {/* Clean Bar Chart */}
        <motion.div
          key={period}
          initial={shouldReduceMotion ? false : { opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22, ease: easeMinimal }}
          className="mt-5"
        >
          <div className="flex h-[170px] items-end gap-2 border-b border-[var(--color-divider)] pb-2 sm:gap-5">
            {perf.points.map((pt) => {
              const total = pt.successful + pt.failed;
              const totalPct = Math.max(10, Math.round((total / maxBar) * 100));
              const failRatio = total > 0 ? (pt.failed / total) * 100 : 0;

              return (
                <div
                  key={pt.label}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-[11px] font-medium text-[var(--color-text-secondary)] tabular-nums">
                    {pt.successful}
                  </span>
                  <div
                    className="flex w-full max-w-[44px] flex-col justify-end overflow-hidden rounded-t-md bg-[var(--color-accent-tint)]"
                    style={{ height: `${totalPct}%` }}
                    title={`${pt.label}: ${pt.successful} successful, ${pt.failed} failed (Sample)`}
                  >
                    {pt.failed > 0 && (
                      <div
                        className="w-full bg-[#D97706]/80"
                        style={{ height: `${Math.max(failRatio, 6)}%` }}
                      />
                    )}
                    <div className="w-full flex-1 bg-[var(--color-accent)]" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-2 flex items-center gap-2 sm:gap-5">
            {perf.points.map((pt) => (
              <div
                key={pt.label}
                className="flex-1 text-center text-[10.5px] sm:text-[11px] text-[var(--color-text-muted)] tabular-nums"
              >
                {pt.label}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* D. Recent Generation Errors Table */}
      <section
        aria-labelledby="gen-errors-heading"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] px-4 py-4 sm:px-5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 shrink-0 text-[var(--color-accent)]" strokeWidth={1.85} />
            <h3
              id="gen-errors-heading"
              className="text-[15.5px] font-semibold text-[var(--color-text-primary)]"
            >
              Recent Generation Errors (Fictional Examples)
            </h3>
          </div>
          <span className="text-[11.5px] text-[var(--color-text-muted)]">
            Illustrative sample log
          </span>
        </div>

        <div className="overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[11.5px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                <th scope="col" className="px-4 py-3">
                  Run ID
                </th>
                <th scope="col" className="px-4 py-3">
                  Error Code
                </th>
                <th scope="col" className="px-4 py-3">
                  Error Summary
                </th>
                <th scope="col" className="px-4 py-3">
                  Timestamp
                </th>
                <th scope="col" className="px-4 py-3">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-divider)] text-[13px]">
              {SAMPLE_GENERATION_ERRORS.map((err) => (
                <tr key={err.runId}>
                  <td className="px-4 py-3 font-mono text-[12px] font-medium text-[var(--color-text-primary)]">
                    {err.runId}
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-[var(--color-text-secondary)]">
                    {err.errorCode}
                  </td>
                  <td className="px-4 py-3 text-[var(--color-text-secondary)]">{err.summary}</td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)] tabular-nums">
                    {err.timestamp}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--color-text-secondary)]">
                      {err.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
