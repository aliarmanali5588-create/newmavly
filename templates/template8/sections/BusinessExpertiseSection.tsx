import React from 'react';
import {
  MERIDIAN_FRAMEWORK_SVG,
  MERIDIAN_GROWTH_SVG,
} from '../data/corporateData';
import { SectionHeading } from '../components/SectionHeading';

const METHODOLOGY_STEPS = [
  {
    phase: 'Phase 01',
    title: 'Diagnostic Clarity',
    detail:
      'Audit margin pools, operational bottlenecks, decision rights, and capital efficiency using verified company data rather than assumptions.',
  },
  {
    phase: 'Phase 02',
    title: 'Architecture & Sequencing',
    detail:
      'Design an actionable multi-quarter roadmap aligning leadership accountability, supply capacity, technology investments, and commercial pricing.',
  },
  {
    phase: 'Phase 03',
    title: 'Disciplined Rollout',
    detail:
      'Embed clear milestone governance and operational cadence alongside client teams until measurable targets become standard routine.',
  },
];

export const BusinessExpertiseSection: React.FC = () => {
  return (
    <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Methodology & Governance"
              title="Connecting boardroom strategy directly to operational mechanics."
              description="Every engagement combines analytical financial modeling with practical operational execution so strategic priorities survive contact with quarterly reality."
            />

            <div className="mt-8 space-y-5">
              {METHODOLOGY_STEPS.map((item) => (
                <div
                  key={item.phase}
                  className="border-t border-[#172B3A]/14 pt-4"
                >
                  <p className="t8-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5276D8]">
                    {item.phase}
                  </p>
                  <h3 className="t8-display mt-1 text-lg font-semibold text-[#172B3A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#54606A]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:col-span-7">
            <div className="border border-[#172B3A]/12 bg-[#FFFFFF] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#172B3A]/10 pb-3 text-[11px] uppercase tracking-[0.16em] text-[#747F89]">
                <span>Three-Phase Advisory Operating Framework</span>
                <span className="text-[#5276D8]">Meridian Method</span>
              </div>
              <img
                src={MERIDIAN_FRAMEWORK_SVG}
                alt="Three-phase business strategy, execution governance, and margin discipline schematic"
                className="mt-4 w-full"
              />
            </div>

            <div className="border border-[#172B3A]/12 bg-[#FFFFFF] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#172B3A]/10 pb-3 text-[11px] uppercase tracking-[0.16em] text-[#747F89]">
                <span>Illustrative Margin &amp; Trajectory Benchmark</span>
                <span>Demonstration Model</span>
              </div>
              <img
                src={MERIDIAN_GROWTH_SVG}
                alt="Illustrative corporate margin stability and disciplined revenue trajectory graph"
                className="mt-4 w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
