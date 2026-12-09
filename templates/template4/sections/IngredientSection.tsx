import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';

const BOTANICAL_PROFILES = [
  {
    code: 'I',
    name: 'Camellia Japonica',
    source: 'Cold-Pressed Seed & Blossom',
    detail:
      'Lightweight oleic fatty acids prized for supple skin feel without pore-congesting gloss.',
  },
  {
    code: 'II',
    name: 'Nordic Birch Sap',
    source: 'Spring Mineral Distillate',
    detail:
      'Naturally rich in amino trace minerals that prime damp skin prior to serum layering.',
  },
  {
    code: 'III',
    name: 'Oat Kernel Lipids',
    source: 'Whole-Grain Cold Extraction',
    detail:
      'Silky ceramide-like esters engineered to soften flaking and calm wind-exposed cheeks.',
  },
  {
    code: 'IV',
    name: 'Andean Rosehip & Vetiver',
    source: 'Unrefined Botanical Press',
    detail:
      'Rich amber oil complex that absorbs warmly at dusk while grounding evening rituals.',
  },
];

export const IngredientSection: React.FC = () => {
  const shouldReduce = useReducedMotion();

  return (
    <section className="border-b border-[#30251F]/12 bg-[#F5F0E8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="04 · Botanical Index"
          title="Honest origins, considered concentrations."
          description="Illustrative formulation profiles — chosen for sensory harmony, texture stability, and gentle compatibility with delicate skin barriers."
        />

        <div className="mt-12 grid grid-cols-1 gap-px border border-[#30251F]/12 bg-[#30251F]/12 sm:grid-cols-2 lg:grid-cols-4">
          {BOTANICAL_PROFILES.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={shouldReduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="flex flex-col justify-between bg-[#FBF9F5] p-6 sm:p-8"
            >
              <div>
                <span className="t4-serif text-lg italic text-[#928575]">
                  {item.code}.
                </span>
                <h3 className="t4-serif mt-3 text-2xl text-[#30251F]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                  {item.source}
                </p>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-[#554B43]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
