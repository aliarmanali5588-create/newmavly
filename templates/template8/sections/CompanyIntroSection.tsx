import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MERIDIAN_BOARDROOM_IMG } from '../data/corporateData';
import { SectionHeading } from '../components/SectionHeading';

export interface CompanyIntroSectionProps {
  onOpenAbout: () => void;
}

export const CompanyIntroSection: React.FC<CompanyIntroSectionProps> = ({
  onOpenAbout,
}) => {
  return (
    <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Corporate Advisory Firm"
              title="Structured counsel for organizations navigating consequential inflection points."
              description="In complex operating environments, clarity outperforms volume. Meridian Partners brings analytical rigor, senior principal ownership, and cross-functional discipline to boards, chief executives, and operating leaders."
            />

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#172B3A]/12 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#172B3A]">
                  Independent Perspective
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#54606A]">
                  Unconflicted strategic guidance focused strictly on durable capital efficiency and operating health.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#172B3A]">
                  Floor-to-Board Continuity
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#54606A]">
                  Strategies built alongside plant managers, commercial directors, and finance leaders so adoption holds.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenAbout}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5276D8] transition-colors hover:text-[#172B3A]"
            >
              <span>About Meridian Partners</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#172B3A]/12 bg-[#F7F7F3] p-3">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E8EB]">
                <img
                  src={MERIDIAN_BOARDROOM_IMG}
                  alt="Senior executives collaborating inside a glass-walled architectural conference room"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 px-1 text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
                Fictional Corporate Showcase · Executive Alignment Practice
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
