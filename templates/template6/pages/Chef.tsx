import React from 'react';
import { SAFFRON_CHEF_PROFILE } from '../data/restaurantData';
import prepImg from '../../../src/assets/images/saffron_culinary_prep_1796800980713.jpg';
import { ReservationCTASection } from '../sections/ReservationCTASection';

export interface ChefProps {
  onReserveTable: () => void;
  onContact: () => void;
}

export const Chef: React.FC<ChefProps> = ({ onReserveTable, onContact }) => {
  return (
    <div className="bg-[#F5F1E8]">
      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={SAFFRON_CHEF_PROFILE.image}
                    alt={SAFFRON_CHEF_PROFILE.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
                {SAFFRON_CHEF_PROFILE.demoBadge}
              </p>
              <h1 className="t6-serif mt-3 text-4xl font-normal text-[#343B2B] sm:text-5xl">
                {SAFFRON_CHEF_PROFILE.name}
              </h1>
              <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-[#77766B]">
                {SAFFRON_CHEF_PROFILE.role}
              </p>

              <blockquote className="t6-serif mt-6 border-y border-[#343B2B]/14 py-5 text-2xl italic text-[#343B2B]">
                “{SAFFRON_CHEF_PROFILE.quote}”
              </blockquote>

              <p className="mt-6 text-sm leading-relaxed text-[#55564C] sm:text-base">
                {SAFFRON_CHEF_PROFILE.summary}
              </p>

              <div className="mt-8 border-t border-[#343B2B]/12 pt-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#77766B]">
                  Signature Seasonal Creations
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#343B2B]">
                  {SAFFRON_CHEF_PROFILE.creations.map((c, idx) => (
                    <li key={c} className="flex gap-3">
                      <span className="t6-tabular text-xs font-medium text-[#B96F50]">
                        0{idx + 1}
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77766B]">
              Culinary Discipline
            </p>
            <h2 className="t6-serif mt-3 text-3xl text-[#343B2B]">
              Broth, olive oil, and precise embers.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#55564C]">
              In keeping with this template&apos;s illustrative showcase, dishes are built without artificial foams or theatrical flourishes — focusing instead on slow infusion temperature control and tableside pouring warmth.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={prepImg}
                  alt="Chef pouring aromatic saffron broth at kitchen pass"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReservationCTASection
        onReserveTable={onReserveTable}
        onContactConcierge={onContact}
      />
    </div>
  );
};
