import React, { useState } from 'react';
import type { HotelRoom, RoomSlug } from '../data/resortData';
import { Button } from './Button';

export interface RoomCardProps {
  room: HotelRoom;
  onOpenRoom: (slug: RoomSlug) => void;
  onInquireRoom: (slug: RoomSlug) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  onOpenRoom,
  onInquireRoom,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="group flex flex-col border border-[#303C32]/14 bg-[#F8F6F0] transition-colors duration-200 hover:border-[#303C32]/32">
      <button
        type="button"
        onClick={() => onOpenRoom(room.slug)}
        className="block aspect-[4/3] w-full overflow-hidden border-b border-[#303C32]/12 bg-[#D5D5CB] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#697A64]"
      >
        {!imgErr ? (
          <img
            src={room.heroImage}
            alt={room.heroAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-[#D5D5CB] p-6 text-center">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
              Aether Stay Suite
            </span>
            <span className="t7-serif mt-2 text-2xl text-[#303C32]">
              {room.name}
            </span>
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            <span>{room.capacity}</span>
            <span className="t7-tabular font-medium text-[#303C32]">
              From ${room.nightlyRate} / night
            </span>
          </div>

          <h3 className="t7-serif mt-2.5 text-2xl text-[#303C32] sm:text-3xl">
            <button
              type="button"
              onClick={() => onOpenRoom(room.slug)}
              className="cursor-pointer text-left transition-colors hover:text-[#697A64] focus:outline-none focus-visible:underline"
            >
              {room.name}
            </button>
          </h3>

          <p className="mt-1.5 text-xs text-[#697A64]">{room.size}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#4C5048]">
            {room.shortDescription}
          </p>
        </div>

        <div className="mt-6 border-t border-[#303C32]/12 pt-5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#777970]">
            {room.bedConfig}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onOpenRoom(room.slug)}
            >
              View Suite
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onInquireRoom(room.slug)}
            >
              Inquire
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
