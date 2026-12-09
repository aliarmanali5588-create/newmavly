import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ILLUSTRATIVE_TESTIMONIALS } from '../data/formaflowData';

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const TestimonialsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="border-t border-white/10 bg-[#17191F] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="ILLUSTRATIVE TEAM PERSPECTIVES"
            title="Better collaboration starts with clarity."
            tone="teal"
          />
          <span className="text-[11.5px] uppercase tracking-[0.12em] text-[#A2A5AE]">
            Sample Editorial Scenarios
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ILLUSTRATIVE_TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.38, delay: idx * 0.06, ease: EASE_TECH }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101114] p-7"
            >
              <p className="text-[15px] leading-[1.72] text-[#F5F5F3]/95">
                &ldquo;{item.quote}&rdquo;
              </p>

              <footer className="mt-7 border-t border-white/10 pt-4">
                <p className="t2-display text-[15px] font-semibold text-[#F5F5F3]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#A2A5AE]">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
