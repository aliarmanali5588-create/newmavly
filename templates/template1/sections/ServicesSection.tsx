import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ARCHITECTURAL_SERVICES, type AtelierPageKey } from '../data/atelierData';

interface ServicesSectionProps {
  onNavigatePage: (page: AtelierPageKey) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const ArchitecturalMark: React.FC<{ index: string }> = ({ index }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className="h-8 w-8 shrink-0 text-[#38483D]"
  >
    {index === '01' && (
      <>
        <rect x="4" y="10" width="28" height="18" stroke="currentColor" strokeWidth="1.2" />
        <line x1="2" y1="10" x2="34" y2="10" stroke="currentColor" strokeWidth="1.2" />
        <line x1="18" y1="10" x2="18" y2="28" stroke="currentColor" strokeWidth="1.2" />
      </>
    )}
    {index === '02' && (
      <>
        <rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 30V15C12 11.6863 14.6863 9 18 9C21.3137 9 24 11.6863 24 15V30" stroke="currentColor" strokeWidth="1.2" />
      </>
    )}
    {index === '03' && (
      <>
        <rect x="5" y="5" width="26" height="26" stroke="currentColor" strokeWidth="1.2" />
        <line x1="5" y1="16" x2="21" y2="16" stroke="currentColor" strokeWidth="1.2" />
        <line x1="21" y1="5" x2="21" y2="24" stroke="currentColor" strokeWidth="1.2" />
      </>
    )}
    {index === '04' && (
      <>
        <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="1.2" />
        <line x1="7" y1="18" x2="29" y2="18" stroke="currentColor" strokeWidth="1.2" />
        <line x1="18" y1="7" x2="18" y2="29" stroke="currentColor" strokeWidth="1.2" />
      </>
    )}
  </svg>
);

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigatePage,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="disciplines"
      className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Thoughtful design, from first sketch to finished space."
          />

          <button
            type="button"
            onClick={() => onNavigatePage('services')}
            className="t1-editorial-link cursor-pointer self-start text-[13.5px] font-medium text-[#20231F] transition-colors duration-200 hover:text-[#38483D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D] md:self-auto"
          >
            <span>Explore Full Disciplines</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
          </button>
        </div>

        <div className="divide-y divide-[#C1B8A9]/65 border-y border-[#C1B8A9]/65">
          {ARCHITECTURAL_SERVICES.map((service, idx) => (
            <motion.div
              key={service.index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: EASE_EDITORIAL,
              }}
              className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center md:py-10"
            >
              <div className="flex items-center gap-5 md:col-span-5">
                <span className="tabular-nums text-[12px] font-medium tracking-[0.14em] text-[#8B8478]">
                  {service.index}
                </span>
                <ArchitecturalMark index={service.index} />
                <h3 className="t1-serif text-[26px] font-normal text-[#20231F] sm:text-[29px]">
                  {service.title}
                </h3>
              </div>

              <p className="text-[14.5px] leading-[1.7] text-[#20231F]/78 md:col-span-5">
                {service.shortDesc}
              </p>

              <div className="flex md:col-span-2 md:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigatePage('services')}
                  className="t1-editorial-link cursor-pointer text-[13px] font-medium text-[#38483D] transition-colors hover:text-[#20231F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
