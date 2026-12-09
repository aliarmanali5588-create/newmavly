import React from 'react';

const RITUAL_STEPS = [
  {
    step: 'Step 01',
    title: 'Unhurried Cleanse',
    product: 'Botanical Cleanse · 30 Seconds',
    copy: 'Emulsify one pump with lukewarm water across forehead and jawline. Rinse gently and leave the surface softly damp rather than rubbed dry.',
  },
  {
    step: 'Step 02',
    title: 'Botanical Pressing',
    product: 'Gentle Radiance Essence & Renewal Serum',
    copy: 'Press five drops of birch-sap essence into palms, followed by three drops of Élan Renewal Serum while skin remains subtly hydrated.',
  },
  {
    step: 'Step 03',
    title: 'Seal & Ground',
    product: 'Daily Veil or Night Ritual Oil',
    copy: 'Finish mornings with oat-lipid Daily Veil Cream; close evenings with warm palms infused with three drops of cold-pressed rosehip & vetiver oil.',
  },
];

export const RitualSection: React.FC = () => {
  return (
    <section className="border-b border-[#30251F]/12 bg-[#211F1C] py-16 text-[#F5F0E8] sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8B69B]">
            05 · Daily Cadence
          </p>
          <h2 className="t4-serif mt-3 text-3xl leading-[1.1] font-normal text-[#FBF9F5] sm:text-4xl lg:text-[2.75rem]">
            A deliberate three-step ritual morning and dusk.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B9AA98]">
            Designed to slow the transition between hours — replacing ten-step clutter with mindful, tactile layering.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {RITUAL_STEPS.map((item) => (
            <div
              key={item.step}
              className="border-t border-[#C8B69B]/35 pt-6"
            >
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#C8B69B]">
                {item.step}
              </span>
              <h3 className="t4-serif mt-2.5 text-2xl font-normal text-[#FBF9F5]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs italic text-[#B9AA98]">
                {item.product}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#E5DED3]/85">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
