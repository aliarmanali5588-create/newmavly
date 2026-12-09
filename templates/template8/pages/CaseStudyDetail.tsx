import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  MERIDIAN_CASE_STUDIES,
  type CaseStudySlug,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface CaseStudyDetailProps {
  studySlug: CaseStudySlug;
  onNavigateHome: () => void;
  onBackToStudies: () => void;
  onOpenStudy: (slug: CaseStudySlug) => void;
  onConsultIndustry: (industryName: string) => void;
}

export const CaseStudyDetail: React.FC<CaseStudyDetailProps> = ({
  studySlug,
  onNavigateHome,
  onBackToStudies,
  onOpenStudy,
  onConsultIndustry,
}) => {
  const study =
    MERIDIAN_CASE_STUDIES.find((item) => item.slug === studySlug) ??
    MERIDIAN_CASE_STUDIES[0];

  const relatedStudies = MERIDIAN_CASE_STUDIES.filter(
    (item) => item.slug !== study.slug
  ).slice(0, 2);

  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Case Studies', onClick: onBackToStudies },
              { label: study.clientName },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em]">
                <span className="font-semibold text-[#5276D8]">
                  {study.category}
                </span>
                <span aria-hidden="true" className="text-[#747F89]">
                  ·
                </span>
                <span className="text-[#747F89]">{study.industry}</span>
              </div>

              <h1
                className="t8-display mt-3 text-3xl font-semibold leading-[1.12] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {study.title}
              </h1>

              <p className="mt-3 text-sm font-medium text-[#747F89]">
                {study.clientName}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#54606A]">
                {study.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onConsultIndustry(study.industry)}
                >
                  Discuss Similar Mandate
                </Button>
                <Button variant="secondary" size="lg" onClick={onBackToStudies}>
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Case Studies</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#172B3A]/12 bg-[#FFFFFF] p-3">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E8EB]">
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-b border-[#172B3A]/12 bg-[#172B3A] text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {study.demoResults.map((res) => (
              <div
                key={res.label}
                className="border-l border-[#FFFFFF]/20 pl-5"
              >
                <span className="t8-tabular block text-3xl font-semibold text-[#FFFFFF]">
                  {res.metric}
                </span>
                <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-[#E8EEF9]/80">
                  {res.label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-[#FFFFFF]/12 pt-4 text-[11px] text-[#E5E8EB]/65">
            Illustrative Demonstration Metrics: Values shown above represent simulated template sample outcomes, not verified historical client financial records.
          </p>
        </div>
      </section>

      {/* Narrative Details */}
      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="border-t border-[#172B3A]/18 pt-6 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                01 · Business Context
              </p>
              <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                The Challenge
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#54606A]">
                {study.challenge}
              </p>
            </div>

            <div className="border-t border-[#172B3A]/18 pt-6 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                02 · Advisory Strategy
              </p>
              <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                Meridian Approach
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#54606A]">
                {study.approach}
              </p>
            </div>

            <div className="border-t border-[#172B3A]/18 pt-6 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                03 · Execution Scope
              </p>
              <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                Work Undertaken
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#172B3A]">
                {study.workUndertaken.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5276D8]" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#747F89]">
            More Demonstration Engagements
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedStudies.map((other) => (
              <div
                key={other.slug}
                className="flex flex-col justify-between border border-[#172B3A]/12 bg-[#FFFFFF] p-7"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#5276D8]">
                    <span className="font-semibold">{other.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#747F89]">{other.industry}</span>
                  </div>
                  <h3 className="t8-display mt-2 text-xl font-semibold text-[#172B3A]">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#54606A]">{other.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenStudy(other.slug)}
                  className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] hover:text-[#5276D8]"
                >
                  <span>Inspect Engagement</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTASection
        onConsult={() => onConsultIndustry(study.industry)}
      />
    </div>
  );
};
