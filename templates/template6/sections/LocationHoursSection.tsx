import React from 'react';
import { SAFFRON_INFO } from '../data/restaurantData';

export interface LocationHoursSectionProps {
  onOpenContact: () => void;
}

export const LocationHoursSection: React.FC<LocationHoursSectionProps> = ({
  onOpenContact,
}) => {
  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border border-[#343B2B]/14 bg-[#FFFCF5] p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
              08 · Location & Hours · {SAFFRON_INFO.disclaimer}
            </p>
            <h2 className="t6-serif mt-3 text-3xl text-[#343B2B]">
              {SAFFRON_INFO.street}
            </h2>
            <p className="mt-1 text-base text-[#55564C]">{SAFFRON_INFO.city}</p>
            <p className="mt-4 text-sm text-[#55564C]">{SAFFRON_INFO.phone}</p>
            <p className="text-sm text-[#77766B]">{SAFFRON_INFO.email}</p>

            <button
              type="button"
              onClick={onOpenContact}
              className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#343B2B] underline decoration-[#B96F50] underline-offset-4 hover:text-[#B96F50]"
            >
              Directions & Concierge Inquiry →
            </button>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#77766B]">
              Service Schedule
            </p>
            <dl className="mt-4 divide-y divide-[#343B2B]/12 border-y border-[#343B2B]/12">
              {SAFFRON_INFO.hours.map((row) => (
                <div
                  key={row.day}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                >
                  <dt className="text-sm font-medium text-[#343B2B]">
                    {row.day}
                  </dt>
                  <dd className="t6-tabular text-sm text-[#55564C]">
                    {row.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
