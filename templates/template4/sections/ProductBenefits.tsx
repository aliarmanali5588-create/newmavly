import React from 'react';
import { SectionHeading } from '../components/SectionHeading';

const QUALITY_PILLARS = [
  {
    number: '01',
    title: 'Small-Batch Precision',
    body: 'Each emulsion is mixed at low shear below 38°C so delicate plant oils and oat lipids retain silk-like sensory slip.',
  },
  {
    number: '02',
    title: 'Refillable Architectural Vessels',
    body: 'Heavy flint glass flacons and matte porcelain jars accept slip-in refill pods, minimizing single-use countertop waste.',
  },
  {
    number: '03',
    title: 'Fragrance Restraint',
    body: 'Zero synthetic fragrance oils. Subtle earthy steam aromas emerge strictly from chamomile hydrosol and root vetiver.',
  },
  {
    number: '04',
    title: 'Climate-Adaptable Texture',
    body: 'Designed to wear light under humid morning light and layer smoothly beneath rich balm on crisp mountain evenings.',
  },
];

export const ProductBenefits: React.FC = () => {
  return (
    <section className="border-b border-[#30251F]/12 bg-[#F5F0E8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="07 · House Standards"
          title="Built for longevity on skin and stone."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {QUALITY_PILLARS.map((item) => (
            <div
              key={item.number}
              className="border-t border-[#30251F]/18 pt-6"
            >
              <span className="t4-tabular text-[11px] uppercase tracking-[0.18em] text-[#928575]">
                {item.number}
              </span>
              <h3 className="t4-serif mt-2.5 text-2xl font-normal text-[#30251F]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#554B43]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
