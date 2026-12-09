import React from 'react';
import { AETHER_ARCH_PLAN_SVG, AETHER_ROOMS } from '../data/resortData';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';

export interface ArchitectureSurroundingsSectionProps {
  onOpenAbout: () => void;
}

export const ArchitectureSurroundingsSection: React.FC<
  ArchitectureSurroundingsSectionProps
> = ({ onOpenAbout }) => {
  const horizonVilla = AETHER_ROOMS[2];

  return (
    <section className="border-b border-[#303C32]/14 bg-[#303C32] py-16 text-[#F8F6F0] sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Architecture & Landscape"
              title="Stone quarried nearby. Timber cured slowly. Zero artificial ornament."
              description="Rather than imposing bright glass towers onto the mountainside, every roof plane follows the pitch of surrounding larch ridges while recessed stone retaining walls shelter courtyards from alpine wind."
              light
            />

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#F8F6F0]/15 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D5D5CB]">
                  Passive Thermal Envelope
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#E9E1D3]/85">
                  Deep timber roof overhangs block harsh midday summer glare while welcoming low winter afternoon sun across stone floors.
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D5D5CB]">
                  Unhurried Craftsmanship
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#E9E1D3]/85">
                  Honed limestone slabs, unlacquered bronze hardware, and hand-loomed wool textiles patina gracefully with every season.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Button variant="light" size="md" onClick={onOpenAbout}>
                Explore Design Vision
              </Button>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="border border-[#F8F6F0]/16 bg-[#292C28]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={horizonVilla.heroImage}
                  alt={horizonVilla.heroAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="border border-[#F8F6F0]/16 bg-[#F8F6F0] p-3">
              <img
                src={AETHER_ARCH_PLAN_SVG}
                alt="Architectural elevation study of North Timber Wing and Limestone Basin"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="block w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
