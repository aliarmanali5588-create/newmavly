import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import { SectionHeading } from '../components/SectionHeading';
import type { KineticStudyMode } from '../scenes/KineticTypographyScene';

const LazyKineticScene = lazy(() => import('../scenes/KineticTypographyScene'));

const STUDY_MODES: Array<{ id: KineticStudyMode; label: string }> = [
  { id: 'equilibrium', label: '01 Equilibrium' },
  { id: 'perspective', label: '02 Perspective' },
  { id: 'elevation', label: '03 Elevation' },
];

export const VisualExperiment: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const [studyMode, setStudyMode] = useState<KineticStudyMode>('equilibrium');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const raw = (viewportH - rect.top) / (viewportH + rect.height);
      setScrollProgress(Math.min(1, Math.max(0, raw)));
    };
    window.addEventListener('scroll', updateScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', updateScroll, true);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="visual-experiment"
      className="border-t border-white/15 bg-[#111111] py-20 text-[#F4F1EA] sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="VISUAL EXPERIMENTATION · 3D STUDY"
            title="Exploring the relationship between form and motion."
            tone="dark"
          />

          <div
            role="tablist"
            aria-label="Kinetic sculpture projection mode"
            className="flex flex-wrap items-center gap-1.5 border border-white/15 bg-[#20201F] p-1 self-start lg:self-auto"
          >
            {STUDY_MODES.map((m) => {
              const selected = studyMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setStudyMode(m.id)}
                  className={`cursor-pointer px-3.5 py-2 t3-mono text-[11px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6E56B] ${
                    selected
                      ? 'bg-[#C6E56B] font-semibold text-[#111111]'
                      : 'text-[#E7E3DA]/75 hover:text-[#F4F1EA]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Secondary 3D Canvas */}
        <div className="overflow-hidden border border-white/15 bg-[#111111]">
          <div className={compact ? 'h-[300px] w-full' : 'h-[380px] w-full sm:h-[460px]'}>
            <Suspense
              fallback={
                <SceneFallback
                  title="Kinetic Typographic Installation"
                  subtitle="Loading 3D Exhibition Study..."
                  tone="dark"
                />
              }
            >
              <SceneCanvas
                fallbackTitle="Kinetic Typographic Installation"
                fallbackTone="dark"
                className="h-full w-full"
                compact={compact}
                shadows={false}
                camera={{ position: [0.1, 0.22, 4.4], fov: 38 }}
              >
                <LazyKineticScene
                  studyMode={studyMode}
                  scrollProgress={scrollProgress}
                  reducedMotion={shouldReduceMotion}
                />
              </SceneCanvas>
            </Suspense>
          </div>
          <div className="flex flex-col justify-between gap-2 border-t border-white/15 px-5 py-3.5 t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D] sm:flex-row sm:items-center">
            <span>Extruded Form Study · Pointer &amp; Scroll Responsive</span>
            <span className="text-[#C6E56B]">Projection: {studyMode}</span>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
