import React from 'react';
import {
  MERIDIAN_FRAMEWORK_SVG,
  MERIDIAN_SERVICES,
  type ServiceSlug,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface ServicesProps {
  onNavigateHome: () => void;
  onOpenService: (slug: ServiceSlug) => void;
  onConsult: () => void;
  onExploreIndustries: () => void;
}

export const Services: React.FC<ServicesProps> = ({
  onNavigateHome,
  onOpenService,
  onConsult,
  onExploreIndustries,
}) => {
  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Services' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Advisory Services
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Integrated strategic and operational practices tailored to enterprise scale.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#54606A]">
                Select any practice below for dedicated engagement architecture, deliverable scope, and illustrative outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MERIDIAN_SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                onOpenService={onOpenService}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Engagement Architecture"
                title="Structured milestones from board scoping through frontline handoff."
                description="Every Meridian mandate follows transparent quarterly governance gates rather than open-ended consulting retainers."
              />
            </div>
            <div className="border border-[#172B3A]/12 bg-[#FFFFFF] p-6 lg:col-span-7">
              <img
                src={MERIDIAN_FRAMEWORK_SVG}
                alt="Meridian Partners three-stage corporate advisory architecture"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTASection
        onConsult={onConsult}
        onSecondaryAction={onExploreIndustries}
        secondaryLabel="Explore Industries"
      />
    </div>
  );
};
