import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { HeroScene } from '../scenes/HeroScene';
import { Button } from '../components/Button';
import { TextReveal } from '../components/TextReveal';

export interface HeroProps {
  compact?: boolean;
  onExploreWork: () => void;
  onContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  compact = false,
  onExploreWork,
  onContact,
}) => {
  const shouldReduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(latest);
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/12 bg-[#111315]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-20">
        <div
          className={`grid items-center gap-10 ${
            compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-12'
          }`}
        >
          {/* Left Asymmetric Typographic Lead */}
          <div className={compact ? 'order-2' : 'order-2 lg:order-1 lg:col-span-6'}>
            <motion.p
              initial={shouldReduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#969A9E]"
            >
              <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
              <span>INDEPENDENT CREATIVE STUDIO</span>
            </motion.p>

            <h1 className="t5-display mt-5 text-4xl leading-[0.96] font-extrabold tracking-[-0.03em] text-[#F4F2ED] sm:text-5xl lg:text-[4.25rem]">
              <TextReveal delay={0.05}>MAKE YOUR</TextReveal>
              <TextReveal delay={0.12}>NEXT MOVE</TextReveal>
              <TextReveal delay={0.19}>
                <span className="text-[#FF613F]">UNMISSABLE.</span>
              </TextReveal>
            </h1>

            <motion.p
              initial={shouldReduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#969A9E] sm:text-[17px]"
            >
              We build distinctive identities, digital experiences and creative systems for ambitious brands.
            </motion.p>

            <motion.div
              initial={shouldReduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Button variant="accent" size="lg" onClick={onExploreWork}>
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg" onClick={onContact}>
                Let&apos;s Talk
              </Button>
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[11px] uppercase tracking-[0.18em] text-[#969A9E]">
              <span>Brand Strategy</span>
              <span aria-hidden="true" className="text-[#FF613F]">·</span>
              <span>Digital Experience</span>
              <span aria-hidden="true" className="text-[#FF613F]">·</span>
              <span>Creative Development</span>
            </div>
          </div>

          {/* Right Signature 3D Northstar Sculpture */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className={compact ? 'order-1' : 'order-1 lg:order-2 lg:col-span-6'}
          >
            <div className="relative overflow-hidden border border-white/12 bg-[#16191D]">
              <SceneCanvas
                fallbackTitle="Northstar Sculpture Installation"
                fallbackTone="dark"
                camera={{ position: [0.15, 0.28, 4.35], fov: 38 }}
                compact={compact}
                className={compact ? 'h-[320px] w-full' : 'h-[430px] w-full lg:h-[540px]'}
              >
                <HeroScene
                  interactive
                  compact={compact}
                  reducedMotion={Boolean(shouldReduce)}
                  scrollProgress={scrollProgress}
                />
              </SceneCanvas>

              <div className="pointer-events-none flex items-center justify-between border-t border-white/10 bg-[#191C20]/90 px-4 py-2.5 text-[10.5px] uppercase tracking-[0.18em] text-[#969A9E]">
                <span>Kinetic Sculpture Study No. 01</span>
                <span className="hidden sm:inline">Drag to inspect 3D form</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
