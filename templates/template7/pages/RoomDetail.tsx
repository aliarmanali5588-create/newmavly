import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  AETHER_ROOMS,
  type HotelRoom,
  type RoomSlug,
} from '../data/resortData';
import { AmenityList } from '../components/AmenityList';
import { RoomCard } from '../components/RoomCard';
import { Button } from '../components/Button';
import { BookingCTASection } from '../sections/BookingCTASection';

export interface RoomDetailProps {
  roomSlug: RoomSlug;
  onBackToRooms: () => void;
  onOpenRoom: (slug: RoomSlug) => void;
  onInquireRoom: (slug: RoomSlug) => void;
  onContact: () => void;
}

export const RoomDetail: React.FC<RoomDetailProps> = ({
  roomSlug,
  onBackToRooms,
  onOpenRoom,
  onInquireRoom,
  onContact,
}) => {
  const room: HotelRoom =
    AETHER_ROOMS.find((r) => r.slug === roomSlug) ?? AETHER_ROOMS[0];
  const relatedRooms = AETHER_ROOMS.filter((r) => r.slug !== room.slug).slice(0, 2);

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [room.slug]);

  const activePhoto = room.gallery[activePhotoIndex] ?? {
    src: room.heroImage,
    alt: room.heroAlt,
    caption: room.tagline,
  };

  return (
    <div className="bg-[#E9E1D3]">
      {/* Breadcrumb & Title Header */}
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <button
            type="button"
            onClick={onBackToRooms}
            className="inline-flex cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#697A64] transition-colors hover:text-[#303C32]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Rooms</span>
          </button>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#777970]">
                {room.viewType} · {room.capacity}
              </p>
              <h1 className="t7-serif mt-2 text-4xl font-normal text-[#303C32] sm:text-5xl lg:text-6xl">
                {room.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
                {room.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-[#303C32]/12 pt-4 lg:border-t-0 lg:pt-0">
              <div>
                <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#777970]">
                  Illustrative Nightly Rate
                </span>
                <p className="t7-tabular text-2xl font-medium text-[#303C32]">
                  From ${room.nightlyRate}{' '}
                  <span className="text-xs font-normal text-[#777970]">/ night</span>
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={() => onInquireRoom(room.slug)}
              >
                Inquire For Dates
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Large Room Imagery + Interactive Gallery Switcher */}
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <figure className="border border-[#303C32]/14 bg-[#D5D5CB]">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="flex flex-col justify-between gap-2 border-t border-[#303C32]/12 bg-[#F8F6F0] px-5 py-3 text-xs text-[#545850] sm:flex-row sm:items-center">
              <span>{activePhoto.caption}</span>
              <span className="t7-tabular text-[#777970]">
                {activePhotoIndex + 1} / {room.gallery.length}
              </span>
            </figcaption>
          </figure>

          <div className="mt-4 grid grid-cols-2 gap-2.5 min-[380px]:grid-cols-3 sm:max-w-lg sm:gap-3">
            {room.gallery.map((photo, idx) => {
              const selected = idx === activePhotoIndex;
              return (
                <button
                  key={photo.caption}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={`Preview suite photograph ${idx + 1}: ${photo.caption}`}
                  className={`aspect-[4/3] overflow-hidden border cursor-pointer transition-opacity ${
                    selected
                      ? 'border-[#303C32] opacity-100 ring-1 ring-[#303C32]'
                      : 'border-[#303C32]/20 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Overview, Amenities & Specifications */}
      <section className="border-b border-[#303C32]/14 bg-[#E9E1D3]/60 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                Architectural Overview
              </p>
              <h2 className="t7-serif mt-2.5 text-3xl text-[#303C32]">
                Designed around stillness and natural light.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4C5048] sm:text-base">
                {room.overview}
              </p>

              <div className="mt-10">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                  In-Suite Amenities
                </p>
                <div className="mt-3">
                  <AmenityList items={room.amenities} />
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-[#303C32]/16 bg-[#F8F6F0] p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                  Suite Specifications
                </p>
                <dl className="mt-4 divide-y divide-[#303C32]/12 border-t border-[#303C32]/12">
                  {room.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col justify-between gap-1 py-3.5 text-sm sm:flex-row sm:items-center"
                    >
                      <dt className="text-[#777970]">{spec.label}</dt>
                      <dd className="t7-tabular font-medium text-[#303C32]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 border-t border-[#303C32]/14 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.14em] text-[#777970]">
                      Sample Starting Rate
                    </span>
                    <span className="t7-tabular text-xl font-medium text-[#303C32]">
                      ${room.nightlyRate} / night
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#777970]">
                    Includes daily orchard breakfast service and scheduled thermal bath courtyard access (demonstration pricing).
                  </p>
                  <Button
                    variant="accent"
                    size="lg"
                    className="mt-5 w-full"
                    onClick={() => onInquireRoom(room.slug)}
                  >
                    Request Stay Inquiry
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Accommodation */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-[#303C32]/14 pb-4">
          <h2 className="t7-serif text-3xl text-[#303C32]">
            Explore Other Sanctuaries
          </h2>
          <button
            type="button"
            onClick={onBackToRooms}
            className="cursor-pointer text-xs uppercase tracking-[0.16em] text-[#697A64] hover:text-[#303C32]"
          >
            View All Rooms
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {relatedRooms.map((item) => (
            <RoomCard
              key={item.slug}
              room={item}
              onOpenRoom={onOpenRoom}
              onInquireRoom={onInquireRoom}
            />
          ))}
        </div>
      </section>

      <BookingCTASection
        onBookStay={() => onInquireRoom(room.slug)}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default RoomDetail;
