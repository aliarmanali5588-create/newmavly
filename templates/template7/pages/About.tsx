import React from 'react';
import {
  AETHER_ARCH_PLAN_SVG,
  AETHER_MATERIALS_SVG,
} from '../data/resortData';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { SecondaryScene } from '../scenes/SecondaryScene';
import { BookingCTASection } from '../sections/BookingCTASection';

export interface AboutProps {
  compact?: boolean;
  onBookStay: () => void;
  onContact: () => void;
}

const SUSTAINABILITY_PRACTICES = [
  {
    index: '01',
    title: 'Geothermal Closed-Loop Heating',
    summary:
      'In this demonstration narrative, hydronic stone floors and mineral soaking basins draw low-impact heat from deep bedrock thermal loops rather than fossil boilers.',
  },
  {
    index: '02',
    title: 'Locally Quarried Stone & Kiln Timber',
    summary:
      'Structural retaining walls use dry-fitted regional limestone while cedar louver screens are harvested from certified slow-growth forestry cooperatives.',
  },
  {
    index: '03',
    title: 'Zero Single-Use Plastics & Silent Grounds',
    summary:
      'Guest toiletries arrive in refillable stoneware flasks, and resort maintenance vehicles run strictly on quiet electric utility drives.',
  },
];

export const About: React.FC<AboutProps> = ({
  compact = false,
  onBookStay,
  onContact,
}) => {
  return (
    <div className="bg-[#E9E1D3]">
      {/* Opening Essay Header */}
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#697A64]">
            Our Story & Architectural Ethos
          </p>
          <h1
            className="t7-serif mt-3 text-4xl font-normal text-[#303C32] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Hospitality stripped back to timber warmth, quiet air, and natural stone.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
            Aether Stay was imagined as an antidote to hurried destination resorts—an intimate fourteen-suite mountain retreat where architecture serves merely to frame pine shadow, morning mist, and restorative stillness.
          </p>
        </div>
      </section>

      {/* Architectural Vision + 3D Thermal Basin Study */}
      <section className="border-b border-[#303C32]/14 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                Materials & Design Approach
              </p>
              <h2 className="t7-serif mt-2.5 text-3xl text-[#303C32] sm:text-4xl">
                Tactile honesty across stone, oak, and unbleached linen.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4C5048]">
                Every surface inside Aether Stay invites bare feet and quiet touch: honed warm travertine slabs retain solar warmth through dusk, while brushed European oak joinery softens acoustic echo so rain and wind outside remain gently audible.
              </p>

              <div className="mt-8 border border-[#303C32]/14 bg-[#F8F6F0] p-3">
                <img
                  src={AETHER_MATERIALS_SVG}
                  alt="Material palette featuring honed limestone, kiln cedar, sage linen, and forest slate"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="block w-full"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="overflow-hidden border border-[#303C32]/14 bg-[#F8F6F0]">
                <SceneCanvas
                  fallbackTitle="Limestone Thermal Soaking Basin 3D"
                  fallbackTone="light"
                  camera={{ position: [0, 0.85, 3.3], fov: 36 }}
                  compact={compact}
                  className="h-[280px] w-full sm:h-[320px]"
                >
                  <SecondaryScene compact={compact} />
                </SceneCanvas>
                <div className="flex items-center justify-between border-t border-[#303C32]/12 px-5 py-3 text-[10.5px] uppercase tracking-[0.16em] text-[#777970]">
                  <span>3D Courtyards & Thermal Basin</span>
                  <span>Drag to Rotate</span>
                </div>
              </div>

              <div className="border border-[#303C32]/14 bg-[#F8F6F0] p-3">
                <img
                  src={AETHER_ARCH_PLAN_SVG}
                  alt="Architectural pavilion floorplan and terrace study"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="block w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fictional Sustainability Commitments */}
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
              Stewardship Commitments (Illustrative Sample)
            </p>
            <h2 className="t7-serif mt-2.5 text-3xl text-[#303C32] sm:text-4xl">
              Leaving the ridgeline quieter than we found it.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {SUSTAINABILITY_PRACTICES.map((item) => (
              <div
                key={item.index}
                className="border-t border-[#303C32]/20 pt-5"
              >
                <span className="t7-tabular text-xs font-medium tracking-[0.18em] text-[#697A64]">
                  {item.index}
                </span>
                <h3 className="t7-serif mt-2 text-2xl text-[#303C32]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5048]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTASection
        onBookStay={onBookStay}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default About;
