import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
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

/* -------------------------------------------------------------------------- */
/* Mechanical Odometer Vertical Rolling Digit (Top -> Bottom CSS Transform)   */
/* -------------------------------------------------------------------------- */
function buildDigitReel(
  prev: string,
  next: string,
  direction: 'up' | 'down'
): string[] {
  if (prev === next) return [next];

  // Entering digit rolls in from top through preceding digits
  if (prev === '' && next !== '') {
    const d = Number(next);
    return [next, String((d + 9) % 10), String((d + 8) % 10), ''];
  }

  // Exiting digit rolls downward out of view
  if (prev !== '' && next === '') {
    return ['', prev];
  }

  const a = Number(prev);
  const b = Number(next);
  const steps =
    direction === 'down' ? (a - b + 10) % 10 : (b - a + 10) % 10;
  const count = Math.max(1, steps);

  // Build top-to-bottom sequence [next, ..., prev] so animating from bottom to top
  // visually rolls every digit from TOP to BOTTOM.
  const reel: string[] = [];
  for (let s = count; s >= 0; s--) {
    const val =
      direction === 'down' ? (a - s + 10) % 10 : (a + s) % 10;
    reel.push(String(val));
  }
  return reel;
}

interface RollingDigitProps {
  digit: string;
  direction: 'up' | 'down';
  delayMs?: number;
  reducedMotion: boolean;
  collapsible?: boolean;
}

