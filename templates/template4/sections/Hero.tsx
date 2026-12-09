import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { HeroProductScene } from '../scenes/HeroProductScene';
import { Button } from '../components/Button';

export interface HeroProps {
  compact?: boolean;
  onShopCollection: () => void;
  onExploreAbout: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  compact = false,
  onShopCollection,
  onExploreAbout,
}) => {
  const shouldReduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#30251F]/12 bg-[#F5F0E8]">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-16">
        <div
          className={`grid items-center gap-10 ${
            compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-12'
          }`}
        >
          {/* Left Editorial Column */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className={compact ? 'order-2' : 'order-2 lg:order-1 lg:col-span-5'}
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#928575]">
              Botanical Skincare · Atelier Edition
            </p>
            <h1 className="t4-serif mt-4 text-4xl leading-[1.03] font-normal tracking-[-0.02em] text-[#30251F] sm:text-5xl lg:text-[3.5rem]">
              Every ritual, thoughtfully refined.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#554B43]">
              Small-batch botanical emulsions, cold-pressed oils, and refillable glass vessels crafted to bring serene clarity to daily skin care.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" onClick={onShopCollection}>
                <span>Shop Collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
              <Button variant="secondary" size="lg" onClick={onExploreAbout}>
                Our Philosophy
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#30251F]/12 pt-6 min-[400px]:grid-cols-3">
              <div className="min-w-0">
                <span className="t4-serif block text-xl text-[#30251F]">07</span>
                <span className="mt-0.5 block text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                  Formulations
                </span>
              </div>
              <div className="min-w-0">
                <span className="t4-serif block text-xl text-[#30251F]">100%</span>
                <span className="mt-0.5 block text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                  Recyclable Glass
                </span>
              </div>
              <div className="min-w-0">
                <span className="t4-serif block text-xl text-[#30251F]">Cold</span>
                <span className="mt-0.5 block text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                  Processed Extract
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Interactive Luxury Packaging Stage */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className={compact ? 'order-1' : 'order-1 lg:order-2 lg:col-span-7'}
          >
            <div className="relative overflow-hidden border border-[#30251F]/12 bg-[#ECE4D7]">
              <SceneCanvas
                fallbackTitle="Maison Élan Trio Vessel Study"
                fallbackTone="light"
                camera={{ position: [0.15, 0.45, 4.7], fov: 35 }}
                compact={compact}
                className={compact ? 'h-[330px] w-full' : 'h-[430px] w-full lg:h-[540px]'}
              >
                <HeroProductScene
                  interactive
                  compact={compact}
                  reducedMotion={Boolean(shouldReduce)}
                />
              </SceneCanvas>

              <div className="pointer-events-none flex items-center justify-between border-t border-[#30251F]/10 bg-[#FBF9F5]/85 px-4 py-2.5 text-[10.5px] uppercase tracking-[0.18em] text-[#8E857C]">
                <span>No. 01 Serum · No. 02 Porcelain Jar · Packaging</span>
                <span className="hidden sm:inline">Drag to inspect 3D vessels</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
