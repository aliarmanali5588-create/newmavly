import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { ContactCTA } from '../sections/ContactCTA';
import {
  ARCHITECTURAL_SERVICES,
  DESIGN_PROCESS_STEPS,
  type AtelierPageKey,
} from '../data/atelierData';

interface ServicesPageProps {
  onNavigatePage: (page: AtelierPageKey) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const Services: React.FC<ServicesPageProps> = ({ onNavigatePage }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      {/* 1. Services Hero */}
      <section className="bg-[#F6F4EF] pb-16 pt-12 sm:pb-24 sm:pt-20">
        <ResponsiveContainer>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="max-w-4xl"
          >
            <p className="t1-eyebrow mb-4">SERVICES &amp; DISCIPLINES</p>
            <h1 className="t1-serif text-[clamp(2.6rem,5vw,4.3rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#20231F]">
              Architecture as spatial clarity.
            </h1>
            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.75] text-[#20231F]/80">
              We guide residential and cultural commissions from earliest feasibility studies through bespoke interior architecture and site completion—maintaining one quiet design voice throughout.
            </p>
          </motion.div>
        </ResponsiveContainer>
      </section>

      {/* 2. Alternating Architectural Disciplines */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-16 sm:py-24">
        <ResponsiveContainer className="space-y-20 sm:space-y-28">
          {ARCHITECTURAL_SERVICES.map((service, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={service.index}
                className="grid grid-cols-1 items-center gap-10 border-t border-[#C1B8A9]/55 pt-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}
                >
                  <ImageReveal
                    src={service.image}
                    alt={service.imageAlt}
                    aspectClassName="aspect-[4/3]"
                  />
                </div>

                <div
                  className={`space-y-5 lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}
                >
                  <span className="tabular-nums text-[12px] font-medium tracking-[0.16em] text-[#8B8478]">
                    DISCIPLINE {service.index}
                  </span>
                  <h2 className="t1-serif text-[32px] font-normal leading-[1.12] text-[#20231F] sm:text-[38px]">
                    {service.title}
                  </h2>
                  <p className="text-[15px] leading-[1.76] text-[#20231F]/80">
                    {service.fullDesc}
                  </p>

                  <div className="border-t border-[#C1B8A9]/50 pt-5">
                    <p className="t1-eyebrow mb-3">Included Scope</p>
                    <ul className="space-y-2 text-[14px] text-[#20231F]/82">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 bg-[#38483D]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </ResponsiveContainer>
      </section>

      {/* 3. Our Process */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-28">
        <ResponsiveContainer>
          <SectionHeading
            eyebrow="OUR PROCESS"
            title="A measured rhythm from brief to built reality."
          />

          <div className="mt-12 divide-y divide-[#C1B8A9]/65 border-y border-[#C1B8A9]/65">
            {DESIGN_PROCESS_STEPS.map((phase) => (
              <div
                key={phase.step}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <span className="tabular-nums text-[12.5px] font-medium tracking-[0.12em] text-[#8B8478] md:col-span-2">
                  Phase {phase.step}
                </span>
                <h3 className="t1-serif text-[25px] text-[#20231F] md:col-span-4">
                  {phase.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-[#20231F]/80 md:col-span-4">
                  {phase.summary}
                </p>
                <span className="text-[12.5px] text-[#38483D] md:col-span-2 md:text-right">
                  {phase.duration}
                </span>
              </div>
            ))}
          </div>
        </ResponsiveContainer>
      </section>

      {/* 4. Project Approach */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-20 sm:py-24">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="PROJECT APPROACH"
                title="Deliberately selective studio capacity."
              />
            </div>

            <div className="space-y-5 text-[15px] leading-[1.78] text-[#20231F]/80 lg:col-span-7">
              <p>
                Atelier Nord accepts a limited number of commissions each year so founding partners remain directly involved in every drawing, client conversation, and site walk.
              </p>
              <p>
                Whether shaping a coastal residence, an urban courtyard townhouse, or a quiet cultural pavilion, we establish transparent schedules and clear cost alignment from the initial feasibility dialogue.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="t1-editorial-link cursor-pointer text-[13.5px] font-medium text-[#20231F] transition-colors hover:text-[#38483D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
                >
                  <span>Discuss Your Site &amp; Timeline</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
                </button>
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      <ContactCTA onNavigatePage={onNavigatePage} />
    </div>
  );
};

export default Services;