const RollingDigit: React.FC<RollingDigitProps> = ({
  digit,
  direction,
  delayMs = 0,
  reducedMotion,
  collapsible = false,
}) => {
  const prevDigitRef = useRef<string>(digit);
  const stripRef = useRef<HTMLSpanElement>(null);
  const [reel, setReel] = useState<string[]>(() => [digit]);

  useLayoutEffect(() => {
    const prev = prevDigitRef.current;
    if (prev === digit) return;
    prevDigitRef.current = digit;

    if (reducedMotion) {
      setReel([digit]);
      return;
    }

    const nextReel = buildDigitReel(prev, digit, direction);
    setReel(nextReel);
  }, [digit, direction, reducedMotion]);

  useLayoutEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    if (reducedMotion || reel.length <= 1) {
      el.style.transition = 'none';
      el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    const startOffsetEm = (reel.length - 1) * 1.12;
    el.style.transition = 'none';
    el.style.transform = `translate3d(0, -${startOffsetEm}em, 0)`;

    // Commit starting frame before triggering GPU-composited transition
    void el.offsetHeight;

    const durationMs = Math.min(580, 360 + (reel.length - 1) * 35);
    el.style.transition = `transform ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`;
    el.style.transform = 'translate3d(0, 0, 0)';
  }, [reel, delayMs, reducedMotion]);

  const isPresent = digit !== '';
  const isNarrowDigit = digit === '1';

  return (
    <span
      className="relative inline-block h-[1.12em] overflow-hidden align-top tabular-nums"
      style={{
        ...(collapsible
          ? {
              maxWidth: isPresent ? '1ch' : '0px',
              transition: reducedMotion
                ? 'none'
                : `max-width 360ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, margin 360ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
            }
          : undefined),
        ...(isNarrowDigit ? { marginLeft: '-0.04em', marginRight: '-0.04em' } : undefined),
      }}
    >
      {/* Tabular width anchor */}
      <span aria-hidden="true" className="invisible block leading-[1.12]">
        0
      </span>

      {/* Vertical rolling digit strip */}
      <span
        ref={stripRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 block text-center leading-[1.12] will-change-transform"
      >
        {reel.map((d, idx) => (
          <span key={`${idx}-${d}`} className="block h-[1.12em] leading-[1.12]">
            {d === '' ? '\u00A0' : d}
          </span>
        ))}
      </span>
    </span>
  );
};

interface ParsedPrice {
  currency: string;
  tens: string;
  ones: string;
  decimal: string;
  tenths: string;
  hundredths: string;
}

function parsePriceParts(price: string): ParsedPrice {
  const match = price.match(/^([^0-9]*)(\d+)(?:\.(\d)(\d))?$/);
  if (!match) {
    return {
      currency: '$',
      tens: '',
      ones: '0',
      decimal: '',
      tenths: '',
      hundredths: '',
    };
  }
  const currency = match[1] || '$';
  const intPart = match[2] || '0';
  const tens = intPart.length >= 2 ? intPart[intPart.length - 2] : '';
  const ones = intPart[intPart.length - 1];
  const tenths = match[3] ?? '';
  const hundredths = match[4] ?? '';
  const decimal = tenths !== '' ? '.' : '';
  return { currency, tens, ones, decimal, tenths, hundredths };
}

interface OdometerPriceProps {
  price: string;
  direction: 'up' | 'down';
  reducedMotion: boolean;
}

const OdometerPrice: React.FC<OdometerPriceProps> = ({
  price,
  direction,
  reducedMotion,
}) => {
  const parts = parsePriceParts(price);
  const hasDecimal = parts.decimal !== '';

  return (
    <span
      aria-label={price}
      className="inline-flex h-[1.12em] items-center -space-x-[0.06em] leading-[1.12] tabular-nums"
    >
      <span aria-hidden="true" className="pr-[0.01em] leading-[1.12]">
        {parts.currency}
      </span>

      <RollingDigit
        digit={parts.tens}
        direction={direction}
        delayMs={0}
        reducedMotion={reducedMotion}
        collapsible
      />

      <RollingDigit
        digit={parts.ones}
        direction={direction}
        delayMs={35}
        reducedMotion={reducedMotion}
      />

      <span
        aria-hidden="true"
        className="inline-flex h-[1.12em] items-center -space-x-[0.06em] overflow-hidden leading-[1.12]"
        style={{
          maxWidth: hasDecimal ? '3ch' : '0px',
          opacity: hasDecimal ? 1 : 0,
          transition: reducedMotion
            ? 'none'
            : 'max-width 380ms cubic-bezier(0.16, 1, 0.3, 1) 45ms, opacity 240ms cubic-bezier(0.16, 1, 0.3, 1) 45ms',
        }}
      >
        <span className="-mx-[0.01em] leading-[1.12]">.</span>
        <RollingDigit
          digit={parts.tenths}
          direction={direction}
          delayMs={70}
          reducedMotion={reducedMotion}
        />
        <RollingDigit
          digit={parts.hundredths}
          direction={direction}
          delayMs={105}
          reducedMotion={reducedMotion}
        />
      </span>
    </span>
  );
};

interface PricingSectionProps {
  onNavigateToLogin: () => void;
  variant?: 'public' | 'dashboard';
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onNavigateToLogin,
  variant = 'public',
}) => {
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const shouldReduceMotion = useReducedMotion();

  const isYearly = billing === 'yearly';
  const isDashboard = variant === 'dashboard';

  return (
    <section
      id={isDashboard ? undefined : 'pricing'}
      aria-labelledby="pricing-section-heading"
      className={
        isDashboard
          ? 'w-full bg-transparent px-5 py-12 sm:px-8 sm:py-16'
          : 'w-full scroll-mt-[76px] border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32'
      }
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
                    {isCustom ? (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${plan.id}-${billing}`}
                          initial={shouldReduceMotion ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.18, ease: easeMinimal }}
                        >
                          <div className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19]">
                            {isYearly
                              ? plan.customYearlyLabel
                              : plan.customMonthlyLabel}
                          </div>
                          <p className="mt-2 text-[12.5px] text-[#778078]">
                            Discuss custom requirements
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    ) : (
                      <div>
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <span className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#181C19]">
                            <OdometerPrice
                              price={
                                isYearly
                                  ? plan.yearlyMonthlyEquivalent ?? '$0'
                                  : plan.monthlyPrice ?? '$0'
                              }
                              direction={isYearly ? 'down' : 'up'}
                              reducedMotion={Boolean(shouldReduceMotion)}
                            />
                          </span>
                          <span className="text-[14px] text-[#778078]">
                            / month
                          </span>
                          <AnimatePresence initial={false}>
                            {isYearly && (
                              <motion.span
                                key="monthly-strike"
                                initial={
                                  shouldReduceMotion ? false : { opacity: 0 }
                                }
                                animate={{ opacity: 1 }}
                                exit={
                                  shouldReduceMotion
                                    ? undefined
                                    : { opacity: 0 }
                                }
                                transition={{
                                  duration: 0.2,
                                  ease: easeMinimal,
                                }}
                                className="ml-1 text-[13px] text-[#778078] line-through"
                              >
                                {plan.monthlyPrice}
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>

                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={`${plan.id}-meta-${billing}`}
                            initial={
                              shouldReduceMotion ? false : { opacity: 0 }
                            }
                            animate={{ opacity: 1 }}
                            exit={
                              shouldReduceMotion ? undefined : { opacity: 0 }
                            }
                            transition={{ duration: 0.18, ease: easeMinimal }}
                            className="mt-2 flex items-center justify-between gap-2 text-[12.5px] tabular-nums"
                          >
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
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    )}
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

        {/* Need Credits Section */}
        <div className="mt-20 border-t border-[rgba(24,28,25,0.08)] pt-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeMinimal }}
            className="mx-auto max-w-[580px] text-center"
          >
            <h3 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19] sm:text-[28px]">
              Need Credits
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#424A43]">
              Need more credits for your next project? Choose the amount that works for you.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.45, delay: 0.1, ease: easeMinimal }}
            className="mx-auto mt-10 max-w-[640px] rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-6 shadow-[0_6px_22px_-18px_rgba(24,28,25,0.08)] sm:p-8"
          >
            <CreditPurchaseCard onCheckout={onNavigateToLogin} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface CreditPack {
  pack: number;
  credits: number;
  creditsFormatted: string;
  price: number;
  priceUsd: string;
  label: string;
}

