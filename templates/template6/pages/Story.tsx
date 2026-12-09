import React from 'react';
import {
  SAFFRON_INTERIOR_IMG,
  SAFFRON_POSTER_IMG,
  SAFFRON_STORY_CHAPTERS,
} from '../data/restaurantData';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SecondaryScene } from '../scenes/SecondaryScene';
import { ReservationCTASection } from '../sections/ReservationCTASection';

export interface StoryProps {
  compact?: boolean;
  onReserve: () => void;
  onContact: () => void;
}

export const Story: React.FC<StoryProps> = ({
  compact = false,
  onReserve,
  onContact,
}) => {
  return (
    <div className="bg-[#F5F1E8]">
      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
            Our Story
          </p>
          <h1
            className="t6-serif mt-3 text-4xl font-normal text-[#343B2B] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Seasonal warmth built around stoneware, herb gardens, and hearth fire.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55564C]">
            Saffron Table imagines a dining room that feels closer to a long sunlit supper at a coastal olive farm than a formal tasting hall.
          </p>
        </div>
      </section>

      <section className="border-b border-[#343B2B]/14 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={SAFFRON_INTERIOR_IMG}
                    alt="Main dining room bathed in late-afternoon shadows beside olive trees"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#77766B]">
                Ingredient Sourcing & Craft
              </p>
              <h2 className="t6-serif mt-3 text-3xl text-[#343B2B]">
                Harvested weekly, compounded daily.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#55564C]">
                Our fictional kitchen calendar pivots gently across coastal hook-and-line fish, orchard figs, rosemary blossoms, and cold-pressed late-harvest olive oils rather than imported luxury novelties.
              </p>

              <div className="mt-8 overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
                <SceneCanvas
                  fallbackTitle="Artisan Stoneware Vessels 3D"
                  fallbackTone="light"
                  camera={{ position: [0, 0.7, 3.6], fov: 36 }}
                  compact={compact}
                  className="h-[240px] w-full"
                >
                  <SecondaryScene compact={compact} />
                </SceneCanvas>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-8 lg:col-span-6">
              {SAFFRON_STORY_CHAPTERS.map((ch) => (
                <div
                  key={ch.year}
                  className="border-t border-[#343B2B]/15 pt-5"
                >
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
                    {ch.year}
                  </span>
                  <h3 className="t6-serif mt-2 text-2xl text-[#343B2B]">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55564C]">
                    {ch.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={SAFFRON_POSTER_IMG}
                    alt="Table arrangement featuring matte ceramic dinnerware and stoneware pitcher"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReservationCTASection
        onReserveTable={onReserve}
        onContactConcierge={onContact}
      />
    </div>
  );
};
