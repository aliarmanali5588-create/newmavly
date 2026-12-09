import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import {
  MONOGRAPH_IMAGES,
  type MonographPageRoute,
} from '../data/monographData';

interface StudioSectionProps {
  onNavigateRoute: (route: MonographPageRoute) => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({
  onNavigateRoute,
}) => {
  return (
    <section className="border-t border-[rgba(17,17,17,0.14)] bg-[#F4F1EA] py-20 sm:py-28">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ImageReveal
              src={MONOGRAPH_IMAGES.atelierSpace}
              alt="Monograph creative studio table with art books and sculptural black ceramics"
              aspectClass="aspect-[4/3]"
              caption="Studio Archive · Research table, paper proofs, and material studies (Illustrative)"
              fallbackLabel="Monograph Practice Studio"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <SectionHeading
              eyebrow="THE PRACTICE"
              title="Small details. Considered outcomes."
            />

            <p className="text-[15.5px] leading-[1.72] text-[#171717]">
              Rather than scaling through layers of account management, Monograph keeps creative direction, typographic architecture, and technical prototyping inside one focused studio conversation.
            </p>
            <p className="text-[14.5px] leading-[1.72] text-[#77746D]">
              We dedicate sustained attention to spacing, motion timing, optical contrast, and interactive poise—ensuring every final artifact feels timeless and deliberate.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigateRoute('about')}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#111111] bg-[#111111] px-5 py-3 text-[13px] font-medium text-[#F4F1EA] transition-colors hover:text-[#C6E56B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>Explore About the Studio</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
