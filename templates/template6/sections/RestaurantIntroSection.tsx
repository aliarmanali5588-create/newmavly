import React from 'react';
import { SAFFRON_POSTER_IMG } from '../data/restaurantData';
import { SectionHeading } from '../components/SectionHeading';

export interface RestaurantIntroSectionProps {
  onReadStory: () => void;
}

export const RestaurantIntroSection: React.FC<RestaurantIntroSectionProps> = ({
  onReadStory,
}) => {
  return (
    <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={SAFFRON_POSTER_IMG}
                  alt="Sunlit oak table set with ceramic dinner plate, carafe, and linen napkin"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="01 · The House"
              title="An intimate table anchored in patience and fire."
              description="Saffron Table was conceived around a simple wish: returning fine dining from stiff theater back to generous warmth, local woodsmoke, and ingredients gathered at peak ripeness."
            />
            <p className="mt-5 text-sm leading-relaxed text-[#55564C]">
              Every course is plated on hand-thrown clay stoneware and accompanied by thoughtful wine or botanical infusions steeped in house.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onReadStory}
                className="t6-nav-link text-[11.5px] uppercase tracking-[0.18em] text-[#343B2B]"
              >
                Explore Our Story →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
