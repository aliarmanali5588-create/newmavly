import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { Button } from '../components/Button';

const LazyHeroScene = React.lazy(() => import('../scenes/HeroScene'));

export interface HeroSectionProps {
  compact?: boolean;
  onExploreRooms: () => void;
  onDiscoverExperiences: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  compact = false,
  onExploreRooms,
  onDiscoverExperiences,
}) => {
  const shouldReduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [sceneVisible, setSceneVisible] = useState(true);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setSceneVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[#303C32]/14 bg-[#E9E1D3]">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-16">
        <div
          className={`grid grid-cols-1 items-center gap-10 ${
            compact ? '' : 'lg:grid-cols-12 lg:gap-8'
          }`}
        >
          {/* Editorial Typographic Anchor */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={compact ? '' : 'lg:col-span-5'}
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#697A64]">
              A Private Escape, Surrounded by Nature
            </p>

            <h1
              className="t7-serif mt-4 text-4xl font-normal leading-[1.07] text-[#303C32] sm:text-5xl lg:text-[56px]"
              style={{ textWrap: 'balance' }}
            >
              Find your space between nature and stillness.
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#4A4E46] sm:text-base">
              Thoughtfully designed spaces, meaningful experiences and a slower way to discover the world.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" onClick={onExploreRooms}>
                Explore Our Rooms
              </Button>
              <Button variant="secondary" size="lg" onClick={onDiscoverExperiences}>
                Discover the Experience
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#303C32]/14 pt-6 text-xs min-[400px]:grid-cols-3">
              <div className="min-w-0">
                <span className="t7-tabular block text-lg font-medium text-[#303C32]">
                  14
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#777970]">
                  Private Suites
                </span>
              </div>
              <div className="min-w-0">
                <span className="t7-tabular block text-lg font-medium text-[#303C32]">
                  1,420m
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#777970]">
                  Ridge Altitude
                </span>
              </div>
              <div className="min-w-0">
                <span className="t7-tabular block text-lg font-medium text-[#303C32]">
                  36°C
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#777970]">
                  Mineral Pool
                </span>
              </div>
            </div>
          </motion.div>

          {/* Integrated Studio 3D Architectural Resort Stage */}
          <div
            ref={stageRef}
            className={`relative ${compact ? '' : 'lg:col-span-7'}`}
          >
            <div className="relative w-full bg-gradient-to-b from-[#ECE5D8] via-[#E3DBCB] to-[#D5D5CB]/70">
              <SceneCanvas
                fallbackTitle="Aether Stay Architectural Resort Diorama"
                fallbackTone="light"
                compact={compact}
                camera={{ position: [3.25, 2.35, 3.85], fov: 37 }}
                className={
                  compact
                    ? 'h-[320px] w-full'
                    : 'h-[380px] w-full sm:h-[460px] lg:h-[540px]'
                }
              >
                <Suspense fallback={null}>
                  <LazyHeroScene
                    interactive
                    compact={compact}
                    isVisible={sceneVisible}
                  />
                </Suspense>
              </SceneCanvas>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#303C32]/14 px-2 py-2.5 text-[10.5px] uppercase tracking-[0.18em] text-[#777970]">
                <span>Architectural Sanctuary Model · Limestone, Cedar & Basin</span>
                <span>Drag to Orbit View</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
