import React, { useState } from 'react';
import type { HotelExperience } from '../data/resortData';
import { Button } from './Button';

export interface ExperienceCardProps {
  experience: HotelExperience;
  onInquire: (experienceTitle: string) => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  onInquire,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="group flex flex-col border border-[#303C32]/14 bg-[#F8F6F0] transition-colors duration-200 hover:border-[#303C32]/30">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#303C32]/12 bg-[#D5D5CB]">
        {!imgErr ? (
          <img
            src={experience.image}
            alt={experience.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.18em] text-[#697A64]">
            {experience.title}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            <span>
              <span className="t7-tabular text-[#697A64]">{experience.number}</span> ·{' '}
              {experience.category}
            </span>
          </div>

          <h3 className="t7-serif mt-2.5 text-2xl text-[#303C32]">
            {experience.title}
          </h3>

          <p className="mt-1 text-xs text-[#697A64]">
            {experience.duration} · {experience.seasonality}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#4C5048]">
            {experience.details}
          </p>
        </div>

        <div className="mt-6 border-t border-[#303C32]/12 pt-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onInquire(experience.title)}
          >
            Inquire With Concierge
          </Button>
        </div>
      </div>
    </article>
  );
};
