import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';

export interface StudioIntroductionProps {
  onDiscoverStudio: () => void;
}

export const StudioIntroduction: React.FC<StudioIntroductionProps> = ({
  onDiscoverStudio,
}) => {
  return (
    <section className="border-b border-[#111315]/12 bg-[#F3F1EB] py-16 text-[#181A1C] sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="WHO WE ARE"
              title="We make ideas impossible to ignore."
              surface="light"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#2D3136]">
              Northstar Studio is an independent creative practice working across identity, digital experiences, campaigns and interactive design.
            </p>
            <div className="mt-7">
              <Button
                variant="light-primary"
                size="md"
                onClick={onDiscoverStudio}
              >
                <span>Discover the Studio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Contrast Editorial Rule Bar */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#111315]/14 pt-8 sm:grid-cols-3">
          <div>
            <span className="t5-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#FF613F]">
              01
            </span>
            <p className="mt-2 text-sm font-medium text-[#181A1C]">
              Concept-driven direction built around clear point-of-view.
            </p>
          </div>
          <div>
            <span className="t5-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#FF613F]">
              02
            </span>
            <p className="mt-2 text-sm font-medium text-[#181A1C]">
              Custom 3D art direction, interactive systems, and typographic craft.
            </p>
          </div>
          <div>
            <span className="t5-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#FF613F]">
              03
            </span>
            <p className="mt-2 text-sm font-medium text-[#181A1C]">
              Tightly paired creative direction and production frontend code.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
