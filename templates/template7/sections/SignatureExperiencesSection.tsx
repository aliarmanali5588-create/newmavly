import React from 'react';
import { AETHER_EXPERIENCES } from '../data/resortData';
import { SectionHeading } from '../components/SectionHeading';
import { ExperienceCard } from '../components/ExperienceCard';
import { Button } from '../components/Button';

export interface SignatureExperiencesSectionProps {
  onOpenExperiences: () => void;
  onInquireExperience: (title: string) => void;
}

export const SignatureExperiencesSection: React.FC<
  SignatureExperiencesSectionProps
> = ({ onOpenExperiences, onInquireExperience }) => {
  const featured = AETHER_EXPERIENCES.slice(0, 3);

  return (
    <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Curated Rhythms"
            title="Dawn forest walks, mineral waters, and open-air harvest suppers."
          />
          <Button variant="secondary" size="md" onClick={onOpenExperiences}>
            All Experiences
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {featured.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              onInquire={onInquireExperience}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
