import React from 'react';
import { MAISON_TESTIMONIALS } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="08 · Community Perspectives"
          title="Notes from everyday vanities."
          description="Sample editorial perspectives illustrating texture, absorption cadence, and vessel ergonomics across seasonal climates."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MAISON_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#30251F]/12 bg-[#F5F0E8]/65 p-7"
            >
              <p className="t4-serif text-xl leading-[1.38] font-normal italic text-[#30251F]">
                “{item.quote}”
              </p>

              <footer className="mt-8 border-t border-[#30251F]/10 pt-4">
                <p className="text-xs font-medium tracking-[0.04em] text-[#30251F]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#8E857C]">
                  {item.role}
                </p>
                <p className="mt-2 text-[10.5px] uppercase tracking-[0.16em] text-[#928575]">
                  Ritual: {item.productRef}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
