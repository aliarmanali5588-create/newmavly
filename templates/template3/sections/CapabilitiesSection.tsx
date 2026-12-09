import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { MONOGRAPH_APPROACH_STEPS } from '../data/monographData';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const CapabilitiesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-t border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] py-20 sm:py-28">
      <ResponsiveContainer>
        <div className="mb-14 max-w-3xl">
          <SectionHeading
            eyebrow="STUDIO APPROACH"
            title="From a first thought to a complete visual language."
          />
        </div>

        {/* 4-Step Editorial Process Architecture */}
        <div className="relative grid grid-cols-1 gap-8 border-t border-[rgba(17,17,17,0.14)] pt-10 md:grid-cols-2 lg:grid-cols-4">
          {MONOGRAPH_APPROACH_STEPS.map((step, idx) => (
            <motion.article
              key={step.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.44,
                delay: idx * 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="flex flex-col justify-between border-b border-[rgba(17,17,17,0.12)] pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6 lg:last:border-r-0 lg:last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="t3-mono text-[12px] font-semibold tracking-[0.14em] text-[#111111]">
                    {step.step}
                  </span>
                  <span className="h-2 w-2 bg-[#C6E56B] ring-1 ring-[#111111]/30" />
                </div>
                <h3 className="mt-5 t3-editorial text-[30px] font-medium leading-[1.08] text-[#111111]">
                  {step.title}
                </h3>
              </div>

              <p className="mt-4 text-[14px] leading-[1.68] text-[#77746D]">
                {step.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
