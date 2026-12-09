import React from 'react';
import { MERIDIAN_SERVICES, type ServiceSlug } from '../data/corporateData';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';

export interface ServicesOverviewSectionProps {
  onOpenService: (slug: ServiceSlug) => void;
  onViewAllServices: () => void;
}

export const ServicesOverviewSection: React.FC<ServicesOverviewSectionProps> = ({
  onOpenService,
  onViewAllServices,
}) => {
  return (
    <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Advisory Capabilities"
            title="Six focused practices designed for measurable corporate performance."
            description="Select any practice area below to inspect engagement structure, executive scope, and expected operational deliverables."
          />
          <Button variant="secondary" size="md" onClick={onViewAllServices}>
            View All Services
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
  );
};
