import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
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
    <div className="mx-auto w-full max-w-[1120px] px-5 pb-16 pt-8 sm:px-8 sm:pt-10">
      {/* Page Introduction */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.32, ease: easeMinimal }}
        className="flex flex-col justify-between gap-5 border-b border-[rgba(24,28,25,0.08)] pb-6 sm:flex-row sm:items-end"
      >
        <div>
          <p className="text-[11.5px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
            YOUR AI USAGE
          </p>
          <h1 className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19] sm:text-[28px]">
            Credits &amp; Usage
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[#424A43]">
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
        className="mt-7 rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-6 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="credits-balance-heading"
                className="text-[16px] font-semibold tracking-[-0.015em] text-[#181C19]"
              >
                Credit Balance Overview
              </h2>
              <span className="rounded-md bg-[#DEE5DD] px-2 py-0.5 text-[11px] font-medium text-[#576A5A]">
                Sample data
              </span>
            </div>
            <p className="mt-1 text-[13.5px] text-[#778078]">
              Current plan:{' '}
              <span className="font-medium text-[#424A43]">
                {DEMO_CREDITS_SAMPLE.planName}
              </span>{' '}
              · Frontend preview only
            </p>
          </div>

          <div className="text-left sm:text-right tabular-nums">
            <div className="flex items-baseline gap-1.5 sm:justify-end">
              <span className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#181C19]">
                {DEMO_CREDITS_SAMPLE.remaining}
              </span>
              <span className="text-[14px] text-[#778078]">
                / {DEMO_CREDITS_SAMPLE.total} credits
              </span>
            </div>
            <p className="mt-1 text-[12px] text-[#778078]">
              {DEMO_CREDITS_SAMPLE.note}
            </p>
          </div>
        </div>

        {/* Visual Usage Progress Bar */}
        <div className="mt-6">
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#DEE5DD]">
            <motion.div
              initial={shouldReduceMotion ? false : { width: 0 }}
              animate={{ width: `${availablePercent}%` }}
              transition={{ duration: 0.5, ease: easeMinimal }}
              className="h-full rounded-full bg-[#576A5A]"
            />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#424A43] tabular-nums">
            <span>
              {DEMO_CREDITS_SAMPLE.remaining} of {DEMO_CREDITS_SAMPLE.total}{' '}
              sample credits available ({availablePercent}%)
            </span>
            <span className="text-[#778078]">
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
        <div className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5">
          <p className="text-[12.5px] font-medium text-[#778078]">
            Available Credits
          </p>
          <p className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19] tabular-nums">
            {DEMO_CREDITS_SAMPLE.remaining}
          </p>
          <p className="mt-1.5 text-[12px] text-[#576A5A]">
            Sample balance remaining
          </p>
        </div>

        <div className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5">
          <p className="text-[12.5px] font-medium text-[#778078]">
            Used Credits
          </p>
          <p className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19] tabular-nums">
            {DEMO_CREDITS_SAMPLE.used}
          </p>
          <p className="mt-1.5 text-[12px] text-[#778078]">
            Sample preview activity
          </p>
        </div>

        <div className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5">
          <p className="text-[12.5px] font-medium text-[#778078]">
            Credit Allocation
          </p>
          <p className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19] tabular-nums">
            {DEMO_CREDITS_SAMPLE.total}
          </p>
          <p className="mt-1.5 text-[12px] text-[#778078]">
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
        className="mt-7 overflow-hidden rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(24,28,25,0.08)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Layers className="h-4 w-4 text-[#576A5A]" strokeWidth={1.85} />
            <h2
              id="credit-history-heading"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#181C19]"
            >
              Credit Usage History
            </h2>
            <span className="rounded-md bg-[#FAFAF8] px-2 py-0.5 text-[11px] font-medium text-[#778078] border border-[rgba(24,28,25,0.08)]">
              Sample preview
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowEmptyPreview((prev) => !prev)}
            className="cursor-pointer rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-3 py-1.5 text-[12px] font-medium text-[#424A43] transition-colors duration-150 hover:border-[#576A5A]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
          >
            {showEmptyPreview ? 'Show sample entries' : 'Preview empty state'}
          </button>
        </div>

        {historyRows.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#576A5A]">
              <Sparkles className="h-4 w-4" strokeWidth={1.8} />
            </div>
            <h3 className="mt-3.5 text-[15px] font-semibold text-[#181C19]">
              No credit usage history yet.
            </h3>
            <p className="mx-auto mt-1 max-w-[380px] text-[13.5px] leading-[1.55] text-[#778078]">
              Credit deductions and generation records will appear here once
              the website-building workspace is connected.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] text-[11.5px] font-medium tracking-[0.04em] uppercase text-[#778078]">
                  <th className="px-6 py-3">Activity</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Credits Used</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(24,28,25,0.07)] text-[13.5px]">
                {historyRows.map((entry) => (
                  <tr
                    key={entry.id}
                    className="transition-colors duration-150 hover:bg-[#FAFAF8]"
                  >
                    <td className="px-6 py-3.5 font-medium text-[#181C19]">
                      {entry.activity}
                    </td>
                    <td className="px-6 py-3.5 text-[#778078]">
                      {entry.dateLabel}
                    </td>
                    <td className="px-6 py-3.5 font-medium text-[#424A43] tabular-nums">
                      -{entry.creditsUsed}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-flex rounded-md bg-[#DEE5DD]/70 px-2 py-0.5 text-[11.5px] font-medium text-[#576A5A]">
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
