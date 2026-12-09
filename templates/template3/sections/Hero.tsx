import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import type { MonographPageRoute } from '../data/monographData';
import { Button } from '../components/Button';
import { TextReveal } from '../components/TextReveal';

const LazyHeroScene = lazy(() => import('../scenes/HeroScene'));

interface HeroProps {
  compact?: boolean;
  onNavigateRoute: (route: MonographPageRoute) => void;
  onScrollToWork: () => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const Hero: React.FC<HeroProps> = ({
  compact = false,
  onNavigateRoute,
  onScrollToWork,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = Math.max(1, rect.height);
      const passed = Math.min(1, Math.max(0, -rect.top / total));
      setScrollProgress(passed);
    };
    window.addEventListener('scroll', updateScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', updateScroll, true);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[rgba(17,17,17,0.14)] bg-[#F4F1EA] pb-14 pt-10 sm:pb-20 sm:pt-14"
    >
      <ResponsiveContainer>
        <div
          className={`grid grid-cols-1 items-center gap-10 lg:gap-12 ${
            compact ? '' : 'lg:grid-cols-12'
          }`}
        >
          {/* Left Editorial Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className={compact ? '' : 'lg:col-span-6'}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-[#C6E56B] ring-1 ring-[#111111]/40" />
              <p className="t3-eyebrow text-[#77746D]">
                INDEPENDENT CREATIVE PRACTICE
              </p>
            </div>

            <TextReveal
              as="h1"
              text="Design beyond the expected."
              className="t3-editorial text-[clamp(2.85rem,6vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#111111]"
            />

            <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.7] text-[#77746D] sm:text-[16.5px]">
              We shape distinctive digital experiences, identities and visual systems through thoughtful design and creative experimentation.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button
                variant="carbon"
                size="lg"
                onClick={() => onNavigateRoute('work')}
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigateRoute('about')}
              >
                <span>About the Studio</span>
              </Button>
            </div>

            {/* Quiet Index Bar + Scroll Indicator */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(17,17,17,0.14)] pt-5">
              <div className="flex items-center gap-5 t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]">
                <span>01 / Identity</span>
                <span>02 / Direction</span>
                <span>03 / Spatial</span>
              </div>

              <button
                type="button"
                onClick={onScrollToWork}
                className="inline-flex cursor-pointer items-center gap-2 t3-mono text-[11px] uppercase tracking-[0.16em] text-[#111111] transition-colors hover:text-[#77746D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>Scroll Index</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </motion.div>

          {/* Right Signature 3D MONOGRAPH Typographic Sculpture */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_EDITORIAL }}
            className={`relative ${
              compact
                ? 'h-[340px]'
                : 'h-[400px] sm:h-[480px] lg:col-span-6 lg:h-[540px]'
            }`}
          >
            <div className="relative h-full w-full overflow-hidden border border-[rgba(17,17,17,0.16)] bg-[#E7E3DA]">
              <Suspense
                fallback={
                  <SceneFallback
                    title="Monograph 3D Typographic Sculpture"
                    subtitle="Loading extruded typography scene..."
                    tone="light"
                  />
                }
              >
                <SceneCanvas
                  fallbackTitle="Monograph 3D Typographic Sculpture"
                  fallbackTone="light"
                  className="h-full w-full"
                  compact={compact}
                  camera={{ position: [0.15, 0.18, 4.7], fov: 38 }}
                >
                  <LazyHeroScene
                    compact={compact}
                    interactive={!compact}
                    reducedMotion={shouldReduceMotion}
                    scrollProgress={scrollProgress}
                  />
                </SceneCanvas>
              </Suspense>

              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between border-t border-[rgba(17,17,17,0.14)] pt-2 t3-mono text-[10.5px] uppercase tracking-[0.14em] text-[#77746D]">
                <span>3D Typography Study · MONOGRAPH</span>
                {!compact && <span className="hidden sm:inline">Drag to inspect</span>}
              </div>
            </div>
          </motion.div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
