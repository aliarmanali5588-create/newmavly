import React from 'react';
import { ArrowRight } from 'lucide-react';
import studioImg from '../../../src/assets/images/northstar_studio_space_1796800503878.jpg';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { Button } from '../components/Button';

export interface StudioSectionProps {
  onOpenAbout: () => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({ onOpenAbout }) => {
  return (
    <section className="border-b border-[#111315]/12 bg-[#E6E3DC] py-16 text-[#181A1C] sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="THE STUDIO DIFFERENCE"
              title="Built on clarity. Driven by curiosity."
              surface="light"
            />
            <p className="mt-5 text-base leading-relaxed text-[#2D3136]">
              We work in focused senior teams where art directors, 3D technologists, and interactive developers share the same studio table — avoiding handoff dilution between deck concepts and shipped digital experiences.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#111315]/14 pt-6 text-xs uppercase tracking-[0.15em] text-[#44484D] min-[400px]:grid-cols-2 sm:gap-6">
              <div className="min-w-0">
                <span className="block font-semibold text-[#181A1C]">
                  Design + Code Unified
                </span>
                <span className="mt-1 block normal-case tracking-normal text-[#5A5E63]">
                  Direct prototypes tested early in real browsers.
                </span>
              </div>
              <div className="min-w-0">
                <span className="block font-semibold text-[#181A1C]">
                  Selective Focus
                </span>
                <span className="mt-1 block normal-case tracking-normal text-[#5A5E63]">
                  Small, dedicated creative collaborations.
                </span>
              </div>
            </div>
            <div className="mt-8">
              <Button variant="light-primary" size="md" onClick={onOpenAbout}>
                <span>Explore About Northstar</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal
              src={studioImg}
              alt="Northstar Studio workspace with concrete architecture, oak worktable, and architectural study models"
              aspectClass="aspect-[16/9]"
              darkFrame={false}
              caption="Studio worktable & material model archive — conceptual showcase"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