const CREDIT_PACKS: CreditPack[] = [
  { pack: 2, credits: 225, creditsFormatted: '225', price: 12, priceUsd: '$12', label: '225 Credits — $12' },
  { pack: 3, credits: 360, creditsFormatted: '360', price: 19, priceUsd: '$19', label: '360 Credits — $19' },
  { pack: 4, credits: 450, creditsFormatted: '450', price: 24, priceUsd: '$24', label: '450 Credits — $24' },
  { pack: 5, credits: 675, creditsFormatted: '675', price: 35, priceUsd: '$35', label: '675 Credits — $35' },
  { pack: 6, credits: 900, creditsFormatted: '900', price: 45, priceUsd: '$45', label: '900 Credits — $45' },
  { pack: 7, credits: 1125, creditsFormatted: '1,125', price: 55, priceUsd: '$55', label: '1,125 Credits — $55' },
  { pack: 8, credits: 1350, creditsFormatted: '1,350', price: 65, priceUsd: '$65', label: '1,350 Credits — $65' },
  { pack: 9, credits: 1800, creditsFormatted: '1,800', price: 85, priceUsd: '$85', label: '1,800 Credits — $85' },
  { pack: 10, credits: 2250, creditsFormatted: '2,250', price: 99, priceUsd: '$99', label: '2,250 Credits — $99' },
];

interface CreditPurchaseCardProps {
  onCheckout: () => void;
}

const CreditPurchaseCard: React.FC<CreditPurchaseCardProps> = ({ onCheckout }) => {
  const [selectedPackIndex, setSelectedPackIndex] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedPack = CREDIT_PACKS[selectedPackIndex] || CREDIT_PACKS[0];

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setSelectedPackIndex((prev) => (prev < CREDIT_PACKS.length - 1 ? prev + 1 : prev));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setSelectedPackIndex((prev) => (prev > 0 ? prev - 1 : prev));
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    }
  };

  return (
    <div onKeyDown={handleKeyDown}>
      {/* Dropdown Field */}
      <div>
        <label
          id="select-credits-label"
          className="block text-[13.5px] font-medium tracking-[-0.01em] text-[#181C19]"
        >
          Select Credits
        </label>
        <div ref={dropdownRef} className="relative mt-2">
          <button
            type="button"
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-labelledby="select-credits-label"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] px-4 text-[14px] font-medium text-[#181C19] shadow-sm transition-colors duration-150 hover:border-[#576A5A] focus:border-[#576A5A] focus:outline-none focus:ring-2 focus:ring-[#576A5A]/20"
          >
            <span>{selectedPack.label}</span>
            <svg
              className={`h-4 w-4 text-[#778078] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {isOpen && (
            <div
              role="listbox"
              aria-labelledby="select-credits-label"
              className="absolute left-0 right-0 z-30 mt-1.5 max-h-[260px] overflow-y-auto rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-1.5 shadow-[0_10px_25px_-10px_rgba(24,28,25,0.15)]"
            >
              {CREDIT_PACKS.map((pack, idx) => {
                const isSelected = idx === selectedPackIndex;
                return (
                  <button
                    key={pack.pack}
                    role="option"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => {
                      setSelectedPackIndex(idx);
                      setIsOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors duration-100 ${
                      isSelected
                        ? 'bg-[#DEE5DD]/70 text-[#181C19]'
                        : 'text-[#424A43] hover:bg-[#FAFAF8] hover:text-[#181C19]'
                    }`}
                  >
                    <span>{pack.label}</span>
                    {isSelected && (
                      <span className="text-[12px] font-medium text-[#576A5A]">Selected</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Subtotal Summary */}
      <div className="mt-6 rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[14px]">
          <div>
            <span className="text-[#778078]">Credits:</span>{' '}
            <span className="font-semibold text-[#181C19] tabular-nums">
              {selectedPack.creditsFormatted}
            </span>
          </div>
          <div>
            <span className="text-[#778078]">Subtotal:</span>{' '}
            <span className="font-semibold text-[#181C19] tabular-nums">
              {selectedPack.priceUsd} USD
            </span>
          </div>
        </div>
      </div>

      {/* Purchase CTA */}
      <div className="mt-6">
        <MavlyButton
          variant="primary"
          size="lg"
          fullWidth
          onClick={onCheckout}
        >
          <span>Continue to Checkout</span>
          <ArrowRight className="h-4 w-4" />
        </MavlyButton>
      </div>
    </div>
  );
};
