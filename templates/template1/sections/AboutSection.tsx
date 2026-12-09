import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { ATELIER_IMAGES, type AtelierPageKey } from '../data/atelierData';

interface AboutSectionProps {
  onNavigatePage: (page: AtelierPageKey) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigatePage }) => {
  return (
    <section
      id="studio"
      className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="THE STUDIO"
              title="Architecture begins with understanding how people inhabit a space."
            />

            <div className="mt-7 space-y-5 text-[15px] leading-[1.78] text-[#20231F]/80">
              <p>
                Every site carries its own topography, wind, and quiet rhythm of daylight. Before drawing a single elevation, we study how seasons move across the terrain and how daily rituals unfold indoors.
              </p>
              <p>
                Working across private residences, cultural pavilions, and calm interiors, Atelier Nord pairs structural clarity with raw limestone, oak, and mineral plaster that deepen in character over decades.
              </p>
            </div>

            <div className="mt-9 border-t border-[#C1B8A9]/55 pt-6">
              <button
                type="button"
                onClick={() => onNavigatePage('about')}
                className="t1-editorial-link cursor-pointer text-[13.5px] font-medium text-[#20231F] transition-colors duration-200 hover:text-[#38483D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
              >
                <span>Read Studio Monograph</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal
              src={ATELIER_IMAGES.philosophySpace}
              alt="Sunlit Atelier Nord studio interior with tall plaster walls and oak worktable"
              aspectClassName="aspect-[16/10.5]"
              caption="Copenhagen Studio — natural clerestory daylight crossing honed limestone floors and oak benches."
            />
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
