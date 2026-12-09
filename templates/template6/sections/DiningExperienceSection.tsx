import React from 'react';
import { SAFFRON_EXPERIENCES } from '../data/restaurantData';
import { SectionHeading } from '../components/SectionHeading';
import { ExperienceCard } from '../components/ExperienceCard';

export interface DiningExperienceSectionProps {
  onOpenExperience: () => void;
  onReserve: () => void;
}

export const DiningExperienceSection: React.FC<
  DiningExperienceSectionProps
> = ({ onOpenExperience, onReserve }) => {
  return (
    <section className="border-b border-[#343B2B]/14 bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="05 · Dining Rooms & Salons"
            title="Three rooms tuned to unhurried evenings."
            description="Choose the sunlit main banquette wing, an intimate four-seat chef pass counter, or the enclosed Olive Salon for private dinners."
          />
          <button
            type="button"
            onClick={onOpenExperience}
            className="t6-nav-link text-xs uppercase tracking-[0.16em] text-[#343B2B]"
          >
            All Dining Experiences →
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SAFFRON_EXPERIENCES.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              onInquire={onReserve}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
