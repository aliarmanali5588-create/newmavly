import React from 'react';
import {
  AETHER_CONTOURS_SVG,
  AETHER_HERO_IMG,
  AETHER_LOCATION_INFO,
} from '../data/resortData';
import { Button } from '../components/Button';
import { BookingCTASection } from '../sections/BookingCTASection';

export interface LocationProps {
  onBookStay: () => void;
  onContact: () => void;
}

export const Location: React.FC<LocationProps> = ({
  onBookStay,
  onContact,
}) => {
  return (
    <div className="bg-[#E9E1D3]">
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#697A64]">
            {AETHER_LOCATION_INFO.disclaimer}
          </p>
          <h1
            className="t7-serif mt-3 text-4xl font-normal text-[#303C32] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Elevated pine sanctuary above Alderbrook Valley.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
            This illustrative alpine-inspired setting portrays how Aether Stay balances woodland seclusion with effortless rail arrival and scenic ridge pathways.
          </p>
        </div>
      </section>

      {/* Topographic Contours + Landscape Composition */}
      <section className="border-b border-[#303C32]/14 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="border border-[#303C32]/16 bg-[#F8F6F0] p-3 lg:col-span-7">
              <img
                src={AETHER_CONTOURS_SVG}
                alt="Topographic contour illustration showing Aether Stay sanctuary elevation"
                referrerPolicy="no-referrer"
                className="block w-full"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#303C32]/12 px-3 pt-3 text-xs text-[#777970]">
                <span>{AETHER_LOCATION_INFO.regionLabel}</span>
                <span className="t7-tabular">{AETHER_LOCATION_INFO.coordinates}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-[#303C32]/16 bg-[#F8F6F0] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                  Sample Coordinates & Address
                </p>
                <h2 className="t7-serif mt-2 text-2xl text-[#303C32]">
                  {AETHER_LOCATION_INFO.propertyName}
                </h2>
                <p className="mt-3 text-sm text-[#4C5048]">
                  {AETHER_LOCATION_INFO.addressLine1}
                </p>
                <p className="text-sm text-[#4C5048]">
                  {AETHER_LOCATION_INFO.addressLine2}
                </p>

                <div className="mt-6 border-t border-[#303C32]/14 pt-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#697A64]">
                    Travel & Arrival Directions (Sample)
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4C5048]">
                    <li>
                      <strong className="font-medium text-[#303C32]">By Rail:</strong>{' '}
                      Arrive at Alderbrook Regional Terminal; our silent electric shuttle transfers guests along the scenic ridge road in 22 minutes.
                    </li>
                    <li>
                      <strong className="font-medium text-[#303C32]">By Car:</strong>{' '}
                      Follow Valley Route 9 north to Timber Pass marker 14, then ascend Larch Contour Way to covered courtyard arrival.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#303C32]/12 pt-5">
                <Button variant="primary" size="sm" onClick={onBookStay}>
                  Plan Arrival Dates
                </Button>
                <Button variant="secondary" size="sm" onClick={onContact}>
                  Arrange Transfer
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Surroundings & Scenery */}
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                Surrounding Landscape
              </p>
              <h2 className="t7-serif mt-2.5 text-3xl text-[#303C32]">
                Trails, glacier lakes, and mountain craft within reach.
              </h2>

              <div className="mt-6 divide-y divide-[#303C32]/12 border-t border-[#303C32]/12">
                {AETHER_LOCATION_INFO.attractions.map((place) => (
                  <div key={place.name} className="py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="t7-serif text-xl text-[#303C32]">
                        {place.name}
                      </h3>
                      <span className="t7-tabular text-xs uppercase tracking-[0.14em] text-[#697A64]">
                        {place.distance}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#4C5048]">{place.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="border border-[#303C32]/14 bg-[#E9E1D3]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={AETHER_HERO_IMG}
                    alt="Misty evergreen ridge framing the boutique hotel pavilion at dawn"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="border-t border-[#303C32]/12 bg-[#F8F6F0] px-5 py-3 text-xs text-[#777970]">
                  Unpaved forest paths begin at the northern pavilion timber boardwalk.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <BookingCTASection
        onBookStay={onBookStay}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default Location;
