import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { PricingCard } from '../components/PricingCard';
import { Button } from '../components/Button';
import {
  FORMAFLOW_PRICING_TIERS,
  type FormaFlowPageKey,
  type PricingTier,
} from '../data/formaflowData';

interface PricingSectionProps {
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onNavigatePage,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [yearly, setYearly] = useState(true);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);

  const handleSelectTier = (tier: PricingTier) => {
    if (tier.id === 'custom') {
      onNavigatePage('contact');
      return;
    }
    setSelectedTier(tier);
  };

  return (
    <section
      id="pricing"
      className="border-t border-white/10 bg-[#101114] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="TRANSPARENT PLANS (ILLUSTRATIVE)"
            title="Predictable pricing that scales with your workspace."
            subtitle="Illustrative plan options structured for early squads, scaling product teams, and multi-department organizations."
          />

          {/* Smooth Animated Monthly / Yearly Toggle */}
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div
              role="group"
              aria-label="Billing interval"
              className="relative inline-flex items-center rounded-xl border border-white/12 bg-[#17191F] p-1"
            >
              {(
                [
                  { id: 'monthly', label: 'Monthly', isYearly: false },
                  { id: 'yearly', label: 'Yearly (-20% Illustrative)', isYearly: true },
                ] as const
              ).map((option) => {
                const active = yearly === option.isYearly;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setYearly(option.isYearly)}
                    className={`relative z-10 cursor-pointer rounded-lg px-4 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                      active ? 'text-[#101114]' : 'text-[#A2A5AE] hover:text-[#F5F5F3]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-pricing-toggle-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 -z-10 rounded-lg bg-[#9A8CFF]"
                      />
                    )}
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4-Column Illustrative Plan Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FORMAFLOW_PRICING_TIERS.map((tier) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              yearly={yearly}
              isSelected={selectedTier?.id === tier.id}
              onSelect={handleSelectTier}
            />
          ))}
        </div>

        {/* Local Interactive Plan Confirmation + Compare Link */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#17191F] px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-[13.5px] text-[#A2A5AE]">
            {selectedTier ? (
              <>
                <strong className="font-semibold text-[#76D9C7]">
                  {selectedTier.name}
                </strong>{' '}
                plan selected locally ({yearly ? 'Yearly' : 'Monthly'} preview rate). No payment or signup is processed in this template preview.
              </>
            ) : (
              'Select any tier above to preview plan configuration, or inspect the full feature comparison matrix.'
            )}
          </p>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigatePage('pricing')}
          >
            <span>Compare All Features</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} />
          </Button>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
