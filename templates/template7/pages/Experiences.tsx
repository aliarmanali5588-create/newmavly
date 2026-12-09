import React from 'react';
import { AETHER_EXPERIENCES } from '../data/resortData';
import { ExperienceCard } from '../components/ExperienceCard';
import { BookingCTASection } from '../sections/BookingCTASection';

export interface ExperiencesProps {
  onInquireExperience: (title: string) => void;
  onBookStay: () => void;
  onContact: () => void;
}

export const Experiences: React.FC<ExperiencesProps> = ({
  onInquireExperience,
  onBookStay,
  onContact,
}) => {
  return (
    <div className="bg-[#E9E1D3]">
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#697A64]">
            Seasonal Programs & Rituals
          </p>
          <h1
            className="t7-serif mt-3 text-4xl font-normal text-[#303C32] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Unscheduled quiet, guided gently by the mountain rhythm.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
            From dawn ridge walks and thermal cedar baths to twilight sky observation and private terrace harvests, every experience is arranged exclusively for resident guests.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {AETHER_EXPERIENCES.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              onInquire={onInquireExperience}
            />
          ))}
        </div>
      </section>

      <BookingCTASection
        onBookStay={onBookStay}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default Experiences;
