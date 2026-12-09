import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CaseStudyItem, CaseStudySlug } from '../data/corporateData';

export interface CaseStudyCardProps {
  study: CaseStudyItem;
  onOpenStudy: (slug: CaseStudySlug) => void;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
  study,
  onOpenStudy,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="group flex flex-col justify-between border border-[#172B3A]/12 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#5276D8]/60">
      <div>
        <button
          type="button"
          onClick={() => onOpenStudy(study.slug)}
          className="block aspect-[16/9] w-full overflow-hidden border-b border-[#172B3A]/10 bg-[#E5E8EB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5276D8]"
        >
          {!imgErr ? (
            <img
              src={study.image}
              alt={study.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgErr(true)}
              className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.16em] text-[#747F89]">
              {study.industry}
            </div>
          )}
        </button>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.15em] text-[#747F89]">
            <span className="font-semibold text-[#5276D8]">{study.category}</span>
            <span>{study.industry}</span>
          </div>

          <h3 className="t8-display mt-3 text-xl font-semibold leading-snug text-[#172B3A] sm:text-2xl">
            <button
              type="button"
              onClick={() => onOpenStudy(study.slug)}
              className="cursor-pointer text-left transition-colors hover:text-[#5276D8]"
            >
              {study.title}
            </button>
          </h3>

          <p className="mt-1.5 text-xs text-[#747F89]">{study.clientName}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#54606A]">
            {study.summary}
          </p>
        </div>
      </div>

      <div className="border-t border-[#172B3A]/10 bg-[#F7F7F3]/70 px-5 py-4 sm:px-7">
        <div className="grid grid-cols-1 gap-3 border-b border-[#172B3A]/10 pb-3.5 min-[380px]:grid-cols-3">
          {study.demoResults.map((res) => (
            <div key={res.label} className="min-w-0">
              <span className="t8-tabular block text-base font-semibold text-[#172B3A]">
                {res.metric}
              </span>
              <span className="block text-[10.5px] leading-tight text-[#747F89]">
                {res.label}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3.5">
          <button
            type="button"
            onClick={() => onOpenStudy(study.slug)}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] transition-colors hover:text-[#5276D8]"
          >
            <span>Read Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
