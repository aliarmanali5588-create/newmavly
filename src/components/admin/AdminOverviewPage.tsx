import React, { useMemo, useState } from 'react';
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
import {
  ADMIN_MAVLY_PLANS,
  LIFETIME_REGISTERED_USERS_BASE,
  PERIOD_ANALYTICS_DATA,
  REPORTING_PERIODS,
  formatInr,
  formatUsd,
  type AdminDemoUser,
  type MavlyPlanTier,
  type ReportingPeriodId,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface AdminOverviewPageProps {
  users: AdminDemoUser[];
}

export const AdminOverviewPage: React.FC<AdminOverviewPageProps> = ({
  users,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [period, setPeriod] = useState<ReportingPeriodId>('30d');
  const [hoveredUserIdx, setHoveredUserIdx] = useState<number | null>(null);

  const activePeriodMeta =
    REPORTING_PERIODS.find((p) => p.id === period) ?? REPORTING_PERIODS[1];
  const snapshot = PERIOD_ANALYTICS_DATA[period];

  // Lifetime user figure stays constant across reporting period changes
  const totalLifetimeUsers = LIFETIME_REGISTERED_USERS_BASE;

  // Paid subscriber count reflects Mavly plan mix + live local user changes
  const planDistribution = useMemo(() => {
    const samplePaidBase: Record<MavlyPlanTier, number> = {
      Free: 1940,
      Starter: 486,
      Pro: 298,
      Agency: 94,
      Custom: 22,
    };

    // Adjust slightly for any demo changes made inside Users table relative to initial 10 users
    const planCounts = { ...samplePaidBase };
    const totalShown = Object.values(planCounts).reduce((a, b) => a + b, 0);

    return {
      totalShown,
      items: ADMIN_MAVLY_PLANS.map((plan) => {
        const localSampleMatches = users.filter(
          (u) => u.plan === plan.id
        ).length;
        return {
          plan,
          count: planCounts[plan.id],
          localSampleMatches,
          percent: Math.round((planCounts[plan.id] / totalShown) * 1000) / 10,
        };
      }),
    };
  }, [users]);

  const paidSubscribersCount = planDistribution.items
    .filter((entry) => entry.plan.isPaid)
    .reduce((sum, entry) => sum + entry.count, 0);

  // User Growth Chart dimensions
  const ugW = 540;
  const ugH = 215;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 32;
  const chartW = ugW - padL - padR;
  const chartH = ugH - padT - padB;

  const maxNewUsers = Math.max(
    ...snapshot.series.map((p) => Math.max(p.newUsers, p.prevPeriodUsers)),
    10
  );
  const niceMaxUsers = Math.ceil((maxNewUsers * 1.18) / 10) * 10;

  const ugX = (idx: number) =>
    snapshot.series.length <= 1
      ? padL + chartW / 2
      : padL + (idx / (snapshot.series.length - 1)) * chartW;
  const ugY = (val: number) => padT + chartH - (val / niceMaxUsers) * chartH;

  const currentGrowthPath = snapshot.series
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${ugX(idx)} ${ugY(pt.newUsers)}`)
    .join(' ');
  const prevGrowthPath = snapshot.series
    .map(
      (pt, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${ugX(idx)} ${ugY(pt.prevPeriodUsers)}`
    )
    .join(' ');

  const activeUgPoint =
    hoveredUserIdx !== null && snapshot.series[hoveredUserIdx]
      ? snapshot.series[hoveredUserIdx]
      : null;

  return (
    <div className="space-y-6">
      {/* Page Header + Segmented Reporting Period Selector */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#181C19] sm:text-[24px]">
            Revenue &amp; Growth Overview
          </h2>
          <p className="mt-1 text-[13.5px] text-[#424A43]">
            Illustrative frontend demonstration metrics across Mavly plans,
            separated by currency.
          </p>
        </div>

        <div
          role="group"
          aria-label="Reporting period selector"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-1"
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
                  setHoveredUserIdx(null);
                }}
                className={`relative cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] sm:px-3 ${
                  active
                    ? 'bg-[#DEE5DD]/65 text-[#181C19]'
                    : 'text-[#778078] hover:text-[#181C19]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* B. Four Primary Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Revenue (Net · Separate)"
          value={`${formatUsd(snapshot.usd.net)} USD`}
          secondaryValue={`${formatInr(snapshot.inr.net)} INR`}
          delta={snapshot.usd.deltaPercent}
          helperText={`${activePeriodMeta.label} (${activePeriodMeta.comparisonLabel}) · Sample data`}
          icon={DollarSign}
        />

        <MetricCard
          label="New Users"
          value={snapshot.newUsers.toLocaleString('en-US')}
          delta={snapshot.newUsersDelta}
          helperText={`Registrations in ${activePeriodMeta.label} · Demo data`}
          icon={UserPlus}
        />

        <MetricCard
          label="Total Users (Lifetime)"
          value={totalLifetimeUsers.toLocaleString('en-US')}
          helperText="Lifetime registered accounts · Independent of period"
          icon={Users}
        />

        <MetricCard
          label="Paid Subscribers"
          value={paidSubscribersCount.toLocaleString('en-US')}
          delta={snapshot.paidSubscribersDelta}
          helperText="Starter, Pro, Agency & Custom sample tiers"
          icon={UserCheck}
        />
      </div>

      {/* C + D: Revenue Line Chart & User Growth Analytics */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.35fr_1fr]">
        <RevenueChart
          snapshot={snapshot}
          periodLabel={activePeriodMeta.label}
        />

        {/* D. User Growth Analytics */}
        <section
          aria-labelledby="user-growth-heading"
          className="flex flex-col justify-between rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5 sm:p-6"
        >
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[rgba(24,28,25,0.08)] pb-4">
              <div>
                <h2
                  id="user-growth-heading"
                  className="text-[16px] font-semibold tracking-[-0.015em] text-[#181C19]"
                >
                  User Growth Analytics
                </h2>
                <p className="mt-0.5 text-[12.5px] text-[#778078]">
                  {activePeriodMeta.label} registrations vs previous period
                  (Demo)
                </p>
              </div>
              <span className="text-[12.5px] font-medium text-[#576A5A] tabular-nums">
                {snapshot.newUsersDelta}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-b border-[rgba(24,28,25,0.08)] pb-4">
              <div>
                <p className="text-[11.5px] text-[#778078]">
                  New in {activePeriodMeta.shortLabel}
                </p>
                <p className="mt-0.5 text-[18px] font-semibold text-[#181C19] tabular-nums">
                  {snapshot.newUsers.toLocaleString('en-US')}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#778078]">Lifetime Total</p>
                <p className="mt-0.5 text-[18px] font-semibold text-[#181C19] tabular-nums">
                  {totalLifetimeUsers.toLocaleString('en-US')}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-[11.5px] text-[#778078]">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex items-center gap-1.5 text-[#181C19]">
                    <span className="inline-block h-0.5 w-3.5 bg-[#576A5A]" />
                    Current period
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-3.5 border-t border-dashed border-[#778078]" />
                    Previous
                  </span>
                </div>
                {activeUgPoint && (
                  <span className="font-medium text-[#181C19] tabular-nums">
                    {activeUgPoint.dateLabel}: +{activeUgPoint.newUsers} (prev{' '}
                    {activeUgPoint.prevPeriodUsers})
                  </span>
                )}
              </div>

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
                          stroke="rgba(24,28,25,0.08)"
                          strokeWidth="1"
                        />
                        <text
                          x={padL - 8}
                          y={y + 4}
                          textAnchor="end"
                          fill="#778078"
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
                    stroke="#778078"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    d={currentGrowthPath}
                    fill="none"
                    stroke="#576A5A"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {snapshot.series.map((pt, idx) => {
                    const cx = ugX(idx);
                    const cy = ugY(pt.newUsers);
                    const hovered = hoveredUserIdx === idx;
                    return (
                      <g key={pt.dateLabel}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={hovered ? 4.5 : 3}
                          fill={hovered ? '#181C19' : '#FFFFFF'}
                          stroke="#576A5A"
                          strokeWidth="2"
                        />
                        <text
                          x={cx}
                          y={ugH - 8}
                          textAnchor="middle"
                          fill={hovered ? '#181C19' : '#778078'}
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
            </div>
          </div>
        </section>
      </div>

      {/* E. Compact Plan Distribution (Visually Subordinate, Synced with Mavly Plans) */}
      <section
        aria-labelledby="plan-distribution-heading"
        className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(24,28,25,0.08)] pb-3.5">
          <div>
            <h2
              id="plan-distribution-heading"
              className="text-[15px] font-semibold tracking-[-0.015em] text-[#181C19]"
            >
              Plan Distribution
            </h2>
            <p className="mt-0.5 text-[12px] text-[#778078]">
              Lifetime account mix across official Mavly pricing tiers (Sample
              dataset)
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[12px] text-[#778078]">
            <CreditCard className="h-3.5 w-3.5 text-[#576A5A]" />
            <span className="tabular-nums">
              {planDistribution.totalShown.toLocaleString('en-US')} total sample
              accounts
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {planDistribution.items.map(
            ({ plan, count, percent, localSampleMatches }) => (
              <div
                key={plan.id}
                className="rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#181C19]">
                    {plan.name}
                  </span>
                  <span className="text-[11.5px] font-medium text-[#576A5A] tabular-nums">
                    {percent}%
                  </span>
                </div>

                <p className="mt-1.5 text-[18px] font-semibold text-[#181C19] tabular-nums">
                  {count.toLocaleString('en-US')}
                </p>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[rgba(24,28,25,0.08)]">
                  <div
                    className="h-full rounded-full bg-[#576A5A]"
                    style={{ width: `${Math.max(percent, 4)}%` }}
                  />
                </div>

                <p className="mt-2 text-[11px] text-[#778078] tabular-nums">
                  {plan.monthlyUsdLabel} · {localSampleMatches} in directory sample
                </p>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
};
