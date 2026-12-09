import React, { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SceneFallback } from '../../shared/SceneFallback';
import { SectionHeading } from '../components/SectionHeading';
import { TextReveal } from '../components/TextReveal';
import { ImageReveal } from '../components/ImageReveal';
import { CapabilitiesSection } from '../sections/CapabilitiesSection';
import { ContactCTA } from '../sections/ContactCTA';
import {
  MONOGRAPH_CAPABILITIES,
  MONOGRAPH_IMAGES,
  type MonographPageRoute,
} from '../data/monographData';

const LazyAbstractFormScene = lazy(() => import('../scenes/AbstractFormScene'));

interface AboutProps {
  compact?: boolean;
  onNavigateRoute: (route: MonographPageRoute) => void;
}

const STUDIO_ROLES = [
  {
    role: 'Creative Direction',
    focus: 'Editorial framing, visual tension, and art direction across identities and publications.',
    studioBase: 'Zurich (Illustrative)',
  },
  {
    role: 'Typographic Systems',
    focus: 'Modular editorial grids, high-contrast serif display craft, and technical metadata legibility.',
    studioBase: 'Copenhagen (Illustrative)',
  },
  {
    role: 'Interactive & 3D Architecture',
    focus: 'Real-time sculptural WebGL compositions paired smoothly with quiet Motion choreography.',
    studioBase: 'Remote / Distributed (Illustrative)',
  },
] as const;

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const About: React.FC<AboutProps> = ({
  compact = false,
  onNavigateRoute,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <>
      {/* 1. About Hero */}
      <section className="border-b border-[rgba(17,17,17,0.14)] bg-[#F4F1EA] pb-20 pt-12 sm:pb-28 sm:pt-20">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="t3-eyebrow mb-4 text-[#77746D]">ABOUT MONOGRAPH</p>
              <TextReveal
                as="h1"
                text="An independent practice in creative exploration."
                className="t3-editorial text-[clamp(2.65rem,5.4vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#111111]"
              />
            </div>

            <div className="lg:col-span-4">
              <p className="text-[15.5px] leading-[1.72] text-[#77746D]">
                Founded as a quiet counterpoint to disposable trend design—uniting editorial permanence with contemporary interactive craft.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <ImageReveal
              src={MONOGRAPH_IMAGES.atelierSpace}
              alt="Monograph independent design studio interior"
              aspectClass="aspect-[16/9]"
              caption="Studio Working Table — Editorial research archive & tactile proofs (Illustrative)"
              fallbackLabel="Monograph Studio"
            />
          </div>
        </ResponsiveContainer>
      </section>

      {/* 2. Creative Philosophy & 3. Studio Identity (with 3D AbstractFormScene) */}
      <section className="border-b border-[rgba(17,17,17,0.14)] bg-[#111111] py-20 text-[#F4F1EA] sm:py-28">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SectionHeading
                eyebrow="STUDIO IDENTITY & PHILOSOPHY"
                title="Independent thinking. Distinctive forms."
                tone="dark"
              />
              <p className="text-[16px] leading-[1.74] text-[#E7E3DA]">
                We treat every digital platform as a curated monograph rather than a template. Typography establishes architectural weight; color stays disciplined; movement clarifies spatial hierarchy.
              </p>
              <p className="text-[14.5px] leading-[1.72] text-[#E7E3DA]/70">
                By working selectively on cultural, editorial, and design-led commissions, we preserve direct senior authorship from initial sketch to interactive WebGL execution.
              </p>
            </div>

            {/* Distinct 3D Sculptural Composition */}
            <div className="overflow-hidden border border-white/15 bg-[#E7E3DA] lg:col-span-5">
              <div className="h-[300px] w-full sm:h-[340px]">
                <Suspense
                  fallback={
                    <SceneFallback
                      title="Monograph Equilibrium Form"
                      subtitle="Loading 3D Form Study..."
                      tone="light"
                    />
                  }
                >
                  <SceneCanvas
                    fallbackTitle="Monograph Equilibrium Form"
                    fallbackTone="light"
                    className="h-full w-full"
                    compact={compact}
                    shadows={false}
                    camera={{ position: [0.1, 0.2, 3.8], fov: 38 }}
                  >
                    <LazyAbstractFormScene reducedMotion={shouldReduceMotion} />
                  </SceneCanvas>
                </Suspense>
              </div>
              <div className="border-t border-[rgba(17,17,17,0.14)] bg-[#E7E3DA] px-4 py-2.5 t3-mono text-[10.5px] uppercase tracking-[0.14em] text-[#77746D]">
                Spatial Sculpture Study · Equilibrium 02
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* 4. Our Approach */}
      <CapabilitiesSection />

      {/* 5. Creative Capabilities */}
      <section className="border-t border-[rgba(17,17,17,0.14)] bg-[#F4F1EA] py-20 sm:py-24">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="DISCIPLINES"
                title="Creative Capabilities"
                subtitle="Core areas of studio craft applied across selected exploratory commissions."
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {MONOGRAPH_CAPABILITIES.map((cap, idx) => (
                <motion.div
                  key={cap}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: EASE_EDITORIAL,
                  }}
                  className="flex items-center justify-between border border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] px-5 py-4"
                >
                  <span className="text-[15px] font-medium text-[#111111]">
                    {cap}
                  </span>
                  <span className="t3-mono text-[11px] text-[#77746D] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* 6. Team / Studio Presentation */}
      <section className="border-t border-[rgba(17,17,17,0.14)] bg-[#E7E3DA] py-20 sm:py-24">
        <ResponsiveContainer>
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="PRACTICE STRUCTURE · ILLUSTRATIVE"
              title="Multidisciplinary collective."
            />
            <span className="t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]">
              Small by Intention
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDIO_ROLES.map((item) => (
              <div
                key={item.role}
                className="flex flex-col justify-between border border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] p-7"
              >
                <div>
                  <p className="t3-mono text-[11px] uppercase tracking-[0.16em] text-[#77746D]">
                    {item.studioBase}
                  </p>
                  <h3 className="mt-3 t3-editorial text-[26px] font-medium text-[#111111]">
                    {item.role}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.68] text-[#77746D]">
                    {item.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ResponsiveContainer>
      </section>

      {/* 7. Contact CTA */}
      <ContactCTA onNavigateRoute={onNavigateRoute} />
    </>
  );
};

export default About;
