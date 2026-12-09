import React from 'react';
import { AETHER_HERO_IMG } from '../data/resortData';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';

export interface StayIntroSectionProps {
  onReadStory: () => void;
}

export const StayIntroSection: React.FC<StayIntroSectionProps> = ({
  onReadStory,
}) => {
  return (
    <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Quiet Architecture"
              title="Built to recede gently into pine shadow and mountain light."
              description="Aether Stay replaces conventional resort spectacle with quiet residential proportions—raw limestone plinths, unbleached Belgian linen, wood-burning granite hearths, and footpaths that begin directly at your terrace threshold."
            />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#545850]">
              Each of our four architectural room typologies sits oriented to either dawn woodland ferns, vertical cedar groves, or unbroken evening valley ridgelines.
            </p>
            <div className="mt-8">
              <Button variant="secondary" size="md" onClick={onReadStory}>
                Read Our Philosophy
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="border border-[#303C32]/14 bg-[#E9E1D3]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={AETHER_HERO_IMG}
                  alt="Modernist limestone and cedar hotel pavilion reflected in dawn infinity pool"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#303C32]/12 bg-[#F8F6F0] px-5 py-3 text-xs text-[#777970]">
                North Pavilion facing the dawn reflection basin and pine boundary.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
