import React from 'react';
import {
  NORTHSTAR_CAPABILITIES,
  NORTHSTAR_PROCESS,
} from '../data/services';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { AbstractGeometryScene } from '../scenes/AbstractGeometryScene';
import { Button } from '../components/Button';
import { ContactCTA } from '../sections/ContactCTA';

export interface ServicesProps {
  compact?: boolean;
  onStartInquiry: () => void;
  onExploreWork: () => void;
}

export const Services: React.FC<ServicesProps> = ({
  compact = false,
  onStartInquiry,
  onExploreWork,
}) => {
  return (
    <div className="bg-[#111315] text-[#F4F2ED]">
      {/* Services Hero + 3D Geometry Study */}
      <section className="border-b border-white/12 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#969A9E]">
                <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
                <span>CAPABILITIES & PRACTICE</span>
              </p>
              <h1 className="t5-display mt-4 text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F4F2ED] sm:text-6xl">
                Six disciplines operating around one conviction.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#969A9E]">
                From positioning and verbal voice through WebGL graphics and responsive React development — structured so design ambition survives production.
              </p>
              <div className="mt-8">
                <Button variant="accent" size="lg" onClick={onStartInquiry}>
                  Discuss a Project Scope
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/12 bg-[#191C20]">
                <SceneCanvas
                  fallbackTitle="Northstar Structural Study"
                  fallbackTone="dark"
                  camera={{ position: [0, 0.2, 4.1], fov: 36 }}
                  compact={compact}
                  className="h-[300px] w-full sm:h-[340px]"
                >
                  <AbstractGeometryScene compact={compact} />
                </SceneCanvas>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Dark / Warm White Full Discipline Presentations */}
      <section>
        {NORTHSTAR_CAPABILITIES.map((cap, idx) => {
          const isLight = idx % 2 === 0;
          return (
            <div
              key={cap.number}
              className={`border-b py-14 sm:py-20 ${
                isLight
                  ? 'border-[#111315]/12 bg-[#F3F1EB] text-[#181A1C]'
                  : 'border-white/12 bg-[#191C20] text-[#F4F2ED]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-6 sm:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <span className="t5-tabular text-xs font-bold tracking-[0.2em] text-[#FF613F]">
                      DISCIPLINE {cap.number}
                    </span>
                    <h2
                      className={`t5-display mt-3 text-3xl font-bold sm:text-4xl ${
                        isLight ? 'text-[#181A1C]' : 'text-[#F4F2ED]'
                      }`}
                    >
                      {cap.name}
                    </h2>
                  </div>

                  <div className="lg:col-span-5">
                    <p
                      className={`text-base font-medium leading-relaxed ${
                        isLight ? 'text-[#181A1C]' : 'text-[#F4F2ED]'
                      }`}
                    >
                      {cap.summary}
                    </p>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isLight ? 'text-[#44484D]' : 'text-[#969A9E]'
                      }`}
                    >
                      {cap.detail}
                    </p>
                  </div>

                  <div className="lg:col-span-3 lg:text-right">
                    <p
                      className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                        isLight ? 'text-[#5A5E63]' : 'text-[#969A9E]'
                      }`}
                    >
                      Core Focus
                    </p>
                    <ul className="mt-3 space-y-2 text-xs font-medium uppercase tracking-[0.14em]">
                      {cap.tags.map((tag) => (
                        <li
                          key={tag}
                          className={
                            isLight ? 'text-[#181A1C]' : 'text-[#E6E3DC]'
                          }
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Working Process Summary */}
      <section className="border-b border-white/12 bg-[#111315] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF613F]">
            Working Cadence
          </p>
          <h2 className="t5-display mt-3 text-3xl font-bold text-[#F4F2ED] sm:text-4xl">
            How engagements move from inquiry to launch.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NORTHSTAR_PROCESS.map((stage) => (
              <div
                key={stage.stage}
                className="border border-white/12 bg-[#191C20] p-6"
              >
                <span className="t5-tabular text-xs font-bold tracking-[0.18em] text-[#FF613F]">
                  {stage.stage}
                </span>
                <h3 className="t5-display mt-2.5 text-xl font-bold text-[#F4F2ED]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#969A9E]">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        onStartConversation={onStartInquiry}
        onExploreWork={onExploreWork}
      />
    </div>
  );
};
