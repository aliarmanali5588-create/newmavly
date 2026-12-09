import React from 'react';
import {
  MERIDIAN_CASE_STUDIES,
  type CaseStudySlug,
} from '../data/corporateData';
import { Button } from '../components/Button';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { SectionHeading } from '../components/SectionHeading';

export interface FeaturedCaseStudiesSectionProps {
  onOpenStudy: (slug: CaseStudySlug) => void;
  onViewAllStudies: () => void;
}

export const FeaturedCaseStudiesSection: React.FC<
  FeaturedCaseStudiesSectionProps
> = ({ onOpenStudy, onViewAllStudies }) => {
  const featured = MERIDIAN_CASE_STUDIES.slice(0, 2);

  return (
    <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured Case Studies (Demo)"
            title="Illustrative client engagements and measurable operational outcomes."
            description="Sample demonstration engagements highlighting how disciplined strategy and operations execution translate into measurable results."
          />
          <Button variant="secondary" size="md" onClick={onViewAllStudies}>
            All Case Studies
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featured.map((study) => (
            <CaseStudyCard
              key={study.slug}
              study={study}
              onOpenStudy={onOpenStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
