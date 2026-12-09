import React from 'react';
import { Button } from '../components/Button';

export interface ContactCTAProps {
  onShopNow: () => void;
  onContactCare: () => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({
  onShopNow,
  onContactCare,
}) => {
  return (
    <section className="bg-[#F5F0E8] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
          10 · Begin Your Routine
        </p>
        <h2 className="t4-serif mt-3 text-3xl font-normal text-[#30251F] sm:text-5xl">
          Tailored counsel for calm skin rituals.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#554B43]">
          Whether beginning with the four-piece Discovery Set or calibrating serum and oil pairing across changing seasons, our concierge is available to guide your selection.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" onClick={onShopNow}>
            Shop All Formulations
          </Button>
          <Button variant="secondary" size="lg" onClick={onContactCare}>
            Speak with Client Care
          </Button>
        </div>
      </div>
    </section>
  );
};
