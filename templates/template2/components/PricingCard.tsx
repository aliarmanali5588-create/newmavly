import React from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { PricingTier } from '../data/formaflowData';
import { Button } from './Button';

interface PricingCardProps {
  tier: PricingTier;
  yearly: boolean;
  isSelected: boolean;
  onSelect: (tier: PricingTier) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  tier,
  yearly,
  isSelected,
  onSelect,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const displayPrice = yearly ? tier.yearlyPrice : tier.monthlyPrice;
  const isCustom = displayPrice === 'Custom';

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-200 ${
        tier.highlighted
          ? 'border-[#9A8CFF]/70 bg-[#20232A]'
          : isSelected
            ? 'border-[#76D9C7]/70 bg-[#17191F]'
            : 'border-white/10 bg-[#17191F] hover:border-white/25'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="t2-display text-[19px] font-semibold text-[#F5F5F3]">
            {tier.name}
          </h3>
          {tier.highlighted && (
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C4BAFF]">
              Recommended
            </span>
          )}
        </div>

        <p className="mt-1 text-[12.5px] text-[#76D9C7]">{tier.audience}</p>

        <div className="mt-6 flex items-baseline gap-1.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={displayPrice}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="t2-display text-[36px] font-semibold tracking-[-0.03em] text-[#F5F5F3] tabular-nums"
            >
              {displayPrice}
            </motion.span>
          </AnimatePresence>
          {!isCustom && (
            <span className="text-[13px] text-[#A2A5AE]">/ member / mo</span>
          )}
        </div>

        <p className="mt-3 text-[13.5px] leading-[1.6] text-[#A2A5AE]">
          {tier.description}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[13.5px] text-[#F5F5F3]/90">
          {tier.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#76D9C7]"
                strokeWidth={2}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <Button
          variant={tier.highlighted ? 'primary' : 'secondary'}
          size="md"
          onClick={() => onSelect(tier)}
          className="w-full"
        >
          {isSelected ? `${tier.name} Selected (Preview)` : tier.ctaLabel}
        </Button>
      </div>
    </article>
  );
};
