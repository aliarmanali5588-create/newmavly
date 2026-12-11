import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Loader2,
  RefreshCw,
  Server,
} from 'lucide-react';
import {
  getProjectUsage,
  getSiteAnalytics,
  type ProjectUsage,
  type SiteAnalytics,
} from '../../../services/totalumWorkspaceApi';
import { TotalumApiClientError } from '../../../services/totalumApi';

interface AnalyticsPanelProps {
  accessToken: string | null;
  projectId: string | null;
  onManageDomains: () => void;
}

const TRAFFIC_METRICS = [
  'page_views',
  'hits',
  'uniques',
  'errors',
  'bytes',
  'ttfb_p50',
] as const;

// Totalum accepts at most 4 metrics per analytics request.
const METRIC_SETS = [
  ['page_views', 'uniques', 'errors', 'bytes'],
  ['hits', 'ttfb_p50'],
] as const;

function mergeSeries(
  base: SiteAnalytics | null,
  extra: SiteAnalytics | null
): SiteAnalytics | null {
  if (!base && !extra) return null;
  const merged = new Map<string, Record<string, number | string>>();
  for (const point of [...(base?.series ?? []), ...(extra?.series ?? [])]) {
    const key = String(point.t ?? '');
    merged.set(key, { ...(merged.get(key) ?? {}), ...point });
  }
  return {
    ...(base ?? {}),
    ...(extra ?? {}),
    series: Array.from(merged.values()).sort((a, b) =>
      String(a.t ?? '').localeCompare(String(b.t ?? ''))
    ),
  };
}

