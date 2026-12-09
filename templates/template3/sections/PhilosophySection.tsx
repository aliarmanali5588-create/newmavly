import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { MONOGRAPH_IMAGES } from '../data/monographData';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const PhilosophySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-t border-[rgba(17,17,17,0.14)] bg-[#111111] py-24 text-[#F4F1EA] sm:py-32">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <SectionHeading
              eyebrow="CREATIVE PHILOSOPHY"
              title="Make it meaningful. Make it memorable."
              tone="dark"
            />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="space-y-5 border-t border-white/15 pt-6"
            >
              <p className="text-[16px] leading-[1.72] text-[#E7E3DA]">
                Every strong visual system begins with tension: between stone stillness and kinetic rhythm, raw editorial scale and pinpoint detail.
              </p>
              <p className="text-[14.5px] leading-[1.7] text-[#E7E3DA]/70">
                We reject ornamental clutter. Instead, we construct deliberate negative space where form, material, and meaning reinforce one another without distraction.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-3 t3-mono text-[11px] uppercase tracking-[0.16em] min-[380px]:grid-cols-2 sm:gap-6">
                <div className="border-t border-white/15 pt-3 text-[#C6E56B]">
                  Discipline Over Novelty
                </div>
                <div className="border-t border-white/15 pt-3 text-[#E7E3DA]/80">
                  Proportion Over Ornament
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal
              src={MONOGRAPH_IMAGES.posterArt}
              alt="Matte black geometric relief and warm ivory folded paper study"
              aspectClass="aspect-[4/3]"
              caption="Figure 01 · Carbon relief & folded ivory paper spatial contrast study"
              fallbackLabel="Spatial Material Contrast"
            />
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
