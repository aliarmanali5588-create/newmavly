import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MERIDIAN_INDUSTRIES, type ServiceSlug } from '../data/corporateData';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';

export interface IndustriesServedSectionProps {
  onViewIndustries: () => void;
  onExploreService: (slug: ServiceSlug) => void;
}

export const IndustriesServedSection: React.FC<IndustriesServedSectionProps> = ({
  onViewIndustries,
  onExploreService,
}) => {
  return (
    <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Sector Expertise"
            title="Industries where regulatory, operational, and capital complexity converge."
          />
          <Button variant="secondary" size="md" onClick={onViewIndustries}>
            Explore All Sectors
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-[#172B3A]/12 bg-[#172B3A]/12 md:grid-cols-2 lg:grid-cols-3">
          {MERIDIAN_INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className="flex flex-col justify-between bg-[#FFFFFF] p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="t8-tabular font-semibold tracking-[0.14em] text-[#5276D8]">
                    {industry.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
                    Sector Practice
                  </span>
                </div>

                <h3 className="t8-display mt-3 text-xl font-semibold text-[#172B3A]">
                  {industry.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#54606A]">
                  {industry.overview}
                </p>
              </div>

              <div className="mt-6 border-t border-[#172B3A]/10 pt-4">
                <button
                  type="button"
                  onClick={() => onExploreService(industry.relatedService)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] transition-colors hover:text-[#5276D8]"
                >
                  <span>Primary Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
