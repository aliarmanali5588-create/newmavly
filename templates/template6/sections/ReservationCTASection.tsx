import React from 'react';
import { Button } from '../components/Button';

export interface ReservationCTASectionProps {
  onReserveTable: () => void;
  onContactConcierge: () => void;
}

export const ReservationCTASection: React.FC<ReservationCTASectionProps> = ({
  onReserveTable,
  onContactConcierge,
}) => {
  return (
    <section className="border-b border-white/10 bg-[#343B2B] py-16 text-[#FFFCF5] sm:py-24">
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#A5A88E]">
          07 · Reservations
        </p>
        <h2
          className="t6-serif mt-3 text-4xl font-normal text-[#FFFCF5] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Your evening table awaits in the Olive Wing.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#F5F1E8]/80 sm:text-base">
          Reservations open thirty days in advance for Wednesday through Sunday dinner service, private wine tastings, and the Chef&apos;s Counter.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button variant="light" size="lg" onClick={onReserveTable}>
            Reserve a Table
          </Button>
          <Button variant="accent" size="lg" onClick={onContactConcierge}>
            Private Dining Inquiry
          </Button>
        </div>
      </div>
    </section>
  );
};
