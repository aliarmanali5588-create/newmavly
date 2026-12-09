import React from 'react';
import { MERIDIAN_TESTIMONIALS } from '../data/corporateData';
import { SectionHeading } from '../components/SectionHeading';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Client Perspectives (Illustrative Demo)"
          title="Trusted by executive leadership teams navigating structural change."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {MERIDIAN_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border-t border-[#172B3A]/20 pt-6"
            >
              <p className="text-sm leading-relaxed text-[#172B3A]">
                &ldquo;{item.quote}&rdquo;
              </p>

              <footer className="mt-6 border-t border-[#172B3A]/10 pt-4">
                <p className="text-sm font-semibold text-[#172B3A]">
                  {item.executiveName}
                </p>
                <p className="mt-0.5 text-xs text-[#54606A]">
                  {item.title} · {item.company}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
