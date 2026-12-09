import React from 'react';
import { Button } from '../components/Button';

export interface BookingCTASectionProps {
  onBookStay: () => void;
  onContactConcierge: () => void;
}

export const BookingCTASection: React.FC<BookingCTASectionProps> = ({
  onBookStay,
  onContactConcierge,
}) => {
  return (
    <section className="bg-[#303C32] py-16 text-[#F8F6F0] sm:py-24">
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#D5D5CB]">
          Plan Your Escape
        </p>
        <h2
          className="t7-serif mt-4 text-3xl font-normal !text-[#F8F6F0] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Reserve your quiet days among pine, stone, and stillness.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#E9E1D3]/85 sm:text-base">
          Share your preferred dates and room typology with our concierge desk, or inquire regarding private seasonal retreats.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button variant="light" size="lg" onClick={onBookStay}>
            Book Your Stay
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={onContactConcierge}
            className="border-[#F8F6F0]/35 text-[#F8F6F0] hover:border-[#F8F6F0] hover:bg-[#F8F6F0]/10"
          >
            Contact Concierge
          </Button>
        </div>
      </div>
    </section>
  );
};
