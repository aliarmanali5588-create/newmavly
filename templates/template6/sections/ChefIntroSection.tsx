import React from 'react';
import { SAFFRON_CHEF_PROFILE } from '../data/restaurantData';
import { Button } from '../components/Button';

export interface ChefIntroSectionProps {
  onOpenChefPage: () => void;
}

export const ChefIntroSection: React.FC<ChefIntroSectionProps> = ({
  onOpenChefPage,
}) => {
  return (
    <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={SAFFRON_CHEF_PROFILE.image}
                  alt={SAFFRON_CHEF_PROFILE.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
              04 · Kitchen Direction · {SAFFRON_CHEF_PROFILE.demoBadge}
            </p>
            <h2 className="t6-serif mt-3 text-3xl font-normal text-[#343B2B] sm:text-4xl lg:text-5xl">
              {SAFFRON_CHEF_PROFILE.name}
            </h2>
            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-[#77766B]">
              {SAFFRON_CHEF_PROFILE.role}
            </p>

            <blockquote className="t6-serif mt-6 border-y border-[#343B2B]/14 py-5 text-2xl leading-[1.35] italic text-[#343B2B]">
              “{SAFFRON_CHEF_PROFILE.quote}”
            </blockquote>

            <p className="mt-6 text-sm leading-relaxed text-[#55564C] sm:text-base">
              {SAFFRON_CHEF_PROFILE.summary}
            </p>

            <div className="mt-8">
              <Button variant="secondary" size="md" onClick={onOpenChefPage}>
                Meet Our Chef & Kitchen
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
