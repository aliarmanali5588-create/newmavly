import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { BusinessService, ServiceSlug } from '../data/corporateData';

export interface ServiceCardProps {
  service: BusinessService;
  onOpenService: (slug: ServiceSlug) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onOpenService,
}) => {
  return (
    <article className="flex flex-col justify-between border border-[#172B3A]/12 bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#5276D8]/60">
      <div>
        <div className="flex items-center justify-between border-b border-[#172B3A]/10 pb-4 text-xs">
          <span className="t8-tabular font-semibold tracking-[0.14em] text-[#5276D8]">
            {service.number}
          </span>
          <span className="text-[#747F89]">{service.engagementModel}</span>
        </div>

        <h3 className="t8-display mt-5 text-2xl font-semibold text-[#172B3A]">
          <button
            type="button"
            onClick={() => onOpenService(service.slug)}
            className="cursor-pointer text-left transition-colors hover:text-[#5276D8] focus:outline-none focus-visible:underline"
          >
            {service.name}
          </button>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#54606A]">
          {service.tagline}
        </p>

        <ul className="mt-5 space-y-2 border-t border-[#172B3A]/10 pt-4 text-xs text-[#172B3A]">
          {service.coverage.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1 h-1 w-1 shrink-0 bg-[#5276D8]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-2">
        <button
          type="button"
          onClick={() => onOpenService(service.slug)}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] transition-colors hover:text-[#5276D8]"
        >
          <span>Explore Practice</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
};
