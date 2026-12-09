import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { Button } from '../components/Button';

const LazyHeroScene = React.lazy(() => import('../scenes/HeroScene'));

export interface HeroSectionProps {
  compact?: boolean;
  onExploreExpertise: () => void;
  onTalkToTeam: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  compact = false,
  onExploreExpertise,
  onTalkToTeam,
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
    <section className="relative overflow-hidden border-b border-[#172B3A]/12 bg-[#F7F7F3]">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-16">
        <div
          className={`grid grid-cols-1 items-center gap-10 ${
            compact ? '' : 'lg:grid-cols-12 lg:gap-10'
          }`}
        >
          {/* Editorial Typographic Column */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={compact ? '' : 'lg:col-span-5'}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5276D8]">
              STRATEGY · CLARITY · GROWTH
            </p>

            <h1
              className="t8-display mt-4 text-4xl font-semibold leading-[1.07] tracking-tight text-[#172B3A] sm:text-5xl lg:text-[54px]"
              style={{ textWrap: 'balance' }}
            >
              Build a business ready for what comes next.
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#54606A] sm:text-base">
              Meridian Partners advises executive teams and boards on corporate strategy, organizational architecture, operational resilience, and disciplined commercial expansion.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" onClick={onExploreExpertise}>
                Explore Our Expertise
              </Button>
              <Button variant="secondary" size="lg" onClick={onTalkToTeam}>
                Talk to Our Team
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#172B3A]/12 pt-6 min-[400px]:grid-cols-3">
              <div className="min-w-0">
                <span className="t8-tabular block text-lg font-semibold text-[#172B3A]">
                  06
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
                  Advisory Practices
                </span>
              </div>
              <div className="min-w-0">
                <span className="t8-tabular block text-lg font-semibold text-[#172B3A]">
                  06
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
                  Core Sectors
                </span>
              </div>
              <div className="min-w-0">
                <span className="t8-tabular block text-lg font-semibold text-[#172B3A]">
                  100%
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
                  Partner Led (Demo)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Architectural 3D Stage */}
          <div
            ref={stageRef}
            className={`relative ${compact ? '' : 'lg:col-span-7'}`}
          >
            <div className="relative w-full border border-[#172B3A]/12 bg-gradient-to-b from-[#FFFFFF] via-[#F7F7F3] to-[#E8EEF9]/70">
              <SceneCanvas
                fallbackTitle="The Meridian Structure Architectural Model"
                fallbackTone="light"
                compact={compact}
                camera={{ position: [3.4, 2.35, 4.1], fov: 36 }}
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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#172B3A]/12 bg-[#FFFFFF] px-4 py-2.5 text-[10.5px] uppercase tracking-[0.16em] text-[#747F89]">
                <span>The Meridian Structure · Structural Alignment Model</span>
                <span>Drag to Rotate View</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
