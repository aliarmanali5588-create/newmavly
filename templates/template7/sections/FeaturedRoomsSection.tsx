import React from 'react';
import { AETHER_ROOMS, type RoomSlug } from '../data/resortData';
import { SectionHeading } from '../components/SectionHeading';
import { RoomCard } from '../components/RoomCard';
import { Button } from '../components/Button';

export interface FeaturedRoomsSectionProps {
  onOpenRooms: () => void;
  onOpenRoom: (slug: RoomSlug) => void;
  onInquireRoom: (slug: RoomSlug) => void;
}

export const FeaturedRoomsSection: React.FC<FeaturedRoomsSectionProps> = ({
  onOpenRooms,
  onOpenRoom,
  onInquireRoom,
}) => {
  return (
    <section className="border-b border-[#303C32]/14 bg-[#E9E1D3]/45 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Private Suites & Residences"
            title="Four architectural sanctuaries shaped by timber, stone, and stillness."
          />
          <Button variant="secondary" size="md" onClick={onOpenRooms}>
            Explore All Rooms
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {AETHER_ROOMS.map((room) => (
            <RoomCard
              key={room.slug}
              room={room}
              onOpenRoom={onOpenRoom}
              onInquireRoom={onInquireRoom}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
