import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import { MavlyCreditEmblem } from '../credits/MavlyCreditWidget';
import {
  DEMO_CREDITS_SAMPLE,
  SAMPLE_CREDIT_HISTORY,
} from './dashboardData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface DashboardCreditsPageProps {
  onExplorePlans: () => void;
}

export const DashboardCreditsPage: React.FC<DashboardCreditsPageProps> = ({
  onExplorePlans,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [showEmptyPreview, setShowEmptyPreview] = useState(false);

  const availablePercent = Math.round(
    (DEMO_CREDITS_SAMPLE.remaining / DEMO_CREDITS_SAMPLE.total) * 100
  );
  const historyRows = showEmptyPreview ? [] : SAMPLE_CREDIT_HISTORY;

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 pb-14 pt-6 sm:px-8 sm:pb-16 sm:pt-10">
      {/* Page Introduction */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.32, ease: easeMinimal }}
        className="flex flex-col justify-between gap-5 border-b border-[var(--color-divider)] pb-6 sm:flex-row sm:items-end"
      >
        <div>
          <p className="text-[11.5px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)]">
            YOUR AI USAGE
          </p>
          <h1 className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[28px]">
            Credits &amp; Usage
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[var(--color-text-secondary)]">
            Understand your available credits and keep track of your
            website-building activity.
          </p>
        </div>

        <div className="shrink-0">
          <MavlyButton variant="primary" size="md" onClick={onExplorePlans}>
            <span>Explore Plans</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
          </MavlyButton>
        </div>
      </motion.div>

      {/* A. Credit Balance Overview */}
      <motion.section
        aria-labelledby="credits-balance-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.34, delay: 0.04, ease: easeMinimal }}
        className="mt-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-1.5 sm:h-14 sm:w-14">
              <MavlyCreditEmblem
                sizeClassName="h-full w-full"
                alt="Mavly Credit balance emblem"
                decorative={false}
              />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2
                  id="credits-balance-heading"
                  className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
                >
                  Credit Balance Overview
                </h2>
                <span className="rounded-md bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
                  Sample data
                </span>
              </div>
              <p className="mt-1 text-[13.5px] text-[var(--color-text-muted)]">
                Current plan:{' '}
                <span className="font-medium text-[var(--color-text-secondary)]">
                  {DEMO_CREDITS_SAMPLE.planName}
                </span>{' '}
                · Frontend preview only
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right tabular-nums">
            <div className="flex items-baseline gap-1.5 sm:justify-end">
              <span className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-text-primary)]">
                {DEMO_CREDITS_SAMPLE.remaining}
              </span>
              <span className="text-[14px] text-[var(--color-text-muted)]">
                / {DEMO_CREDITS_SAMPLE.total} credits
              </span>
            </div>
            <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
              {DEMO_CREDITS_SAMPLE.note}
            </p>
          </div>
        </div>

        {/* Visual Usage Progress Bar */}
        <div className="mt-6">
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-accent-tint)]">
            <motion.div
              initial={shouldReduceMotion ? false : { width: 0 }}
              animate={{ width: `${availablePercent}%` }}
              transition={{ duration: 0.5, ease: easeMinimal }}
              className="h-full rounded-full bg-[var(--color-accent)]"
            />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[var(--color-text-secondary)] tabular-nums">
            <span>
              {DEMO_CREDITS_SAMPLE.remaining} of {DEMO_CREDITS_SAMPLE.total}{' '}
              sample credits available ({availablePercent}%)
            </span>
            <span className="text-[var(--color-text-muted)]">
              {DEMO_CREDITS_SAMPLE.used} sample credits used
            </span>
          </div>
        </div>
      </motion.section>

      {/* B. Credit Usage Summary */}
      <motion.section
        aria-label="Credit usage summary"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.34, delay: 0.08, ease: easeMinimal }}
        className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12.5px] font-medium text-[var(--color-text-muted)]">
              Available Credits
            </p>
            <MavlyCreditEmblem sizeClassName="h-5 w-5" decorative />
          </div>
          <p className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)] tabular-nums">
            {DEMO_CREDITS_SAMPLE.remaining}
          </p>
          <p className="mt-1.5 text-[12px] text-[var(--color-accent)]">
            Sample balance remaining
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <p className="text-[12.5px] font-medium text-[var(--color-text-muted)]">
            Used Credits
          </p>
          <p className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)] tabular-nums">
            {DEMO_CREDITS_SAMPLE.used}
          </p>
          <p className="mt-1.5 text-[12px] text-[var(--color-text-muted)]">
            Sample preview activity
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <p className="text-[12.5px] font-medium text-[var(--color-text-muted)]">
            Credit Allocation
          </p>
          <p className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)] tabular-nums">
            {DEMO_CREDITS_SAMPLE.total}
          </p>
          <p className="mt-1.5 text-[12px] text-[var(--color-text-muted)]">
            {DEMO_CREDITS_SAMPLE.planName} sample quota
          </p>
        </div>
      </motion.section>

      {/* C. Credit Usage History */}
      <motion.section
        aria-labelledby="credit-history-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.34, delay: 0.12, ease: easeMinimal }}
        className="mt-7 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <MavlyCreditEmblem sizeClassName="h-5 w-5" decorative />
            <h2
              id="credit-history-heading"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
            >
              Credit Usage History
            </h2>
            <span className="rounded-md bg-[var(--color-background)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)] border border-[var(--color-divider)]">
              Sample preview
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowEmptyPreview((prev) => !prev)}
            className="cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            {showEmptyPreview ? 'Show sample entries' : 'Preview empty state'}
          </button>
        </div>

        {historyRows.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto flex justify-center">
              <MavlyCreditEmblem sizeClassName="h-11 w-11" decorative />
            </div>
            <h3 className="mt-3.5 text-[15px] font-semibold text-[var(--color-text-primary)]">
              No credit usage history yet.
            </h3>
            <p className="mx-auto mt-1 max-w-[380px] text-[13.5px] leading-[1.55] text-[var(--color-text-muted)]">
              Credit deductions and generation records will appear here once
              the website-building workspace is connected.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-divider)] bg-[var(--color-background)] text-[11.5px] font-medium tracking-[0.04em] uppercase text-[var(--color-text-muted)]">
                  <th className="px-6 py-3">Activity</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Credits Used</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-divider)] text-[13.5px]">
                {historyRows.map((entry) => (
                  <tr
                    key={entry.id}
                    className="transition-colors duration-150 hover:bg-[var(--color-surface-hover)]"
                  >
                    <td className="px-6 py-3.5 font-medium text-[var(--color-text-primary)]">
                      {entry.activity}
                    </td>
                    <td className="px-6 py-3.5 text-[var(--color-text-muted)]">
                      {entry.dateLabel}
                    </td>
                    <td className="px-6 py-3.5 font-medium text-[var(--color-text-secondary)] tabular-nums">
                      -{entry.creditsUsed}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-flex rounded-md bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--color-accent)]">
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.section>
    </div>
  );
};
