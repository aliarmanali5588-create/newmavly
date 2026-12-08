import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { MavlyButton } from './MavlyButton';

type BillingCycle = 'monthly' | 'yearly';

interface PlanSpec {
  id: 'starter' | 'pro' | 'agency' | 'custom';
  name: string;
  tagline: string;
  monthlyPrice?: string;
  yearlyMonthlyEquivalent?: string;
  yearlyAnnualTotal?: string;
  customMonthlyLabel?: string;
  customYearlyLabel?: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

const PLANS: PlanSpec[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For turning early ideas into structured websites.',
    monthlyPrice: '$12',
    yearlyMonthlyEquivalent: '$9.60',
    yearlyAnnualTotal: '$115.20',
    ctaLabel: 'Try The Magic',
    features: [
      'Prompt-to-website composer',
      'Responsive layout synthesis',
      'Clean React & TypeScript structure',
      'Starter layout templates',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For builders refining layouts, tokens, and source code.',
    monthlyPrice: '$29',
    yearlyMonthlyEquivalent: '$23.20',
    yearlyAnnualTotal: '$278.40',
    highlighted: true,
    ctaLabel: 'Choose Pro',
    features: [
      'Everything in Starter',
      'Editable component codebase',
      'Custom design token palettes',
      'Full template library access',
    ],
  },
  {
    id: 'agency',
    name: 'Agency',
    tagline: 'For teams crafting multiple client-ready systems.',
    monthlyPrice: '$59',
    yearlyMonthlyEquivalent: '$47.20',
    yearlyAnnualTotal: '$566.40',
    ctaLabel: 'Choose Agency',
    features: [
      'Everything in Pro',
      'Reusable brand system presets',
      'Multi-layout architecture workflows',
      'Extended project organization',
    ],
  },
  {
    id: 'custom',
    name: 'Custom',
    tagline: 'Tailored to your organization’s specific requirements.',
    customMonthlyLabel: 'Custom pricing',
    customYearlyLabel: 'Custom',
    ctaLabel: 'Contact Sales',
    features: [
      'Everything in Agency',
      'Tailored design token systems',
      'Custom component architecture',
      'Dedicated onboarding inquiry',
    ],
  },
];

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface PricingSectionProps {
  onNavigateToLogin: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onNavigateToLogin,
}) => {
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const shouldReduceMotion = useReducedMotion();

  const isYearly = billing === 'yearly';

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-section-heading"
      className="w-full scroll-mt-[76px] border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* Section Introduction */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="mx-auto max-w-[580px] text-center"
        >
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
            SIMPLE, TRANSPARENT PRICING
          </p>
          <h2
            id="pricing-section-heading"
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#181C19]"
          >
            Plans that grow with your ideas.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#424A43] sm:text-[17px]">
            Start small, build bigger, and choose the plan that fits your
            ambitions.
          </p>
        </motion.div>

        {/* Monthly / Yearly Billing Toggle */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.08, ease: easeMinimal }}
          className="mt-10 flex justify-center"
        >
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#DEE5DD]/55 p-1"
          >
            <button
              type="button"
              aria-pressed={!isYearly}
              onClick={() => setBilling('monthly')}
              className={`relative cursor-pointer rounded-lg px-5 py-2 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 ${
                !isYearly ? 'text-[#576A5A]' : 'text-[#181C19]'
              }`}
            >
              {!isYearly && (
                <motion.span
                  layoutId="mavly-billing-indicator"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.24, ease: easeMinimal }
                  }
                  className="absolute inset-0 z-0 rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF]"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>

            <button
              type="button"
              aria-pressed={isYearly}
              onClick={() => setBilling('yearly')}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 ${
                isYearly ? 'text-[#576A5A]' : 'text-[#181C19]'
              }`}
            >
              {isYearly && (
                <motion.span
                  layoutId="mavly-billing-indicator"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.24, ease: easeMinimal }
                  }
                  className="absolute inset-0 z-0 rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF]"
                />
              )}
              <span className="relative z-10">Yearly</span>
              <span className="relative z-10 rounded-md bg-[#DEE5DD] px-2 py-0.5 text-[11px] font-medium text-[#576A5A]">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Four Balanced Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {PLANS.map((plan, index) => {
            const isCustom = plan.id === 'custom';

            return (
              <motion.article
                key={plan.id}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.45,
                  delay: 0.06 + index * 0.06,
                  ease: easeMinimal,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        borderColor: plan.highlighted
                          ? '#576A5A'
                          : 'rgba(87, 106, 90, 0.45)',
                        boxShadow: '0 0 22px rgba(87, 106, 90, 0.07)',
                      }
                }
                className={`flex flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-6 transition-colors duration-200 sm:p-7 ${
                  plan.highlighted
                    ? 'border-[#576A5A]/65 shadow-[0_12px_30px_-20px_rgba(87,106,90,0.22)]'
                    : 'border-[rgba(24,28,25,0.10)] shadow-[0_6px_22px_-18px_rgba(24,28,25,0.08)]'
                }`}
              >
                <div>
                  {/* Plan Header */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#181C19]">
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <span className="text-[12px] font-medium text-[#576A5A]">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p className="mt-2 min-h-[42px] text-[13.5px] leading-[1.55] text-[#778078]">
                    {plan.tagline}
                  </p>

                  {/* Fixed-Height Price Block (Prevents Layout Shift) */}
                  <div className="mt-6 min-h-[86px] border-b border-[rgba(24,28,25,0.08)] pb-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${plan.id}-${billing}`}
                        initial={shouldReduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.18, ease: easeMinimal }}
                      >
                        {isCustom ? (
                          <div>
                            <div className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19]">
                              {isYearly
                                ? plan.customYearlyLabel
                                : plan.customMonthlyLabel}
                            </div>
                            <p className="mt-2 text-[12.5px] text-[#778078]">
                              Discuss custom requirements
                            </p>
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-baseline gap-2 tabular-nums">
                              <span className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#181C19]">
                                {isYearly
                                  ? plan.yearlyMonthlyEquivalent
                                  : plan.monthlyPrice}
                              </span>
                              <span className="text-[14px] text-[#778078]">
                                / month
                              </span>
                              {isYearly && (
                                <span className="ml-1 text-[13px] text-[#778078] line-through">
                                  {plan.monthlyPrice}
                                </span>
                              )}
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-2 text-[12.5px] tabular-nums">
                              {isYearly ? (
                                <>
                                  <span className="text-[#424A43]">
                                    Billed {plan.yearlyAnnualTotal} annually
                                  </span>
                                  <span className="font-medium text-[#576A5A]">
                                    Save 20%
                                  </span>
                                </>
                              ) : (
                                <span className="text-[#778078]">
                                  Billed monthly in USD
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Concise Feature List */}
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#424A43]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#576A5A]"
                          strokeWidth={2}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Aligned Stationary CTA Button */}
                <div className="mt-8 pt-2">
                  <MavlyButton
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    size="md"
                    fullWidth
                    onClick={onNavigateToLogin}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </MavlyButton>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
