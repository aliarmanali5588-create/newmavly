import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { IndustrySector, ServiceSlug } from '../data/corporateData';

export interface IndustrySectionCardProps {
  industry: IndustrySector;
  onExploreService: (slug: ServiceSlug) => void;
  onConsult: (industryName: string) => void;
}

export const IndustrySectionCard: React.FC<IndustrySectionCardProps> = ({
  industry,
  onExploreService,
  onConsult,
}) => {
  return (
    <article className="border-t border-[#172B3A]/16 bg-[#FFFFFF] p-7 sm:p-8">
      <div className="flex flex-col justify-between gap-2 border-b border-[#172B3A]/10 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-baseline gap-3">
          <span className="t8-tabular text-xs font-semibold tracking-[0.14em] text-[#5276D8]">
            {industry.number}
          </span>
          <h3 className="t8-display text-2xl font-semibold text-[#172B3A]">
            {industry.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onExploreService(industry.relatedService)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#5276D8] hover:text-[#172B3A]"
        >
          <span>Related Advisory Practice</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#54606A]">
        {industry.overview}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#172B3A]/10 pt-5 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#747F89]">
            Key Business Challenges
          </p>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#172B3A]">
            {industry.challenges.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#747F89]" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#747F89]">
            Advisory Capabilities
          </p>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#172B3A]">
            {industry.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#5276D8]" aria-hidden="true" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 border-t border-[#172B3A]/10 pt-4">
        <button
          type="button"
          onClick={() => onConsult(industry.name)}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] transition-colors hover:text-[#5276D8]"
        >
          <span>Discuss {industry.name} Mandate</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
};
