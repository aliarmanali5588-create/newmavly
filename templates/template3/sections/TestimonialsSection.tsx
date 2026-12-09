import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { MONOGRAPH_PERSPECTIVES } from '../data/monographData';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const TestimonialsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-t border-[rgba(17,17,17,0.14)] bg-[#E7E3DA] py-20 sm:py-24">
      <ResponsiveContainer>
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="PERSPECTIVES · ILLUSTRATIVE SAMPLES"
            title="Creative work begins with collaboration."
          />
          <span className="t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]">
            Sample Collaborator Notes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {MONOGRAPH_PERSPECTIVES.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: EASE_EDITORIAL }}
              className="flex flex-col justify-between border border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] p-8"
            >
              <p className="t3-editorial text-[24px] leading-[1.35] text-[#111111] sm:text-[26px]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-8 border-t border-[rgba(17,17,17,0.12)] pt-4">
                <p className="text-[14px] font-semibold text-[#111111]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#77746D]">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
