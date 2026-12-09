import React from 'react';
import {
  MERIDIAN_INDUSTRIES,
  type ServiceSlug,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { IndustrySectionCard } from '../components/IndustrySectionCard';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface IndustriesProps {
  onNavigateHome: () => void;
  onExploreService: (slug: ServiceSlug) => void;
  onConsultIndustry: (industryName: string) => void;
  onExploreStudies: () => void;
}

export const Industries: React.FC<IndustriesProps> = ({
  onNavigateHome,
  onExploreService,
  onConsultIndustry,
  onExploreStudies,
}) => {
  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Industries' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Industries Served
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Sector depth calibrated to operational realities, margins, and regulation.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#54606A]">
                Across six foundational sectors, our teams tailor governance frameworks to each industry’s capital structure and operating cadence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {MERIDIAN_INDUSTRIES.map((industry) => (
              <IndustrySectionCard
                key={industry.id}
                industry={industry}
                onExploreService={onExploreService}
                onConsult={onConsultIndustry}
              />
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTASection
        onConsult={() => onConsultIndustry('Technology')}
        onSecondaryAction={onExploreStudies}
      />
    </div>
  );
};