function describeError(err: unknown, fallback: string): string {
  if (err instanceof TotalumApiClientError) return err.message;
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

function numberValue(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(
    value
  );
}

function formatBytes(value: number): string {
  if (value <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(units.length - 1, Math.floor(Math.log(value) / Math.log(1024)));
  return `${(value / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({
  accessToken,
  projectId,
  onManageDomains,
}) => {
  const [rangeDays, setRangeDays] = useState<7 | 30>(7);
  const [analytics, setAnalytics] = useState<SiteAnalytics | null>(null);
  const [topPages, setTopPages] = useState<SiteAnalytics | null>(null);
  const [usage, setUsage] = useState<ProjectUsage | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const range = useMemo(() => {
    const to = new Date();
    const from = new Date(to.getTime() - rangeDays * 24 * 60 * 60 * 1000);
    return { from: from.toISOString(), to: to.toISOString() };
  }, [rangeDays]);

  useEffect(() => {
    if (!accessToken || !projectId) {
      setAnalytics(null);
      setTopPages(null);
      setUsage(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    void Promise.allSettled([
      getSiteAnalytics(accessToken, projectId, {
        ...range,
        granularity: 'day',
        metric: [...METRIC_SETS[0]],
        env: 'live',
      }),
      getSiteAnalytics(accessToken, projectId, {
        ...range,
        granularity: 'day',
        metric: [...METRIC_SETS[1]],
        env: 'live',
      }),
      getSiteAnalytics(accessToken, projectId, {
        ...range,
        dimension: 'path',
        metric: ['page_views'],
        limit: 10,
        env: 'live',
      }),
      getProjectUsage(accessToken, projectId, {
        ...range,
        groupBy: 'day',
        env: 'all',
      }),
    ]).then(([seriesA, seriesB, topResult, usageResult]) => {
      if (cancelled) return;

      setAnalytics(
        mergeSeries(
          seriesA.status === 'fulfilled' ? seriesA.value : null,
          seriesB.status === 'fulfilled' ? seriesB.value : null
        )
      );

      if (topResult.status === 'fulfilled') setTopPages(topResult.value);
      else setTopPages(null);

      if (usageResult.status === 'fulfilled') setUsage(usageResult.value);
      else setUsage(null);

      if (
        seriesA.status === 'rejected' &&
        seriesB.status === 'rejected' &&
        topResult.status === 'rejected' &&
        usageResult.status === 'rejected'
      ) {
        setError(
          describeError(
            seriesA.reason,
            'Unable to load analytics for this project.'
          )
        );
      }
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [accessToken, projectId, range, refreshKey]);

  const totals = useMemo(() => {
    const series = analytics?.series ?? [];
    const sums: Record<string, number> = {};
    const ttfbSamples: number[] = [];
    for (const point of series) {
      for (const metric of TRAFFIC_METRICS) {
        if (metric === 'ttfb_p50') {
          const value = numberValue(point[metric]);
          if (value > 0) ttfbSamples.push(value);
          continue;
        }
        sums[metric] = (sums[metric] ?? 0) + numberValue(point[metric]);
      }
    }
    sums.ttfb_p50 =
      ttfbSamples.length > 0
        ? ttfbSamples.reduce((a, b) => a + b, 0) / ttfbSamples.length
        : 0;
    return sums;
  }, [analytics]);

  const hasTraffic =
    (analytics?.series?.length ?? 0) > 0 ||
    (analytics?.top?.length ?? 0) > 0 ||
    (topPages?.top?.length ?? 0) > 0;

  const usageDimensions = usage?.dimensions ?? [];
  const infrastructure = usage?.infrastructure;

  return (
    <div className="mx-auto max-w-[900px] space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Analytics
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Website traffic and infrastructure usage reported by Totalum.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-0.5">
            {([7, 30] as const).map((days) => (
              <button
                key={days}
                type="button"
                onClick={() => setRangeDays(days)}
                aria-pressed={rangeDays === days}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                  rangeDays === days
                    ? 'bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {days}d
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRefreshKey((key) => key + 1)}
            disabled={!accessToken || !projectId || loading}
            aria-label="Refresh analytics"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {!accessToken || !projectId ? (
        <section className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
            <BarChart3 className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <h2 className="mt-4 text-[18px] font-semibold text-[var(--color-text-primary)]">
            Open a live project.
          </h2>
          <p className="mt-2 max-w-[440px] text-[13.5px] leading-[1.6] text-[var(--color-text-secondary)]">
            Traffic and usage are read from Totalum for the project you own.
          </p>
        </section>
      ) : error ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3.5 py-2.5 text-[12.5px] text-[var(--color-danger)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </div>
      ) : (
        <>
          <section aria-label="Website traffic" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                Website traffic
              </h2>
              <span className="text-[11.5px] text-[var(--color-text-muted)]">
                {analytics?.approximate?.uniques
                  ? 'Unique visitors are approximate'
                  : `Last ${rangeDays} days`}
              </span>
            </div>

            {loading && !analytics ? (
              <div className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-10 text-[12.5px] text-[var(--color-text-muted)]">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading analytics…
              </div>
            ) : !hasTraffic ? (
              <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-8 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
                  <BarChart3 className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-3 text-[15px] font-semibold text-[var(--color-text-primary)]">
                  No traffic recorded
                </h3>
                <p className="mt-1.5 max-w-[420px] text-[12.5px] leading-[1.6] text-[var(--color-text-secondary)]">
                  Analytics appear after the published site receives visits.
                  Nothing is simulated here.
                </p>
                <button
                  type="button"
                  onClick={onManageDomains}
                  className="mt-4 cursor-pointer text-[12.5px] font-medium text-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
                >
                  Manage Domains
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                  {[
                    { label: 'Page views', value: formatNumber(totals.page_views ?? 0) },
                    { label: 'Hits', value: formatNumber(totals.hits ?? 0) },
                    { label: 'Unique visitors', value: formatNumber(totals.uniques ?? 0) },
                    { label: 'Errors', value: formatNumber(totals.errors ?? 0) },
                    { label: 'Bandwidth', value: formatBytes(totals.bytes ?? 0) },
                    {
                      label: 'TTFB p50',
                      value:
                        (totals.ttfb_p50 ?? 0) > 0
                          ? `${formatNumber(totals.ttfb_p50 ?? 0)} ms`
                          : '—',
                    },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4"
                    >
                      <p className="text-[11.5px] font-medium text-[var(--color-text-muted)]">
                        {card.label}
                      </p>
                      <p className="mt-1.5 text-[21px] font-semibold tabular-nums text-[var(--color-text-primary)]">
                        {card.value}
                      </p>
                    </div>
                  ))}
                </div>

                {(analytics?.series?.length ?? 0) > 0 && (
                  <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                    <div className="border-b border-[var(--color-divider)] px-4 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                      Page views per {analytics?.window?.granularity ?? 'day'}
                    </div>
                    <ul className="divide-y divide-[var(--color-divider)]">
                      {(analytics?.series ?? []).slice(-14).map((point, index) => {
                        const views = numberValue(point.page_views);
                        const peak = Math.max(
                          1,
                          ...(analytics?.series ?? []).map((p) =>
                            numberValue(p.page_views)
                          )
                        );
                        return (
                          <li
                            key={`${String(point.t ?? index)}-${index}`}
                            className="flex items-center gap-3 px-4 py-2 text-[12px]"
                          >
                            <span className="w-[150px] shrink-0 tabular-nums text-[var(--color-text-muted)]">
                              {String(point.t ?? '')}
                            </span>
                            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                              <span
                                className="block h-full rounded-full bg-[var(--color-accent)]"
                                style={{ width: `${Math.min(100, (views / peak) * 100)}%` }}
                              />
                            </span>
                            <span className="w-14 shrink-0 text-right tabular-nums text-[var(--color-text-secondary)]">
                              {formatNumber(views)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {(topPages?.top?.length ?? 0) > 0 && (
                  <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                    <div className="border-b border-[var(--color-divider)] px-4 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                      Top pages
                    </div>
                    <ul className="divide-y divide-[var(--color-divider)]">
                      {(topPages?.top ?? []).map((entry, index) => (
                        <li
                          key={`${String(entry.key ?? index)}-${index}`}
                          className="flex items-center justify-between gap-3 px-4 py-2 text-[12.5px]"
                        >
                          <span className="truncate font-mono text-[var(--color-text-secondary)]">
                            {String(entry.key ?? '')}
                          </span>
                          <span className="shrink-0 tabular-nums text-[var(--color-text-muted)]">
                            {formatNumber(numberValue(entry.page_views))} views
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </section>

          <section aria-label="Infrastructure usage" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                Infrastructure usage
              </h2>
              {usage?.totals && (
                <span className="text-[11.5px] text-[var(--color-text-muted)]">
                  {formatNumber(usage.totals.credits)} credits in range
                </span>
              )}
            </div>

            {!usage ? (
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-6 text-center text-[12.5px] text-[var(--color-text-muted)]">
                Usage information is unavailable right now.
              </div>
            ) : (
              <div className="space-y-3">
                {usageDimensions.length > 0 ? (
                  <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                    <table className="w-full border-collapse text-left text-[12.5px]">
                      <thead>
                        <tr className="border-b border-[var(--color-divider)] text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                          <th className="px-4 py-2.5">Feature</th>
                          <th className="px-4 py-2.5 text-right">Units</th>
                          <th className="px-4 py-2.5 text-right">Credits</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-divider)]">
                        {usageDimensions.map((dimension) => (
                          <tr key={dimension.dimension}>
                            <td className="px-4 py-2 font-mono text-[var(--color-text-secondary)]">
                              {dimension.dimension}
                            </td>
                            <td className="px-4 py-2 text-right tabular-nums text-[var(--color-text-secondary)]">
                              {formatNumber(dimension.units)} {dimension.unit}
                            </td>
                            <td className="px-4 py-2 text-right tabular-nums text-[var(--color-text-muted)]">
                              {formatNumber(dimension.credits)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-6 text-center text-[12.5px] text-[var(--color-text-muted)]">
                    No metered feature usage in this range.
                  </div>
                )}

                {infrastructure && (
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
                      <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--color-text-muted)]">
                        <Server className="h-3.5 w-3.5" /> Worker requests
                      </p>
                      <p className="mt-1.5 text-[18px] font-semibold tabular-nums text-[var(--color-text-primary)]">
                        {formatNumber(infrastructure.worker?.requests ?? 0)}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                        {formatNumber(infrastructure.worker?.cpuMs ?? 0)} ms CPU
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
                      <p className="text-[11.5px] font-medium text-[var(--color-text-muted)]">
                        Database rows
                      </p>
                      <p className="mt-1.5 text-[18px] font-semibold tabular-nums text-[var(--color-text-primary)]">
                        {formatNumber(infrastructure.d1?.rowsRead ?? 0)} read
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                        {formatNumber(infrastructure.d1?.rowsWritten ?? 0)} written
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
                      <p className="text-[11.5px] font-medium text-[var(--color-text-muted)]">
                        Stored files
                      </p>
                      <p className="mt-1.5 text-[18px] font-semibold tabular-nums text-[var(--color-text-primary)]">
                        {formatBytes(infrastructure.storage?.bytes ?? 0)}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                        {formatBytes(infrastructure.d1?.storageBytes ?? 0)} database
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};
