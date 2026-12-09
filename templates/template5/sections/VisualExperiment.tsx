import React, { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { KineticFormScene } from '../scenes/KineticFormScene';
import { SectionHeading } from '../components/SectionHeading';

export interface VisualExperimentProps {
  compact?: boolean;
}

export const VisualExperiment: React.FC<VisualExperimentProps> = ({
  compact = false,
}) => {
  const shouldReduce = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(latest);
  });

  return (
    <section
      ref={containerRef}
      className="border-b border-white/12 bg-[#111315] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="VISUAL EXPERIMENT · 02"
              title="Structure, rhythm, and real-time light."
              description="Our technical direction extends beyond flat grids into procedural geometry — demonstrating how kinetic forms respond naturally to pointer input and scroll momentum."
            />

            <div className="mt-8 space-y-3 border-t border-white/12 pt-6 text-xs uppercase tracking-[0.16em] text-[#969A9E]">
              <p>
                <span className="text-[#FF613F]">01 /</span> 24 Instanced Architectural Louvers
              </p>
              <p>
                <span className="text-[#FF613F]">02 /</span> Scroll-Linked Phase Oscillation
              </p>
              <p>
                <span className="text-[#FF613F]">03 /</span> Optical Signal-Orange Refractive Disc
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-white/12 bg-[#191C20]">
              <SceneCanvas
                fallbackTitle="Northstar Kinetic Strata Experiment"
                fallbackTone="dark"
                camera={{ position: [0, 0.25, 4.9], fov: 36 }}
                compact={compact}
                className={compact ? 'h-[300px] w-full' : 'h-[400px] w-full lg:h-[460px]'}
              >
                <KineticFormScene
                  compact={compact}
                  reducedMotion={Boolean(shouldReduce)}
                  scrollProgress={scrollProgress}
                />
              </SceneCanvas>

              <div className="pointer-events-none flex items-center justify-between border-t border-white/10 bg-[#14171A] px-4 py-2.5 text-[10.5px] uppercase tracking-[0.18em] text-[#969A9E]">
                <span>Kinetic Wave Apparatus</span>
                <span>Move pointer or drag to inspect</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
