import React from 'react';
import { AETHER_LOCATION_INFO, type RoomSlug } from '../data/resortData';
import { BookingForm } from '../components/BookingForm';
import { Button } from '../components/Button';

export interface BookingProps {
  initialRoomSlug?: RoomSlug;
  initialNote?: string;
  onOpenRooms: () => void;
  onContact: () => void;
}

export const Booking: React.FC<BookingProps> = ({
  initialRoomSlug = 'garden-suite',
  initialNote = '',
  onOpenRooms,
  onContact,
}) => {
  return (
    <div className="bg-[#E9E1D3]">
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#697A64]">
            Stay Request & Availability Inquiry
          </p>
          <h1
            className="t7-serif mt-3 text-4xl font-normal text-[#303C32] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Begin planning your stay at Aether Stay.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
            Submit preferred dates, guest count, and sanctuary selection below. Note: This is a client-side hospitality template demonstration—no live booking or payment is performed.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BookingForm
              initialRoomSlug={initialRoomSlug}
              initialNote={initialNote}
            />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-[#303C32]/16 bg-[#F8F6F0] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                Included With Every Stay
              </p>
              <h2 className="t7-serif mt-2 text-2xl text-[#303C32]">
                Quiet Sanctuary Privileges
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#4C5048]">
                <li className="border-b border-[#303C32]/10 pb-3">
                  Seasonal morning table breakfast featuring stone-oven breads & orchard fruits
                </li>
                <li className="border-b border-[#303C32]/10 pb-3">
                  Daily access to heated mineral water basins & cedar dry saunas
                </li>
                <li className="border-b border-[#303C32]/10 pb-3">
                  Dawn guided pine ridge walks & field sketching satchels
                </li>
                <li>
                  Silent electric shuttle pickup from Alderbrook Rail Terminal (Sample)
                </li>
              </ul>
            </div>

            <div className="border border-[#303C32]/16 bg-[#F8F6F0] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                Arrival & Reception Notes
              </p>
              <dl className="mt-4 divide-y divide-[#303C32]/12 border-t border-[#303C32]/12 text-sm">
                {AETHER_LOCATION_INFO.hours.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                  >
                    <dt className="text-[#303C32]">{row.label}</dt>
                    <dd className="t7-tabular text-xs text-[#777970]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="secondary" size="sm" onClick={onOpenRooms}>
                  Compare All Suites
                </Button>
                <Button variant="accent" size="sm" onClick={onContact}>
                  Message Concierge
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Booking;
