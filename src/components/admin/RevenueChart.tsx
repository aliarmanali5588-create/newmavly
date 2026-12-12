import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  formatInr,
  formatUsd,
  type PeriodAnalyticsSnapshot,
} from './adminData';

type CurrencyFocus = 'usd' | 'inr';

interface RevenueChartProps {
  snapshot: PeriodAnalyticsSnapshot;
  periodLabel: string;
  status?: 'loading' | 'ready' | 'unavailable';
  statusMessage?: string;
}

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export const RevenueChart: React.FC<RevenueChartProps> = ({
  snapshot,
  periodLabel,
  status = 'ready',
  statusMessage,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const gradientId = useId();
  const [currencyFocus, setCurrencyFocus] = useState<CurrencyFocus>('usd');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const series = snapshot.series;
  const activeSummary = currencyFocus === 'usd' ? snapshot.usd : snapshot.inr;
  const formatAmount = currencyFocus === 'usd' ? formatUsd : formatInr;
  const summaryAvailable = snapshot.available !== false;
  const chartAvailable =
    summaryAvailable && snapshot.seriesAvailable !== false;
  const displayAmount = (value: number) =>
    summaryAvailable ? formatAmount(value) : '—';

  const width = 680;
  const height = 240;
  const padLeft = 64;
  const padRight = 22;
  const padTop = 20;
  const padBottom = 34;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const netValues = series.map((p) =>
    currencyFocus === 'usd' ? p.usdNet : p.inrNet
  );
  const grossValues = series.map((p) =>
    currencyFocus === 'usd' ? p.usdGross : p.inrGross
  );

  const maxVal = Math.max(...grossValues, 1);
  const niceMax = Math.ceil((maxVal * 1.15) / 10) * 10;

  const getX = (idx: number) =>
    series.length <= 1
      ? padLeft + chartW / 2
      : padLeft + (idx / (series.length - 1)) * chartW;
  const getY = (val: number) => padTop + chartH - (val / niceMax) * chartH;

  const netCoords = series.map((_, idx) => ({
    x: getX(idx),
    y: getY(netValues[idx]),
  }));
  const grossCoords = series.map((_, idx) => ({
    x: getX(idx),
    y: getY(grossValues[idx]),
  }));

  const netLinePath = netCoords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');

  const grossLinePath = grossCoords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');

  const areaPath =
    netCoords.length > 0
      ? `${netLinePath} L ${netCoords[netCoords.length - 1].x} ${
          padTop + chartH
        } L ${netCoords[0].x} ${padTop + chartH} Z`
      : '';

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    value: Math.round(niceMax * ratio),
    y: padTop + chartH - ratio * chartH,
  }));

  const activePoint =
    hoveredIndex !== null && series[hoveredIndex] ? series[hoveredIndex] : null;

  return (
    <section
      aria-labelledby="revenue-analytics-heading"
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6"
    >
      {/* Header + Separate Currency Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-divider)] pb-4">
        <div>
          <h2
            id="revenue-analytics-heading"
            className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
          >
            Revenue Analytics
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
            {periodLabel} · USD and INR reported separately without FX estimation
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart currency view"
          className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-0.5"
        >
          {(
            [
              { id: 'usd', label: 'USD ($)' },
              { id: 'inr', label: 'INR (₹)' },
            ] as const
          ).map((curr) => {
            const active = currencyFocus === curr.id;
            return (
              <button
                key={curr.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCurrencyFocus(curr.id);
                  setHoveredIndex(null);
                }}
                className={`cursor-pointer rounded-md px-3 py-1 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                  active
                    ? 'border border-[var(--color-divider)] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {curr.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Currency Breakdown Row: Gross, Refunds, Net + Success/Failed Count */}
      <div className="mt-4 grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 border-b border-[var(--color-divider)] pb-4 sm:grid-cols-4">
        <div>
          <p className="text-[11.5px] text-[var(--color-text-muted)]">
            Gross Payments ({currencyFocus.toUpperCase()})
          </p>
          <p className="mt-0.5 text-[16px] font-semibold text-[var(--color-text-primary)] tabular-nums">
            {displayAmount(activeSummary.gross)}
          </p>
        </div>
        <div>
          <p className="text-[11.5px] text-[var(--color-text-muted)]">
            Refunds ({currencyFocus.toUpperCase()})
          </p>
          <p className="mt-0.5 text-[16px] font-semibold text-[var(--color-warning)] tabular-nums">
            −{displayAmount(activeSummary.refunds)}
          </p>
        </div>
        <div>
          <p className="text-[11.5px] text-[var(--color-text-muted)]">
            Net Revenue ({currencyFocus.toUpperCase()})
          </p>
          <p className="mt-0.5 text-[16px] font-semibold text-[var(--color-accent)] tabular-nums">
            {displayAmount(activeSummary.net)}
          </p>
        </div>
        <div>
          <p className="text-[11.5px] text-[var(--color-text-muted)]">Transaction Outcomes</p>
          <p className="mt-0.5 text-[12.5px] font-medium text-[var(--color-text-primary)] tabular-nums">
            {activeSummary.successfulTx} succeeded ·{' '}
            <span className="text-[var(--color-text-muted)]">
              {activeSummary.failedOrRefundedTx} failed/refunded
            </span>
          </p>
        </div>
      </div>

      {/* Line Chart Canvas */}
      <div className="relative mt-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--color-text-muted)]">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 text-[var(--color-text-primary)]">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-3.5 bg-[var(--color-accent)]"
              />
              Net Revenue
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-3.5 border-t border-dashed border-[var(--color-text-muted)]"
              />
              Gross Payments
            </span>
          </div>

          {activePoint ? (
            <span className="font-medium text-[var(--color-text-primary)] tabular-nums">
              {activePoint.dateLabel}: Net{' '}
              {formatAmount(
                currencyFocus === 'usd' ? activePoint.usdNet : activePoint.inrNet
              )}{' '}
              · Gross{' '}
              {formatAmount(
                currencyFocus === 'usd'
                  ? activePoint.usdGross
                  : activePoint.inrGross
              )}
            </span>
          ) : (
            <span>Hover or focus points to inspect interval</span>
          )}
        </div>

        {status !== 'ready' ? (
          <div className="flex min-h-[204px] w-full items-center justify-center rounded-lg border border-dashed border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-4 py-8 text-center text-[12.5px] text-[var(--color-text-muted)]">
            {status === 'loading'
              ? 'Loading live revenue analytics…'
              : statusMessage ??
                'Revenue analytics are unavailable for this period.'}
          </div>
        ) : (
        <motion.div
          key={`${snapshot.periodId}-${currencyFocus}`}
          initial={shouldReduceMotion ? false : { opacity: 0.45 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.24, ease: easeMinimal }}
          className="w-full"
        >
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`${currencyFocus.toUpperCase()} revenue trend line chart for ${periodLabel}`}
            className="h-auto w-full overflow-visible"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines & Y-Axis Labels */}
            {yTicks.map((tick) => (
              <g key={tick.value}>
                <line
                  x1={padLeft}
                  y1={tick.y}
                  x2={width - padRight}
                  y2={tick.y}
                  stroke="var(--color-divider)"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={tick.y + 4}
                  textAnchor="end"
                  fill="var(--color-text-muted)"
                  fontSize="11"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatAmount(tick.value)}
                </text>
              </g>
            ))}

            {/* Net Revenue Area & Gross Dashed Comparison */}
            <path d={areaPath} fill={`url(#${gradientId})`} />
            <path
              d={grossLinePath}
              fill="none"
              stroke="var(--color-text-muted)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d={netLinePath}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive Hover Vertical Guide & Points */}
            {series.map((pt, idx) => {
              const cx = netCoords[idx].x;
              const cy = netCoords[idx].y;
              const isHovered = hoveredIndex === idx;

              return (
                <g key={pt.dateLabel}>
                  {isHovered && (
                    <line
                      x1={cx}
                      y1={padTop}
                      x2={cx}
                      y2={padTop + chartH}
                      stroke="var(--color-accent)"
                      strokeOpacity="0.38"
                      strokeWidth="1"
                    />
                  )}

                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 5 : 3.5}
                    fill={
                      isHovered
                        ? 'var(--color-text-primary)'
                        : 'var(--color-surface-elevated)'
                    }
                    stroke="var(--color-accent)"
                    strokeWidth="2"
                  />

                  <text
                    x={cx}
                    y={height - 8}
                    textAnchor="middle"
                    fill={
                      isHovered
                        ? 'var(--color-text-primary)'
                        : 'var(--color-text-muted)'
                    }
                    fontSize="11"
                    fontWeight={isHovered ? 600 : 400}
                  >
                    {pt.dateLabel}
                  </text>

                  {/* Larger transparent hit area for reliable hover/focus */}
                  <rect
                    x={cx - 26}
                    y={padTop}
                    width={52}
                    height={chartH + 22}
                    fill="transparent"
                    tabIndex={0}
                    aria-label={`${pt.dateLabel}: Net ${formatAmount(
                      currencyFocus === 'usd' ? pt.usdNet : pt.inrNet
                    )}`}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(idx)}
                    onBlur={() => setHoveredIndex(null)}
                    className="cursor-pointer outline-none"
                  />
                </g>
              );
            })}
          </svg>
        </motion.div>
        )}
      </div>

      {/* Explicit Side-by-Side Currency Totals Footer (Never summed across USD + INR) */}
      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[var(--color-divider)] pt-4 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5">
          <div>
            <p className="text-[11.5px] text-[var(--color-text-muted)]">
              USD Net ({periodLabel})
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-[var(--color-text-primary)] tabular-nums">
              {summaryAvailable ? formatUsd(snapshot.usd.net) : '—'}
            </p>
          </div>
          <span className="text-[12px] font-medium text-[var(--color-accent)] tabular-nums">
            {summaryAvailable ? snapshot.usd.deltaPercent : '—'}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5">
          <div>
            <p className="text-[11.5px] text-[var(--color-text-muted)]">
              INR Net ({periodLabel})
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-[var(--color-text-primary)] tabular-nums">
              {summaryAvailable ? formatInr(snapshot.inr.net) : '—'}
            </p>
          </div>
          <span className="text-[12px] font-medium text-[var(--color-accent)] tabular-nums">
            {summaryAvailable ? snapshot.inr.deltaPercent : '—'}
          </span>
        </div>
      </div>
    </section>
  );
};
