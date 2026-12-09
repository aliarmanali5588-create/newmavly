import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { CLIENT_TESTIMONIALS } from '../data/atelierData';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const TestimonialsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-20 sm:py-28">
      <ResponsiveContainer>
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="CLIENT PERSPECTIVES"
            title="Built around thoughtful collaboration."
          />
          <p className="text-[12px] tracking-[0.08em] uppercase text-[#8B8478]">
            Illustrative Patron Reflections
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-[#C1B8A9]/60 pt-10 md:grid-cols-2 lg:gap-16">
          {CLIENT_TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.author}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="flex flex-col justify-between space-y-6"
            >
              <blockquote className="t1-serif text-[24px] font-normal leading-[1.35] text-[#20231F] sm:text-[27px]">
                “{item.quote}”
              </blockquote>

              <figcaption className="border-t border-[#C1B8A9]/45 pt-4">
                <p className="text-[14px] font-medium text-[#20231F]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#8B8478]">{item.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
