import React from 'react';
import { SAFFRON_INFO } from '../data/restaurantData';
import { ReservationForm } from '../components/ReservationForm';
import { Button } from '../components/Button';

export interface ReservationsProps {
  onOpenMenu: () => void;
  onContact: () => void;
}

export const Reservations: React.FC<ReservationsProps> = ({
  onOpenMenu,
  onContact,
}) => {
  return (
    <div className="bg-[#F5F1E8]">
      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
            Evening Service Bookings
          </p>
          <h1 className="t6-serif mt-3 text-4xl font-normal text-[#343B2B] sm:text-5xl">
            Reserve Your Table
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#55564C] sm:text-base">
            Dinner reservations open thirty days in advance for the Main Dining Room, Chef&apos;s Pass Counter, and Private Olive Salon.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ReservationForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-[#343B2B]/16 bg-[#FFFCF5] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
                Dinner Hours
              </p>
              <h2 className="t6-serif mt-2 text-2xl text-[#343B2B]">
                Service Schedule
              </h2>
              <div className="mt-5 divide-y divide-[#343B2B]/10 border-t border-[#343B2B]/10">
                {SAFFRON_INFO.hours.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex flex-col justify-between gap-1 py-3 text-sm sm:flex-row sm:items-center"
                  >
                    <span className="text-[#343B2B]">{entry.day}</span>
                    <span className="t6-tabular text-xs text-[#77766B]">
                      {entry.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#77766B]">
                {SAFFRON_INFO.disclaimer}
              </p>
            </div>

            <div className="border border-[#343B2B]/16 bg-[#FFFCF5] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
                Seating Guidelines
              </p>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#55564C]">
                <li className="border-b border-[#343B2B]/10 pb-3">
                  <strong className="font-medium text-[#343B2B]">
                    Allergies & Dietary Notes:
                  </strong>{' '}
                  Most seasonal courses accommodate vegetarian and gluten-free preferences with 24 hours notice.
                </li>
                <li className="border-b border-[#343B2B]/10 pb-3">
                  <strong className="font-medium text-[#343B2B]">
                    Parties of 7–14 Guests:
                  </strong>{' '}
                  Hosted exclusively inside the Private Olive Salon around our shared family-style tasting progression.
                </li>
                <li>
                  <strong className="font-medium text-[#343B2B]">
                    Grace Period:
                  </strong>{' '}
                  Tables are held for 15 minutes past reservation time. Call the host desk directly if delayed.
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="secondary" size="sm" onClick={onOpenMenu}>
                  Preview Dinner Menu
                </Button>
                <Button variant="accent" size="sm" onClick={onContact}>
                  Contact Host Desk
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Reservations;
