import React from 'react';
import {
  MERIDIAN_HQ_IMG,
  MERIDIAN_VALUES,
} from '../data/corporateData';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';

export interface ApproachSectionProps {
  onOpenLeadership: () => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({
  onOpenLeadership,
}) => {
  return (
    <section className="border-b border-[#172B3A]/12 bg-[#172B3A] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="border border-[#FFFFFF]/15 bg-[#101E29] p-3">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={MERIDIAN_HQ_IMG}
                  alt="Meridian Partners architectural concrete and glass headquarters atrium"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 px-1 text-[11px] uppercase tracking-[0.14em] text-[#E5E8EB]/65">
                Architectural Clarity · Demonstration Firm Principle
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Company Approach"
              title="Built around accountability, analytical transparency, and executive focus."
              light
            />

            <div className="mt-8 space-y-5 border-t border-[#FFFFFF]/15 pt-6">
              {MERIDIAN_VALUES.map((val) => (
                <div
                  key={val.number}
                  className="grid grid-cols-1 gap-2 border-b border-[#FFFFFF]/12 pb-5 sm:grid-cols-12"
                >
                  <span className="t8-tabular text-xs font-semibold tracking-[0.16em] text-[#E8EEF9] sm:col-span-2">
                    {val.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="t8-display text-lg font-semibold text-[#FFFFFF]">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E5E8EB]/80">
                      {val.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="light" size="md" onClick={onOpenLeadership}>
                Meet Our Leadership Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
