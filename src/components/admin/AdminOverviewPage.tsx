import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CreditCard,
  DollarSign,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { MetricCard } from './MetricCard';
import { RevenueChart } from './RevenueChart';
import { useAuth } from '../../context/AuthContext';
import {
  AdminApiError,
  fetchAdminOverview,
  readStoredAdminPeriod,
  storeAdminPeriod,
  type AdminOverviewResponse,
  type AdminReportingPeriodId,
} from './adminAnalyticsApi';
import {
  ADMIN_MAVLY_PLANS,
  REPORTING_PERIODS,
  formatInr,
  formatUsd,
  type PeriodAnalyticsSnapshot,
  type PeriodRevenueSummary,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

function percentChange(current: number, previous: number): string {
  if (!Number.isFinite(current) || !Number.isFinite(previous)) return '—';
  if (previous === 0) {
    return current === 0 ? '0.0%' : 'New';
  }
  const change = ((current - previous) / previous) * 100;
  return `${change >= 0 ? '+' : ''}${change.toFixed(1)}%`;
}

function toSummary(
  metrics: {
    gross: number;
    refunds: number;
    net: number;
    successfulTx: number;
    failedOrRefundedTx: number;
  },
  previous: { net: number }
): PeriodRevenueSummary {
  return {
    gross: metrics.gross,
    refunds: metrics.refunds,
    net: metrics.net,
    deltaPercent: percentChange(metrics.net, previous.net),
    successfulTx: metrics.successfulTx,
    failedOrRefundedTx: metrics.failedOrRefundedTx,
  };
}

const EMPTY_SUMMARY: PeriodRevenueSummary = {
  gross: 0,
  refunds: 0,
  net: 0,
  deltaPercent: '—',
  successfulTx: 0,
  failedOrRefundedTx: 0,
};

export const AdminOverviewPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { accessToken } = useAuth();
  const [period, setPeriod] = useState<AdminReportingPeriodId>(() =>
    readStoredAdminPeriod()
  );
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>(
    'loading'
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hoveredUserIdx, setHoveredUserIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!accessToken) {
      setOverview(null);
      setLoadState('error');
      setErrorMessage('Your admin session is not available. Please sign in again.');
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    setLoadState('loading');
    setErrorMessage(null);
    setOverview(null);
    setHoveredUserIdx(null);

    fetchAdminOverview(accessToken, period, controller.signal)
      .then((data) => {
        if (cancelled) return;
        setOverview(data);
        setLoadState('ready');
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setOverview(null);
        setLoadState('error');
        setErrorMessage(
          error instanceof AdminApiError
            ? error.message
            : 'The admin overview could not be loaded.'
        );
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [accessToken, period]);

  const activePeriodMeta =
    REPORTING_PERIODS.find((p) => p.id === period) ?? REPORTING_PERIODS[1]!;

  const revenue = overview?.revenue;
  const users = overview?.users;
  const plans = overview?.plans;

  const revenueAvailable = revenue?.available === true;
  const revenueSeriesAvailable =
    revenueAvailable && revenue.seriesAvailable === true;
  const usersAvailable = users?.available === true;
  const usersSeriesAvailable =
    usersAvailable && users.seriesAvailable === true;
  const plansAvailable = plans?.available === true;
  const isLoading = loadState === 'loading';

  const snapshot: PeriodAnalyticsSnapshot = useMemo(() => {
    return {
      periodId: period,
      available: revenueAvailable,
      seriesAvailable: revenueSeriesAvailable,
      unavailableReason:
        revenue?.reason ??
        (loadState === 'error' ? errorMessage ?? undefined : undefined),
      usd: revenue
        ? toSummary(revenue.usd, revenue.previousUsd)
        : EMPTY_SUMMARY,
      inr: revenue
        ? toSummary(revenue.inr, revenue.previousInr)
        : EMPTY_SUMMARY,
      newUsers: users?.newUsers ?? 0,
      newUsersDelta: usersAvailable ? users.deltaPercent : '—',
      paidSubscribersDelta: plansAvailable ? plans.paidDeltaPercent : '—',
      series: revenue?.series ?? [],
    };
  }, [
    period,
    revenue,
    revenueAvailable,
    revenueSeriesAvailable,
    users,
    usersAvailable,
    plansAvailable,
    loadState,
    errorMessage,
  ]);

  const usdDeltaPositive = !snapshot.usd.deltaPercent.startsWith('-');

  const hasRevenueActivity = Boolean(
    revenueAvailable &&
      revenue &&
      revenue.usd.successfulTx +
        revenue.usd.failedOrRefundedTx +
        revenue.inr.successfulTx +
        revenue.inr.failedOrRefundedTx >
        0
  );

  const revenueHelper = revenueAvailable
    ? `${activePeriodMeta.label} (${activePeriodMeta.comparisonLabel})${
        hasRevenueActivity ? '' : ' · No payments recorded in this period'
      }`
    : isLoading
      ? 'Loading live revenue data…'
      : revenue?.reason ?? errorMessage ?? 'Revenue data is unavailable.';

  const usersHelper = usersAvailable
    ? `Registrations in ${activePeriodMeta.label}`
    : isLoading
      ? 'Loading live user data…'
      : users?.reason ?? errorMessage ?? 'User data is unavailable.';

  const lifetimeHelper = usersAvailable
    ? 'Lifetime registered accounts · Independent of period'
    : isLoading
      ? 'Loading live user data…'
      : users?.reason ?? errorMessage ?? 'User data is unavailable.';

  const paidHelper = plansAvailable
    ? 'Active paid subscriptions across Starter, Pro, Agency & Custom'
    : isLoading
      ? 'Loading live subscription data…'
      : plans?.reason ?? errorMessage ?? 'Subscription data is unavailable.';



  // User Growth Chart dimensions
  const ugW = 540;
  const ugH = 215;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 32;
  const chartW = ugW - padL - padR;
  const chartH = ugH - padT - padB;

  const growthSeries = usersSeriesAvailable ? users?.series ?? [] : [];

  const maxNewUsers = Math.max(
    ...growthSeries.map((p) => Math.max(p.newUsers, p.prevPeriodUsers)),
    10
  );
  const niceMaxUsers = Math.ceil((maxNewUsers * 1.18) / 10) * 10;

  const ugX = (idx: number) =>
    growthSeries.length <= 1
      ? padL + chartW / 2
      : padL + (idx / (growthSeries.length - 1)) * chartW;
  const ugY = (val: number) => padT + chartH - (val / niceMaxUsers) * chartH;

  const currentGrowthPath = growthSeries
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${ugX(idx)} ${ugY(pt.newUsers)}`)
    .join(' ');
  const prevGrowthPath = growthSeries
    .map(
      (pt, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${ugX(idx)} ${ugY(pt.prevPeriodUsers)}`
    )
    .join(' ');

  const activeUgPoint =
    hoveredUserIdx !== null && growthSeries[hoveredUserIdx]
      ? growthSeries[hoveredUserIdx]
      : null;

  const planCards = ADMIN_MAVLY_PLANS.map((plan) => {
    const item = plans?.items.find((entry) => entry.plan === plan.id);
    return {
      plan,
      count: item?.count ?? 0,
      percent: item?.percent ?? 0,
    };
  });

  const planTotalLabel = plansAvailable
    ? `${(plans?.total ?? 0).toLocaleString('en-US')} total accounts`
    : isLoading
      ? 'Loading plan data…'
      : 'Plan data unavailable';

  return (
    <div className="space-y-6">
      {/* Page Header + Segmented Reporting Period Selector */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[24px]">
            Revenue &amp; Growth Overview
          </h2>
          <p className="mt-1 text-[13.5px] text-[var(--color-text-secondary)]">
            Live platform metrics across Mavly plans, separated by currency.
          </p>
        </div>

        <div
          role="group"
          aria-label="Reporting period selector"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-1"
        >
          {REPORTING_PERIODS.map((item) => {
            const active = period === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setPeriod(item.id);
                  storeAdminPeriod(item.id);
                  setHoveredUserIdx(null);
                }}
                className={`relative cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:px-3 ${
                  active
                    ? 'bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {loadState === 'error' && errorMessage && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3.5 py-2.5 text-[12.5px] leading-[1.45] text-[var(--color-danger)]"
        >
          {errorMessage}
        </div>
      )}

      {/* B. Four Primary Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Revenue (Net · Separate)"
          value={revenueAvailable ? `${formatUsd(snapshot.usd.net)} USD` : '—'}
          secondaryValue={
            revenueAvailable ? `${formatInr(snapshot.inr.net)} INR` : undefined
          }
          delta={revenueAvailable ? snapshot.usd.deltaPercent : undefined}
          deltaPositive={usdDeltaPositive}
          helperText={revenueHelper}
          icon={DollarSign}
        />

        <MetricCard
          label="New Users"
          value={
            usersAvailable
              ? (users?.newUsers ?? 0).toLocaleString('en-US')
              : '—'
          }
          delta={usersAvailable ? snapshot.newUsersDelta : undefined}
          helperText={usersHelper}
          icon={UserPlus}
        />

        <MetricCard
          label="Total Users (Lifetime)"
          value={
            usersAvailable ? (users?.total ?? 0).toLocaleString('en-US') : '—'
          }
          helperText={lifetimeHelper}
          icon={Users}
        />

        <MetricCard
          label="Paid Subscribers"
          value={
            plansAvailable ? (plans?.paidCount ?? 0).toLocaleString('en-US') : '—'
          }
          delta={plansAvailable ? snapshot.paidSubscribersDelta : undefined}
          helperText={paidHelper}
          icon={UserCheck}
        />
      </div>

      {/* C + D: Revenue Line Chart & User Growth Analytics */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.35fr_1fr]">
        <RevenueChart
          snapshot={snapshot}
          periodLabel={activePeriodMeta.label}
          status={
            isLoading
              ? 'loading'
              : revenueAvailable
                ? 'ready'
                : 'unavailable'
          }
          statusMessage={
            snapshot.unavailableReason ??
            'Revenue analytics are not available for this period.'
          }
        />

        {/* D. User Growth Analytics */}
        <section
          aria-labelledby="user-growth-heading"
          className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6"
        >
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--color-divider)] pb-4">
              <div>
                <h2
                  id="user-growth-heading"
                  className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
                >
                  User Growth Analytics
                </h2>
                <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
                  {activePeriodMeta.label} registrations vs previous period
                </p>
              </div>
              <span className="text-[12.5px] font-medium text-[var(--color-accent)] tabular-nums">
                {usersAvailable ? snapshot.newUsersDelta : '—'}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 border-b border-[var(--color-divider)] pb-4">
              <div>
                <p className="text-[11.5px] text-[var(--color-text-muted)]">
                  New in {activePeriodMeta.shortLabel}
                </p>
                <p className="mt-0.5 text-[18px] font-semibold text-[var(--color-text-primary)] tabular-nums">
                  {usersAvailable
                    ? (users?.newUsers ?? 0).toLocaleString('en-US')
                    : '—'}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[var(--color-text-muted)]">Lifetime Total</p>
                <p className="mt-0.5 text-[18px] font-semibold text-[var(--color-text-primary)] tabular-nums">
                  {usersAvailable
                    ? (users?.total ?? 0).toLocaleString('en-US')
                    : '—'}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--color-text-muted)]">
                <div className="flex flex-wrap items-center gap-3.5">
                  <span className="inline-flex items-center gap-1.5 text-[var(--color-text-primary)]">
                    <span className="inline-block h-0.5 w-3.5 bg-[var(--color-accent)]" />
                    Current period
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-3.5 border-t border-dashed border-[var(--color-text-muted)]" />
                    Previous
                  </span>
                </div>
                {activeUgPoint && (
                  <span className="font-medium text-[var(--color-text-primary)] tabular-nums">
                    {activeUgPoint.dateLabel}: +{activeUgPoint.newUsers} (prev{' '}
                    {activeUgPoint.prevPeriodUsers})
                  </span>
                )}
              </div>

              {!usersSeriesAvailable ? (
                <div className="flex min-h-[183px] w-full items-center justify-center rounded-lg border border-dashed border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-4 py-8 text-center text-[12.5px] text-[var(--color-text-muted)]">
                  {isLoading
                    ? 'Loading live user growth…'
                    : users?.reason ??
                      errorMessage ??
                      'User growth analytics are unavailable.'}
                </div>
              ) : (
                <motion.div
                  key={period}
                  initial={shouldReduceMotion ? false : { opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.24, ease: easeMinimal }}
                >
                  <svg
                    viewBox={`0 0 ${ugW} ${ugH}`}
                    role="img"
                    aria-label={`User growth trend for ${activePeriodMeta.label}`}
                    className="h-auto w-full overflow-visible"
                  >
                    {[0, 0.33, 0.66, 1].map((ratio) => {
                      const val = Math.round(niceMaxUsers * ratio);
                      const y = padT + chartH - ratio * chartH;
                      return (
                        <g key={ratio}>
                          <line
                            x1={padL}
                            y1={y}
                            x2={ugW - padR}
                            y2={y}
                            stroke="var(--color-divider)"
                            strokeWidth="1"
                          />
                          <text
                            x={padL - 8}
                            y={y + 4}
                            textAnchor="end"
                            fill="var(--color-text-muted)"
                            fontSize="11"
                            style={{ fontVariantNumeric: 'tabular-nums' }}
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    <path
                      d={prevGrowthPath}
                      fill="none"
                      stroke="var(--color-text-muted)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <path
                      d={currentGrowthPath}
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {growthSeries.map((pt, idx) => {
                      const cx = ugX(idx);
                      const cy = ugY(pt.newUsers);
                      const hovered = hoveredUserIdx === idx;
                      return (
                        <g key={`${pt.dateLabel}-${idx}`}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={hovered ? 4.5 : 3}
                            fill={hovered ? 'var(--color-text-primary)' : 'var(--color-surface-elevated)'}
                            stroke="var(--color-accent)"
                            strokeWidth="2"
                          />
                          <text
                            x={cx}
                            y={ugH - 8}
                            textAnchor="middle"
                            fill={hovered ? 'var(--color-text-primary)' : 'var(--color-text-muted)'}
                            fontSize="10.5"
                          >
                            {pt.dateLabel}
                          </text>
                          <rect
                            x={cx - 22}
                            y={padT}
                            width={44}
                            height={chartH + 22}
                            fill="transparent"
                            tabIndex={0}
                            onMouseEnter={() => setHoveredUserIdx(idx)}
                            onMouseLeave={() => setHoveredUserIdx(null)}
                            onFocus={() => setHoveredUserIdx(idx)}
                            onBlur={() => setHoveredUserIdx(null)}
                            className="cursor-pointer outline-none"
                          />
                        </g>
                      );
                    })}
                  </svg>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* E. Compact Plan Distribution (Visually Subordinate, Synced with Mavly Plans) */}
      <section
        aria-labelledby="plan-distribution-heading"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] pb-3.5">
          <div>
            <h2
              id="plan-distribution-heading"
              className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
            >
              Plan Distribution
            </h2>
            <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
              Lifetime account mix across official Mavly pricing tiers
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[12px] text-[var(--color-text-muted)]">
            <CreditCard className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            <span className="tabular-nums">{planTotalLabel}</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {planCards.map(({ plan, count, percent }) => (
            <div
              key={plan.id}
              className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-[var(--color-text-primary)]">
                  {plan.name}
                </span>
                <span className="text-[11.5px] font-medium text-[var(--color-accent)] tabular-nums">
                  {plansAvailable ? `${percent}%` : '—'}
                </span>
              </div>

              <p className="mt-1.5 text-[18px] font-semibold text-[var(--color-text-primary)] tabular-nums">
                {plansAvailable ? count.toLocaleString('en-US') : '—'}
              </p>

              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-divider)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent)]"
                  style={{
                    width: plansAvailable ? `${Math.max(percent, 4)}%` : '0%',
                  }}
                />
              </div>

              <p className="mt-2 text-[11px] text-[var(--color-text-muted)] tabular-nums">
                {plan.monthlyUsdLabel}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
