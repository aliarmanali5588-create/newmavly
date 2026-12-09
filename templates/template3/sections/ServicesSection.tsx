import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import {
  MONOGRAPH_SERVICES,
  type MonographPageRoute,
} from '../data/monographData';

interface ServicesSectionProps {
  onNavigateRoute: (route: MonographPageRoute) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigateRoute,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<string>('01');

  return (
    <section
      id="services"
      className="border-t border-[rgba(17,17,17,0.14)] bg-[#F4F1EA] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="WHAT WE DO"
              title="Creative thinking, translated into form."
            />
          </div>
          <p className="text-[14.5px] leading-[1.68] text-[#77746D] lg:col-span-4">
            Six interconnected disciplines spanning brand architecture, digital systems, and experimental 3D motion.
          </p>
        </div>

        {/* Editorial Horizontal Index List (Not feature card clones) */}
        <div className="divide-y divide-[rgba(17,17,17,0.14)] border-t border-b border-[rgba(17,17,17,0.14)]">
          {MONOGRAPH_SERVICES.map((service, idx) => {
            const isSelected = activeIndex === service.index;
            return (
              <motion.div
                key={service.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: EASE_EDITORIAL,
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(service.index)}
                  onDoubleClick={() => onNavigateRoute('contact')}
                  className={`grid w-full cursor-pointer grid-cols-1 items-center gap-4 px-2 py-7 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] md:grid-cols-12 ${
                    isSelected ? 'bg-[#FBFAF7]' : 'hover:bg-[#FBFAF7]/70'
                  }`}
                >
                  <div className="flex items-center gap-5 md:col-span-5">
                    <span
                      className={`t3-mono text-[12px] tabular-nums transition-colors ${
                        isSelected
                          ? 'bg-[#C6E56B] px-1.5 py-0.5 font-semibold text-[#111111]'
                          : 'text-[#77746D]'
                      }`}
                    >
                      {service.index}
                    </span>
                    <h3 className="t3-editorial text-[26px] font-medium leading-[1.1] text-[#111111] sm:text-[30px]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-[14px] leading-[1.65] text-[#77746D] md:col-span-6">
                    {service.description}
                  </p>

                  <div className="flex justify-start md:col-span-1 md:justify-end">
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigateRoute('contact');
                      }}
                      className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                        isSelected
                          ? 'border-[#111111] bg-[#111111] text-[#C6E56B]'
                          : 'border-[rgba(17,17,17,0.18)] text-[#111111]'
                      }`}
                      aria-label={`Inquire about ${service.title}`}
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
