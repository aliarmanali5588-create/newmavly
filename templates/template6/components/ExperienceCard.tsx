import React from 'react';
import type { DiningExperienceItem } from '../data/restaurantData';
import { Button } from './Button';

export interface ExperienceCardProps {
  experience: DiningExperienceItem;
  onInquire: () => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  onInquire,
}) => {
  return (
    <article className="flex flex-col border border-[#343B2B]/14 bg-[#FFFCF5]">
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#343B2B]/10 bg-[#EAE4D8]">
        <img
          src={experience.image}
          alt={experience.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.18em] text-[#77766B]">
            <span className="t6-tabular text-[#B96F50]">{experience.number}</span>
            <span>{experience.capacity}</span>
          </div>
          <h3 className="t6-serif mt-2.5 text-2xl text-[#343B2B]">
            {experience.title}
          </h3>
          <p className="mt-1 text-xs italic text-[#77766B]">
            {experience.cadence}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#55564C]">
            {experience.description}
          </p>
        </div>

        <div className="mt-6 border-t border-[#343B2B]/10 pt-4">
          <Button variant="secondary" size="sm" onClick={onInquire}>
            Request Private Date
          </Button>
        </div>
      </div>
    </article>
  );
};
