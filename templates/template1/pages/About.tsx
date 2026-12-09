import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { ContactCTA } from '../sections/ContactCTA';
import {
  ATELIER_IMAGES,
  DESIGN_PROCESS_STEPS,
  STUDIO_TEAM,
  type AtelierPageKey,
} from '../data/atelierData';

interface AboutPageProps {
  onNavigatePage: (page: AtelierPageKey) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const About: React.FC<AboutPageProps> = ({ onNavigatePage }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      {/* 1. About Hero */}
      <section className="bg-[#F6F4EF] pb-16 pt-12 sm:pb-24 sm:pt-20">
        <ResponsiveContainer>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="max-w-4xl"
          >
            <p className="t1-eyebrow mb-4">ABOUT ATELIER NORD</p>
            <h1 className="t1-serif text-[clamp(2.6rem,5vw,4.3rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#20231F]">
              Designing with intention.
            </h1>
            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.75] text-[#20231F]/80">
              Founded in Copenhagen and Oslo in 2016, Atelier Nord is an architectural practice devoted to quiet proportion, natural daylight, and spaces that grow calmer with age.
            </p>
          </motion.div>

          <div className="mt-12">
            <ImageReveal
              src={ATELIER_IMAGES.philosophySpace}
              alt="Atelier Nord Copenhagen studio bathed in clerestory daylight"
              aspectClassName="aspect-[16/9]"
              priority
              caption="Bredgade Studio, Copenhagen — architectural model archive and drawing workshop."
            />
          </div>
        </ResponsiveContainer>
      </section>

      {/* 2. Studio Introduction & Philosophy */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-20 sm:py-28">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="STUDIO PHILOSOPHY"
                title="Calm permanence over passing spectacle."
              />
            </div>

            <div className="space-y-6 text-[15.5px] leading-[1.8] text-[#20231F]/82 lg:col-span-7">
              <p>
                We begin every commission with restraint. Before proposing walls or roof planes, we listen to the topography of the site: the low winter angle of Scandinavian sun, coastal winds, surrounding woodland, and the quiet rhythms of the people who will inhabit the rooms.
              </p>
              <p>
                Rather than layering decorative ornament, we focus on clear structural grids, calibrated room thresholds, and honest material encounters—stone meeting timber, lime plaster catching morning light, and frameless glass dissolving boundaries into nature.
              </p>

              <div className="grid grid-cols-1 gap-6 border-t border-[#C1B8A9]/55 pt-8 sm:grid-cols-3">
                <div>
                  <p className="t1-serif text-[28px] text-[#20231F]">08 Years</p>
                  <p className="mt-1 text-[12.5px] text-[#8B8478]">
                    Independent architectural practice
                  </p>
                </div>
                <div>
                  <p className="t1-serif text-[28px] text-[#20231F]">34 Built</p>
                  <p className="mt-1 text-[12.5px] text-[#8B8478]">
                    Residential &amp; cultural works
                  </p>
                </div>
                <div>
                  <p className="t1-serif text-[28px] text-[#20231F]">2 Studios</p>
                  <p className="mt-1 text-[12.5px] text-[#8B8478]">
                    Copenhagen &amp; Oslo workshops
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* 3. Design Approach */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-28">
        <ResponsiveContainer>
          <SectionHeading
            eyebrow="DESIGN APPROACH"
            title="From landscape reading to architectural joinery."
            subtitle="Each project progresses through four measured stages of observation, modeling, material calibration, and site stewardship."
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {DESIGN_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between border-t border-[#C1B8A9]/75 pt-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-[12px] text-[#8B8478]">
                    <span className="tabular-nums font-medium text-[#20231F]">
                      {item.step}
                    </span>
                    <span>{item.duration}</span>
                  </div>
                  <h3 className="mt-4 t1-serif text-[24px] leading-[1.2] text-[#20231F]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#20231F]/78">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ResponsiveContainer>
      </section>

      {/* 4. Material & Craft */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-20 sm:py-28">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <ImageReveal
                src={ATELIER_IMAGES.materialTextures}
                alt="Curated architectural board of travertine, limestone, oak, fluted glass, and bronze"
                aspectClassName="aspect-square"
                caption="Physical material test box prepared for every new commission."
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="MATERIAL & CRAFT"
                title="Natural stone, timber, and quiet human touch."
              />
              <p className="text-[15px] leading-[1.78] text-[#20231F]/80">
                We collaborate closely with quarry masters, Nordic timber mills, lime-plaster artisans, and bronze fabricators. Every detail is drawn at 1:1 scale so concealed shadow gaps, window sills, and door pulls carry the same calm precision as the overarching roof plane.
              </p>
              <p className="text-[15px] leading-[1.78] text-[#20231F]/80">
                Our material palette is intentionally restrained—honoring travertine, limestone, quarter-sawn European oak, low-iron glass, and site-cast concrete that weather naturally without synthetic coatings.
              </p>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* 5. Team Presentation (Clearly Illustrative) */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-28">
        <ResponsiveContainer>
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="LEADERSHIP"
              title="Architects & craftspeople."
            />
            <p className="text-[12px] tracking-[0.08em] uppercase text-[#8B8478]">
              Illustrative Studio Leadership
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {STUDIO_TEAM.map((member) => (
              <div
                key={member.name}
                className="border-t border-[#C1B8A9]/75 pt-6"
              >
                <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#8B8478]">
                  {member.location}
                </p>
                <h3 className="mt-2 t1-serif text-[26px] font-normal text-[#20231F]">
                  {member.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#38483D]">
                  {member.role}
                </p>
                <p className="mt-4 text-[14px] leading-[1.7] text-[#20231F]/78">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </ResponsiveContainer>
      </section>

      <ContactCTA onNavigatePage={onNavigatePage} />
    </div>
  );
};

export default About;
