import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { NORTHSTAR_PROCESS } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';

export const ProcessSection: React.FC = () => {
  const shouldReduce = useReducedMotion();

  return (
    <section className="border-b border-white/12 bg-[#191C20] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="OUR PROCESS"
          title="From ambition to execution."
          description="Four disciplined phases that align strategic conviction, visual experimentation, and resilient production code."
        />

        {/* Animated Connected Timeline Bar */}
        <div className="relative mt-14">
          <motion.div
            initial={shouldReduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="hidden h-px w-full bg-[#FF613F]/55 md:block"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
            {NORTHSTAR_PROCESS.map((item, idx) => (
              <motion.div
                key={item.stage}
                initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative border-t border-white/15 pt-6 md:border-t-0 md:pt-8"
              >
                {/* Marker Node */}
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -top-[4.5px] left-0 h-2.5 w-2.5 bg-[#FF613F]"
                />

                <span className="t5-tabular text-xs font-bold tracking-[0.2em] text-[#FF613F]">
                  {item.stage}
                </span>
                <h3 className="t5-display mt-3 text-2xl font-bold text-[#F4F2ED]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#969A9E]">
                  {item.summary}
                </p>
                <p className="mt-5 text-[10.5px] uppercase tracking-[0.16em] text-[#F4F2ED]/70">
                  {item.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
