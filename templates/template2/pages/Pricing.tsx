import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { PricingCard } from '../components/PricingCard';
import { FAQItem } from '../components/FAQItem';
import { Button } from '../components/Button';
import {
  FORMAFLOW_FAQS,
  FORMAFLOW_PRICING_TIERS,
  PRICING_COMPARISON_ROWS,
  type FormaFlowPageKey,
  type PricingTier,
} from '../data/formaflowData';

interface PricingProps {
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onNavigatePage }) => {
  const shouldReduceMotion = useReducedMotion();
  const [yearly, setYearly] = useState(true);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSelectTier = (tier: PricingTier) => {
    if (tier.id === 'custom') {
      onNavigatePage('contact');
      return;
    }
    setSelectedTier(tier);
  };

  return (
    <>
      {/* Pricing Hero + Cards */}
      <section className="relative overflow-hidden bg-[#101114] pb-20 pt-12 sm:pb-28 sm:pt-20">
        <div
          aria-hidden="true"
          className="t2-grid-bg pointer-events-none absolute inset-0 opacity-40"
        />

        <ResponsiveContainer className="relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="t2-eyebrow mb-4">PRICING &amp; PLANS (ILLUSTRATIVE)</p>
            <h1 className="t2-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F3]">
              Predictable pricing built for clarity.
            </h1>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#A2A5AE]">
              Explore illustrative plan tiers below. No credit card, external checkout, or live billing is connected in this template preview.
            </p>

            {/* Animated Toggle */}
            <div className="mt-8 inline-flex items-center rounded-xl border border-white/12 bg-[#17191F] p-1">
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
                        layoutId="pricing-page-toggle-pill"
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

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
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

          {selectedTier && (
            <div
              role="status"
              className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#76D9C7]/45 bg-[#17191F] px-6 py-4 sm:flex-row sm:items-center"
            >
              <p className="text-[13.5px] text-[#F5F5F3]">
                Preview selection: <strong className="text-[#76D9C7]">{selectedTier.name}</strong> ({yearly ? 'Yearly' : 'Monthly'} illustrative view). Ready to discuss deployment?
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => onNavigatePage('contact')}
              >
                Proceed to Contact Inquiry
              </Button>
            </div>
          )}
        </ResponsiveContainer>
      </section>

      {/* Full Comparison Matrix */}
      <section className="border-t border-white/10 bg-[#17191F] py-20 sm:py-24">
        <ResponsiveContainer>
          <SectionHeading
            eyebrow="FEATURE COMPARISON"
            title="Compare workspace capabilities."
            tone="teal"
          />

          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-[#101114]">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-white/10 bg-[#20232A]/60 text-[12px] uppercase tracking-[0.12em] text-[#A2A5AE]">
                  <th className="px-6 py-4 font-semibold text-[#F5F5F3]">
                    Capability
                  </th>
                  <th className="px-5 py-4 font-semibold">Starter</th>
                  <th className="px-5 py-4 font-semibold text-[#C4BAFF]">
                    Pro
                  </th>
                  <th className="px-5 py-4 font-semibold">Business</th>
                  <th className="px-5 py-4 font-semibold">Custom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 tabular-nums">
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#17191F]/60">
                    <td className="px-6 py-4 font-medium text-[#F5F5F3]">
                      {row.feature}
                    </td>
                    <td className="px-5 py-4 text-[#A2A5AE]">{row.starter}</td>
                    <td className="px-5 py-4 font-medium text-[#F5F5F3]">
                      {row.pro}
                    </td>
                    <td className="px-5 py-4 text-[#A2A5AE]">{row.business}</td>
                    <td className="px-5 py-4 text-[#76D9C7]">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ResponsiveContainer>
      </section>

      {/* Pricing FAQ */}
      <section className="border-t border-white/10 bg-[#101114] py-20 sm:py-24">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="PRICING FAQ"
                title="Billing & plan questions."
                subtitle="Clear answers about illustrative rates, seats, and onboarding."
              />
            </div>
            <div className="border-t border-white/10 lg:col-span-7">
              {FORMAFLOW_FAQS.slice(2, 6).map((item, idx) => (
                <FAQItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openFaq === idx}
                  onToggle={() =>
                    setOpenFaq((prev) => (prev === idx ? null : idx))
                  }
                />
              ))}
            </div>
          </div>
        </ResponsiveContainer>
      </section>
    </>
  );
};

export default Pricing;
