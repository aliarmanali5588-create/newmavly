import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { HeroScene } from '../scenes/HeroScene';
import { Button } from '../components/Button';

export interface HeroSectionProps {
  compact?: boolean;
  onExploreMenu: () => void;
  onReserveTable: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  compact = false,
  onExploreMenu,
  onReserveTable,
}) => {
  const shouldReduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#343B2B]/14 bg-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-16">
        <div
          className={`grid items-center gap-10 ${
            compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-12'
          }`}
        >
          {/* Left Editorial Column */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className={compact ? 'order-2' : 'order-2 lg:order-1 lg:col-span-5'}
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
              A CONTEMPORARY DINING EXPERIENCE
            </p>
            <h1
              className="t6-serif mt-4 text-4xl leading-[1.03] font-normal text-[#343B2B] sm:text-5xl lg:text-[3.6rem]"
              style={{ textWrap: 'balance' }}
            >
              A celebration of taste, craft and togetherness.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#55564C]">
              Thoughtfully sourced ingredients, expressive cooking and a dining experience designed to be remembered.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" onClick={onExploreMenu}>
                <span>Explore Our Menu</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
              <Button variant="secondary" size="lg" onClick={onReserveTable}>
                Reserve a Table
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#343B2B]/12 pt-6 text-[11px] uppercase tracking-[0.16em] text-[#77766B] min-[400px]:grid-cols-3">
              <div className="min-w-0">
                <span className="t6-serif block text-xl normal-case text-[#343B2B]">
                  5 Courses
                </span>
                <span className="mt-0.5 block">Seasonal Tasting</span>
              </div>
              <div className="min-w-0">
                <span className="t6-serif block text-xl normal-case text-[#343B2B]">
                  42 Seats
                </span>
                <span className="mt-0.5 block">Intimate Salon</span>
              </div>
              <div className="min-w-0">
                <span className="t6-serif block text-xl normal-case text-[#343B2B]">
                  Wed–Sun
                </span>
                <span className="mt-0.5 block">Evening Service</span>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Interactive Dining Table Stage */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className={compact ? 'order-1' : 'order-1 lg:order-2 lg:col-span-7'}
          >
            <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
              <SceneCanvas
                fallbackTitle="Saffron Table 3D Place Setting"
                fallbackTone="light"
                camera={{ position: [0.15, 2.25, 3.85], fov: 35 }}
                compact={compact}
                className={compact ? 'h-[320px] w-full' : 'h-[430px] w-full lg:h-[530px]'}
              >
                <HeroScene
                  interactive
                  compact={compact}
                  reducedMotion={Boolean(shouldReduce)}
                />
              </SceneCanvas>

              <div className="pointer-events-none flex items-center justify-between border-t border-[#343B2B]/10 bg-[#FFFCF5]/90 px-4 py-2.5 text-[10.5px] uppercase tracking-[0.18em] text-[#77766B]">
                <span>Hand-Thrown Stoneware · Plated Course Study</span>
                <span className="hidden sm:inline">Drag gently to inspect setting</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
