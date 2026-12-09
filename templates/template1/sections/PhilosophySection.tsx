import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { ATELIER_IMAGES } from '../data/atelierData';
import { SectionHeading } from '../components/SectionHeading';

export const PhilosophySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section
      ref={containerRef}
      className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="DESIGN PHILOSOPHY"
              title="Less, but considered."
            />
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-[54ch] text-[15px] leading-[1.78] text-[#20231F]/80">
              Quiet architecture leaves room for light, memory, and daily stillness. We strip away ornamental distraction until only essential structure, proportion, and honest material encounters remain.
            </p>
          </div>
        </div>

        <div className="mt-12 overflow-hidden border border-[#C1B8A9]/55 bg-[#D8D1C5]">
          <motion.div
            style={shouldReduceMotion ? undefined : { y: parallaxY }}
            className="aspect-[16/9] w-full scale-[1.06]"
          >
            <img
              src={ATELIER_IMAGES.pavilionCourtyard}
              alt="Minimalist concrete and timber pavilion framing a quiet herb and limestone courtyard"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 text-[12px] text-[#8B8478] sm:flex-row">
          <span>Proportion · Daylight · Stillness</span>
          <span>Atelier Garden Pavilion — Exterior Threshold Study</span>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
