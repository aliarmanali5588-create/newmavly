import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { MonographPageRoute } from '../data/monographData';
import { SectionHeading } from '../components/SectionHeading';

interface CreativeIntroductionProps {
  onNavigateRoute: (route: MonographPageRoute) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const CreativeIntroduction: React.FC<CreativeIntroductionProps> = ({
  onNavigateRoute,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#FBFAF7] py-20 sm:py-28">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="WHAT WE BELIEVE"
              title="Good design is not decoration. It is intention made visible."
            />
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="space-y-6 border-t border-[rgba(17,17,17,0.14)] pt-6 lg:col-span-5 lg:border-t-0 lg:pt-0"
          >
            <p className="text-[15.5px] leading-[1.72] text-[#171717]">
              Monograph is an independent practice operating at the intersection of editorial typography, spatial digital systems, and tactile art direction.
            </p>
            <p className="text-[15px] leading-[1.72] text-[#77746D]">
              We build cultural artifacts and visual frameworks designed to linger in memory—choosing restraint, contrast, and structural honesty over noise.
            </p>
            <button
              type="button"
              onClick={() => onNavigateRoute('about')}
              className="inline-flex cursor-pointer items-center gap-2 border-b border-[#111111] pb-1 text-[13.5px] font-medium text-[#111111] transition-colors hover:border-[#C6E56B] hover:bg-[#111111] hover:px-2.5 hover:py-1 hover:text-[#C6E56B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <span>Read Practice Philosophy</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </button>
          </motion.div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
