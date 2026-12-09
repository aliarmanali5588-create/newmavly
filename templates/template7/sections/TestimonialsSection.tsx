import React from 'react';
import { AETHER_TESTIMONIALS } from '../data/resortData';
import { SectionHeading } from '../components/SectionHeading';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Guest Notes"
          title="Reflections from unhurried stays."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {AETHER_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border-t border-[#303C32]/22 pt-6"
            >
              <p className="t7-serif text-2xl italic leading-snug text-[#303C32]">
                “{item.quote}”
              </p>
              <footer className="mt-6 border-t border-[#303C32]/10 pt-4 text-xs">
                <p className="font-medium text-[#303C32]">
                  {item.guestName} · {item.origin}
                </p>
                <p className="mt-0.5 text-[#777970]">{item.stayContext}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
