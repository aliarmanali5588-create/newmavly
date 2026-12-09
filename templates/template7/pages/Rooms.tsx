import React from 'react';
import { AETHER_ROOMS, type RoomSlug } from '../data/resortData';
import { RoomCard } from '../components/RoomCard';
import { Button } from '../components/Button';
import { BookingCTASection } from '../sections/BookingCTASection';

export interface RoomsProps {
  onOpenRoom: (slug: RoomSlug) => void;
  onInquireRoom: (slug: RoomSlug) => void;
  onBookStay: () => void;
  onContact: () => void;
}

export const Rooms: React.FC<RoomsProps> = ({
  onOpenRoom,
  onInquireRoom,
  onBookStay,
  onContact,
}) => {
  const featured = AETHER_ROOMS[2]; // Horizon Villa spotlight

  return (
    <div className="bg-[#E9E1D3]">
      {/* Page Introduction */}
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#697A64]">
            Suites & Residences
          </p>
          <h1
            className="t7-serif mt-3 text-4xl font-normal text-[#303C32] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Architectural spaces shaped for deep rest.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
            Fourteen private accommodations distributed gently across pine contours and walled limestone terraces. Demonstration nightly rates are illustrative for template showcase purposes.
          </p>
        </div>
      </section>

      {/* Featured Accommodation Spotlight */}
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0]/60 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 border border-[#303C32]/16 bg-[#F8F6F0] lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#D5D5CB]">
                <img
                  src={featured.heroImage}
                  alt={featured.heroAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                Featured Residence · {featured.capacity}
              </p>
              <h2 className="t7-serif mt-2.5 text-3xl text-[#303C32] sm:text-4xl">
                {featured.name}
              </h2>
              <p className="mt-2 text-xs text-[#777970]">
                {featured.size} · {featured.bedConfig}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4C5048]">
                {featured.overview}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#303C32]">
                {featured.amenities.slice(0, 3).map((item) => (
                  <span key={item}>· {item}</span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#303C32]/12 pt-5">
                <div>
                  <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#777970]">
                    Sample Nightly Rate
                  </span>
                  <p className="t7-tabular text-lg font-medium text-[#303C32]">
                    From ${featured.nightlyRate} / night
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onOpenRoom(featured.slug)}
                >
                  Inspect Residence
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Room & Suite Collection */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#303C32]/14 pb-4">
          <h2 className="t7-serif text-3xl text-[#303C32]">
            All Suites & Retreats
          </h2>
          <span className="t7-tabular text-xs uppercase tracking-[0.16em] text-[#777970]">
            {AETHER_ROOMS.length} Architectural Typologies
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {AETHER_ROOMS.map((room) => (
            <RoomCard
              key={room.slug}
              room={room}
              onOpenRoom={onOpenRoom}
              onInquireRoom={onInquireRoom}
            />
          ))}
        </div>
      </section>

      <BookingCTASection
        onBookStay={onBookStay}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default Rooms;
