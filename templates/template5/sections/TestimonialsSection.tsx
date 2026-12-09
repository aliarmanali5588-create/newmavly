import React from 'react';
import { NORTHSTAR_PERSPECTIVES } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="border-b border-white/12 bg-[#111315] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="STUDIO PERSPECTIVE"
          title="Good collaboration changes everything."
          description="Illustrative sample testimonials demonstrating studio working cadence. Fictional demonstration content only."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {NORTHSTAR_PERSPECTIVES.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-white/12 bg-[#191C20] p-7 sm:p-9"
            >
              <p className="t5-display text-xl leading-[1.32] font-semibold text-[#F4F2ED] sm:text-2xl">
                “{item.quote}”
              </p>

              <footer className="mt-8 border-t border-white/10 pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A70]">
                  {item.speaker}
                </p>
                <p className="mt-1 text-xs text-[#969A9E]">
                  {item.context} · {item.projectTag}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
