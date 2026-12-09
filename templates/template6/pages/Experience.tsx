import React from 'react';
import { SAFFRON_EXPERIENCES } from '../data/restaurantData';
import { ExperienceCard } from '../components/ExperienceCard';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SecondaryScene } from '../scenes/SecondaryScene';
import { ReservationCTASection } from '../sections/ReservationCTASection';
import { Button } from '../components/Button';

export interface ExperienceProps {
  compact?: boolean;
  onReserveTable: () => void;
  onContact: () => void;
}

const SEASONAL_PILLARS = [
  {
    number: 'I',
    title: 'Private Dining & Salons',
    body: 'Hosted around a single fourteen-seat walnut table in the Olive Salon with dedicated sommelier service and printed keepsake menus.',
  },
  {
    number: 'II',
    title: "The Chef's Hearth Counter",
    body: 'Four to six seats overlooking the copper pass where broths are finished tableside and dishes are handed directly by the culinary team.',
  },
  {
    number: 'III',
    title: 'Milestone & Harvest Gatherings',
    body: 'Custom zero-proof botanical pairings, orchard floral installations, and unhurried multi-course pacing tailored to intimate celebrations.',
  },
];

export const Experience: React.FC<ExperienceProps> = ({
  compact = false,
  onReserveTable,
  onContact,
}) => {
  return (
    <div className="bg-[#F5F1E8]">
      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
            Hospitality & Atmosphere
          </p>
          <h1
            className="t6-serif mt-3 text-4xl font-normal text-[#343B2B] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Three ways to gather around the seasonal table.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55564C]">
            Whether seated beneath limewashed timber beams in the main dining room, conversing beside the hearth counter, or hosting a private harvest dinner, every room prioritizes warmth and calm pacing.
          </p>
        </div>
      </section>

      <section className="border-b border-[#343B2B]/14 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {SAFFRON_EXPERIENCES.map((item) => (
              <ExperienceCard
                key={item.id}
                experience={item}
                onInquire={onReserveTable}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
                Craft & Vessel Service
              </p>
              <h2 className="t6-serif mt-3 text-3xl text-[#343B2B] sm:text-4xl">
                Hand-thrown stoneware for tableside ritual.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#55564C]">
                Courses arrive accompanied by warmed stoneware pitchers of saffron consommé, cold-pressed olive leaf oil, and seasonal botanical infusions poured directly at your table.
              </p>

              <div className="mt-8 space-y-6">
                {SEASONAL_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="border-t border-[#343B2B]/14 pt-4"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="t6-tabular text-[11px] uppercase tracking-[0.18em] text-[#B96F50]">
                        {pillar.number}
                      </span>
                      <h3 className="t6-serif text-xl text-[#343B2B]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#55564C]">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="primary" size="md" onClick={onReserveTable}>
                  Reserve Dining Room
                </Button>
                <Button variant="secondary" size="md" onClick={onContact}>
                  Private Event Inquiry
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#343B2B]/14 bg-[#EAE4D8]">
                <SceneCanvas
                  fallbackTitle="Ceramic Service Vessels 3D"
                  fallbackTone="light"
                  camera={{ position: [0, 0.7, 3.6], fov: 36 }}
                  compact={compact}
                  className="h-[340px] w-full sm:h-[420px]"
                >
                  <SecondaryScene compact={compact} />
                </SceneCanvas>
                <div className="flex items-center justify-between border-t border-[#343B2B]/12 bg-[#FFFCF5] px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
                  <span>3D Tableware Study</span>
                  <span>Drag to Rotate Vessels</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReservationCTASection
        onReserveTable={onReserveTable}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default Experience;
