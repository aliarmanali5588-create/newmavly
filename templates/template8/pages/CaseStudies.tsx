import React from 'react';
import {
  CASE_STUDY_CATEGORIES,
  MERIDIAN_CASE_STUDIES,
  type CaseStudyCategory,
  type CaseStudySlug,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface CaseStudiesProps {
  selectedCategory: CaseStudyCategory;
  onSelectCategory: (category: CaseStudyCategory) => void;
  onNavigateHome: () => void;
  onOpenStudy: (slug: CaseStudySlug) => void;
  onConsult: () => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({
  selectedCategory,
  onSelectCategory,
  onNavigateHome,
  onOpenStudy,
  onConsult,
}) => {
  const filteredStudies =
    selectedCategory === 'All'
      ? MERIDIAN_CASE_STUDIES
      : MERIDIAN_CASE_STUDIES.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Case Studies' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Illustrative Demonstration Cases
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Selected engagements illustrating discipline across strategy and operations.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs leading-relaxed text-[#747F89]">
                Note: All company names, financial metrics, and case narratives presented below are fictional demonstration samples designed for this template.
              </p>
            </div>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter case studies by practice category"
            className="mt-10 flex flex-wrap gap-2 border-t border-[#172B3A]/12 pt-6"
          >
            {CASE_STUDY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[40px] border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'border-[#172B3A] bg-[#172B3A] text-[#FFFFFF]'
                      : 'border-[#172B3A]/18 bg-[#FFFFFF] text-[#54606A] hover:border-[#172B3A] hover:text-[#172B3A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          {filteredStudies.length === 0 ? (
            <div className="border border-[#172B3A]/12 bg-[#F7F7F3] p-10 text-center">
              <p className="text-sm text-[#54606A]">
                No sample case studies match the selected category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {filteredStudies.map((study) => (
                <CaseStudyCard
                  key={study.slug}
                  study={study}
                  onOpenStudy={onOpenStudy}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ConsultationCTASection onConsult={onConsult} />
    </div>
  );
};
