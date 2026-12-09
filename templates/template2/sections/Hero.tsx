import React, { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import type { FormaFlowPageKey } from '../data/formaflowData';
import { Button } from '../components/Button';

const LazyHeroScene = lazy(() => import('../scenes/HeroScene'));

interface HeroProps {
  compact?: boolean;
  onExplorePlatform: () => void;
  onSeeHowItWorks: () => void;
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const Hero: React.FC<HeroProps> = ({
  compact = false,
  onExplorePlatform,
  onSeeHowItWorks,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative overflow-hidden bg-[#101114] pb-16 pt-10 sm:pb-24 sm:pt-16">
      {/* Subtle architectural obsidian grid backdrop */}
      <div
        aria-hidden="true"
        className="t2-grid-bg pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[320px] max-w-full rounded-full bg-[#9A8CFF]/10 blur-[120px] sm:h-[420px] sm:w-[520px]"
      />

      <ResponsiveContainer className="relative z-10">
        <div
          className={`grid grid-cols-1 items-center gap-10 lg:gap-12 ${
            compact ? '' : 'lg:grid-cols-12'
          }`}
        >
          {/* Left Copy Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: EASE_TECH }}
            className={compact ? '' : 'lg:col-span-6'}
          >
            <p className="t2-eyebrow mb-4">THE WORKSPACE FOR AMBITIOUS TEAMS</p>

            <h1 className="t2-display text-[clamp(2.35rem,4.7vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F5F5F3]">
              Everything your team needs to move forward.
            </h1>

            <p className="mt-5 max-w-[50ch] text-[15.5px] leading-[1.7] text-[#A2A5AE] sm:text-[16.5px]">
              Plan projects, connect workflows and turn complex work into clear progress with FormaFlow.
            </p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EASE_TECH }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button variant="primary" size="lg" onClick={onExplorePlatform}>
                <span>Explore the Platform</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
              </Button>
              <Button variant="secondary" size="lg" onClick={onSeeHowItWorks}>
                <Play className="h-3.5 w-3.5 text-[#76D9C7]" strokeWidth={2} />
                <span>See How It Works</span>
              </Button>
            </motion.div>

            {/* Quiet Architectural Summary Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 text-[12px] min-[400px]:grid-cols-3">
              <div className="min-w-0">
                <p className="font-semibold text-[#F5F5F3]">Roadmaps &amp; Tasks</p>
                <p className="mt-0.5 text-[#A2A5AE]">Unified Model</p>
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[#F5F5F3]">Rule Engine</p>
                <p className="mt-0.5 text-[#A2A5AE]">Zero Busywork</p>
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[#F5F5F3]">Obsidian UI</p>
                <p className="mt-0.5 text-[#A2A5AE]">Built for Focus</p>
              </div>
            </div>
          </motion.div>

          {/* Right Signature 3D Productivity Workspace Canvas */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_TECH }}
            className={`relative flex flex-col ${
              compact
                ? 'h-[330px]'
                : 'h-[390px] sm:h-[460px] lg:col-span-6 lg:h-[500px]'
            }`}
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/12 bg-[#101114]">
              <Suspense
                fallback={
                  <SceneFallback
                    title="FormaFlow 3D Workspace"
                    subtitle="Initializing 3D Product Environment..."
                    tone="dark"
                  />
                }
              >
                <SceneCanvas
                  fallbackTitle="FormaFlow 3D Workspace"
                  fallbackTone="dark"
                  className="h-full w-full"
                  compact={compact}
                  camera={{ position: [0.15, 0.28, 4.45], fov: 40 }}
                >
                  <LazyHeroScene
                    compact={compact}
                    interactive={!compact}
                    reducedMotion={shouldReduceMotion}
                  />
                </SceneCanvas>
              </Suspense>

              <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] tracking-[0.08em] uppercase text-[#A2A5AE]">
                <span>3D Workspace Model · Depth View</span>
                {!compact && <span className="hidden sm:inline">Drag to inspect</span>}
              </div>
            </div>
          </motion.div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
