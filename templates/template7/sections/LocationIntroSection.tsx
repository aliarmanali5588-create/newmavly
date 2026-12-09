import React from 'react';
import { AETHER_CONTOURS_SVG, AETHER_LOCATION_INFO } from '../data/resortData';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';

export interface LocationIntroSectionProps {
  onOpenLocation: () => void;
}

export const LocationIntroSection: React.FC<LocationIntroSectionProps> = ({
  onOpenLocation,
}) => {
  return (
    <section className="border-b border-[#303C32]/14 bg-[#E9E1D3]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="border border-[#303C32]/16 bg-[#F8F6F0] p-2">
              <img
                src={AETHER_CONTOURS_SVG}
                alt="Illustrative ridge contour map marking Aether Stay Sanctuary grounds"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="block w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Location & Arrival"
              title="Tucked above the valley mist, twenty minutes from rail arrival."
              description="Our fictional sanctuary sits along quiet timber contour paths overlooking granite basins and alpine meadows—reached by private silent electric transfer from Alderbrook Rail Terminal."
            />

            <div className="mt-6 space-y-2 border-t border-[#303C32]/14 pt-5 text-sm text-[#4C5048]">
              <p className="font-medium text-[#303C32]">
                {AETHER_LOCATION_INFO.addressLine1}
              </p>
              <p>{AETHER_LOCATION_INFO.addressLine2}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-[#777970]">
                {AETHER_LOCATION_INFO.disclaimer}
              </p>
            </div>

            <div className="mt-7">
              <Button variant="secondary" size="md" onClick={onOpenLocation}>
                Arrival & Surroundings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
