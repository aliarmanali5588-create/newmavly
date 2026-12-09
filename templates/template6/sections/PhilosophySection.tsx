import React from 'react';
import { SAFFRON_STORY_CHAPTERS } from '../data/restaurantData';
import { SectionHeading } from '../components/SectionHeading';

export const PhilosophySection: React.FC = () => {
  return (
    <section className="border-b border-[#343B2B]/14 bg-[#252622] py-16 text-[#F5F1E8] sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="03 · Culinary Approach"
          title="Rooted in clarity, timber smoke, and natural restraint."
          surface="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SAFFRON_STORY_CHAPTERS.map((ch) => (
            <div
              key={ch.year}
              className="border-t border-[#A5A88E]/35 pt-6"
            >
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
                {ch.year}
              </span>
              <h3 className="t6-serif mt-2.5 text-2xl font-normal text-[#FFFCF5]">
                {ch.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/80">
                {ch.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
