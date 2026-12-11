import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { MavlyButton } from '../../MavlyButton';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const STARTER_PLAN_FEATURES = [
  'Prompt-to-website composer',
  'Responsive layout synthesis',
  'Clean React & TypeScript structure',
  'Starter layout templates',
] as const;

interface SettingsBillingPageProps {
  onExplorePlans: () => void;
}

export const SettingsBillingPage: React.FC<SettingsBillingPageProps> = ({
  onExplorePlans,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [preferredCycle, setPreferredCycle] = useState<'monthly' | 'yearly'>(
    'monthly'
  );

  const isYearly = preferredCycle === 'yearly';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[25px]">
          Plans and Billing
        </h1>
        <p className="mt-1.5 text-[14.5px] text-[var(--color-text-secondary)]">
          Review your current plan and billing preferences.
        </p>
      </div>

      {/* A & B. Current Subscription / Current Plan Card */}
      <motion.section
        aria-labelledby="current-subscription-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: easeMinimal }}
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-divider)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="current-subscription-heading"
                className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
              >
                Current Plan
              </h2>
              <span className="rounded-md bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
                Sample preview
              </span>
            </div>
            <p className="mt-1 text-[13.5px] text-[var(--color-text-muted)]">
              Sample billing overview for this frontend-only phase. No active
              payment subscription is attached.
            </p>
          </div>

          <MavlyButton variant="primary" size="md" onClick={onExplorePlans}>
            <span>Explore Plans</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
          </MavlyButton>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-[24px] font-semibold tracking-[-0.025em] text-[var(--color-text-primary)]">
                Starter
              </span>
              <span className="text-[13px] font-medium text-[var(--color-accent)]">
                {isYearly ? 'Yearly preview (Save 20%)' : 'Monthly preview'}
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2 tabular-nums">
              <span className="text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-text-primary)]">
                {isYearly ? '$15.20' : '$19'}
              </span>
              <span className="text-[14px] text-[var(--color-text-muted)]">/ month</span>
              {isYearly && (
                <span className="ml-1 text-[13px] text-[var(--color-text-muted)] line-through">
                  $19
                </span>
              )}
            </div>

            <p className="mt-1.5 text-[12.5px] text-[var(--color-text-muted)] tabular-nums">
              {isYearly
                ? 'Billed $182.40 annually (USD) · Sample preview'
                : 'Billed monthly in USD · Sample preview'}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {STARTER_PLAN_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-[13.5px] text-[var(--color-text-secondary)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    strokeWidth={2}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--color-divider)] bg-[var(--color-background)] p-4 lg:w-[240px]">
            <p className="text-[11.5px] font-medium tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
              Available Tiers (USD)
            </p>
            <ul className="mt-3 space-y-2 text-[13px] tabular-nums">
              <li className="flex items-center justify-between text-[var(--color-text-primary)]">
                <span className="font-medium">Starter</span>
                <span>{isYearly ? '$15.20/mo' : '$19/mo'}</span>
              </li>
              <li className="flex items-center justify-between text-[var(--color-text-secondary)]">
                <span>Pro</span>
                <span>{isYearly ? '$23.20/mo' : '$29/mo'}</span>
              </li>
              <li className="flex items-center justify-between text-[var(--color-text-secondary)]">
                <span>Agency</span>
                <span>{isYearly ? '$47.20/mo' : '$59/mo'}</span>
              </li>
              <li className="flex items-center justify-between text-[var(--color-text-muted)]">
                <span>Custom</span>
                <span>Custom</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={onExplorePlans}
              className="mt-4 w-full cursor-pointer rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              Compare in Pricing
            </button>
          </div>
        </div>
      </motion.section>

      {/* D. Billing Preferences */}
      <motion.section
        aria-labelledby="billing-preferences-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, delay: 0.05, ease: easeMinimal }}
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-7"
      >
        <div className="border-b border-[var(--color-divider)] pb-4">
          <h2
            id="billing-preferences-heading"
            className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
          >
            Billing Preferences
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
            Local display preferences only. Checkout and payment methods are not
            connected in this phase.
          </p>
        </div>

        <div className="divide-y divide-[var(--color-divider)]">
          <div className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[14px] font-medium text-[var(--color-text-primary)]">
                Billing cycle display
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                Toggle between Monthly and Yearly (20% off) pricing preview.
              </p>
            </div>

            <div
              role="group"
              aria-label="Billing cycle preference"
              className="inline-flex w-fit max-w-full flex-wrap items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-accent-tint)] p-1"
            >
              <button
                type="button"
                aria-pressed={!isYearly}
                onClick={() => setPreferredCycle('monthly')}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:px-3.5 ${
                  !isYearly
                    ? 'border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-accent)]'
                    : 'text-[var(--color-text-primary)]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={isYearly}
                onClick={() => setPreferredCycle('yearly')}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:px-3.5 ${
                  isYearly
                    ? 'border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-accent)]'
                    : 'text-[var(--color-text-primary)]'
                }`}
              >
                Yearly · Save 20%
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 pt-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[14px] font-medium text-[var(--color-text-primary)]">
                Billing currency
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                All Mavly plans are denominated strictly in US Dollars.
              </p>
            </div>
            <span className="w-fit rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-1.5 text-[13px] font-medium text-[var(--color-text-secondary)]">
              USD ($)
            </span>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
