import React, { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import type { AtelierPageKey } from '../data/atelierData';
import { Button } from '../components/Button';

const LazyHeroScene = lazy(() => import('../scenes/HeroScene'));

interface HeroProps {
  compact?: boolean;
  onExploreWork: () => void;
  onNavigatePage: (page: AtelierPageKey) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC<HeroProps> = ({
  compact = false,
  onExploreWork,
  onNavigatePage,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative overflow-hidden bg-[#F6F4EF] pb-16 pt-10 sm:pb-24 sm:pt-16">
      <ResponsiveContainer>
        <div
          className={`grid grid-cols-1 items-stretch gap-10 lg:gap-14 ${
            compact ? '' : 'lg:grid-cols-12'
          }`}
        >
          {/* Editorial Typographic Anchor */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className={`flex flex-col justify-between py-2 ${
              compact ? '' : 'lg:col-span-6 lg:py-6'
            }`}
          >
            <div>
              <p className="t1-eyebrow mb-5">Nordic Architectural Studio</p>
              <h1 className="t1-serif text-[clamp(2.5rem,5vw,4.35rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#20231F]">
                Spaces shaped by light, material and form.
              </h1>
              <p className="mt-6 max-w-[50ch] text-[15.5px] leading-[1.72] text-[#20231F]/80 sm:text-[16.5px]">
                Atelier Nord is an architectural and interior design studio creating serene residential and cultural spaces rooted in natural materials, quiet geometry, and enduring craftsmanship.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg" onClick={onExploreWork}>
                  <span>Explore Our Work</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.7} />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => onNavigatePage('contact')}
                >
                  Start a Project
                </Button>
              </div>
            </div>

            {/* Quiet Architectural Disciplines Strip */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#C1B8A9]/60 pt-6 text-[12px] text-[#8B8478] min-[400px]:grid-cols-3">
              <div className="min-w-0">
                <p className="font-medium text-[#20231F]">Copenhagen · Oslo</p>
                <p className="mt-0.5">Nordic Practice</p>
              </div>
              <div className="min-w-0">
                <p className="font-medium text-[#20231F]">Stone · Timber</p>
                <p className="mt-0.5">Natural Materiality</p>
              </div>
              <div className="min-w-0">
                <p className="font-medium text-[#20231F]">Est. 2016</p>
                <p className="mt-0.5">Selected Commissions</p>
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Architectural Pavilion Scene */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_EDITORIAL }}
            className={`relative flex flex-col ${compact ? 'h-[340px]' : 'h-[400px] sm:h-[480px] lg:col-span-6 lg:h-auto lg:min-h-[520px]'}`}
          >
            <div className="relative h-full w-full overflow-hidden border border-[#C1B8A9]/65 bg-[#FBFAF7]">
              <Suspense
                fallback={
                  <SceneFallback
                    title="Atelier Nord Architectural Study"
                    subtitle="Loading 3D Pavilion..."
                    tone="light"
                  />
                }
              >
                <SceneCanvas
                  fallbackTitle="Atelier Nord Architectural Study"
                  fallbackTone="light"
                  className="h-full w-full"
                  compact={compact}
                  camera={{ position: [3.4, 2.15, 4.35], fov: 37 }}
                >
                  <LazyHeroScene
                    compact={compact}
                    interactive={!compact}
                    reducedMotion={shouldReduceMotion}
                  />
                </SceneCanvas>
              </Suspense>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between border-t border-[#C1B8A9]/45 pt-2.5 text-[11px] tracking-[0.1em] uppercase text-[#8B8478]">
                <span>Pavilion Study 01 · Cantilever &amp; Water Court</span>
                {!compact && <span className="hidden sm:inline">Drag to orbit</span>}
              </div>
            </div>
          </motion.div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
