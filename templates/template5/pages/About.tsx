import React from 'react';
import studioImg from '../../../src/assets/images/northstar_studio_space_1796800503878.jpg';
import posterImg from '../../../src/assets/images/northstar_studio_poster_1796800500605.jpg';
import { NORTHSTAR_CAPABILITIES } from '../data/services';
import { ImageReveal } from '../components/ImageReveal';
import { ContactCTA } from '../sections/ContactCTA';

export interface AboutProps {
  onContact: () => void;
  onExploreWork: () => void;
}

const STUDIO_VALUES = [
  {
    number: '01',
    title: 'Conviction Before Ornament',
    copy: 'Every typographic shift, grid offset, and 3D study must sharpen what the project intends to communicate — never serve as filler.',
  },
  {
    number: '02',
    title: 'Craft Across Screen & Code',
    copy: 'Visual direction and frontend runtime are developed side-by-side so motion timing and interactive clarity remain cohesive.',
  },
  {
    number: '03',
    title: 'Deliberate Contrast',
    copy: 'High-contrast charcoal, warm concrete surfaces, and sparing signal-orange inflection point attention where intent actually lives.',
  },
];

export const About: React.FC<AboutProps> = ({ onContact, onExploreWork }) => {
  return (
    <div className="bg-[#111315] text-[#F4F2ED]">
      {/* About Hero */}
      <section className="border-b border-white/12 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#969A9E]">
            <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
            <span>ABOUT NORTHSTAR STUDIO</span>
          </p>
          <h1 className="t5-display mt-4 max-w-4xl text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F4F2ED] sm:text-6xl">
            An independent studio for ambitious ideas.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#969A9E] sm:text-lg">
            Northstar Studio is a speculative contemporary creative agency practice spanning brand architecture, digital systems, art direction, and interactive frontend craft.
          </p>
        </div>
      </section>

      {/* Philosophy + Sculpture Image (Warm White) */}
      <section className="border-b border-[#111315]/12 bg-[#F3F1EB] py-16 text-[#181A1C] sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageReveal
                src={posterImg}
                alt="Northstar matte charcoal and brushed graphite sculptural study with Signal Orange edge"
                aspectClass="aspect-[4/3]"
                darkFrame={false}
                caption="Studio physical study — Charcoal ribbon & signal lacquer"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF613F]">
                Creative Perspective
              </p>
              <h2 className="t5-display mt-3 text-3xl font-bold text-[#181A1C] sm:text-4xl">
                Small senior teams, unfiltered creative dialogue.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2D3136]">
                We resist multi-layered agency bloat. By keeping brand directors, 3D visual technologists, and software engineers in direct working loops, concepts stay focused rather than diluted across committees.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#44484D]">
                Every presentation in this archive illustrates how expressive digital direction balances editorial restraint with kinetic craft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Values & Capabilities Matrix */}
      <section className="border-b border-white/12 bg-[#191C20] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {STUDIO_VALUES.map((val) => (
              <div key={val.number} className="border-t border-white/14 pt-6">
                <span className="t5-tabular text-xs font-bold tracking-[0.2em] text-[#FF613F]">
                  {val.number}
                </span>
                <h3 className="t5-display mt-3 text-2xl font-bold text-[#F4F2ED]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#969A9E]">
                  {val.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-white/12 pt-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#969A9E]">
              Core Disciplines Summary
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {NORTHSTAR_CAPABILITIES.map((cap) => (
                <div
                  key={cap.number}
                  className="border border-white/10 bg-[#111315] p-5"
                >
                  <span className="t5-tabular text-[11px] font-semibold text-[#FF613F]">
                    {cap.number}
                  </span>
                  <h4 className="t5-display mt-1.5 text-lg font-bold text-[#F4F2ED]">
                    {cap.name}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Studio Atmosphere Showcase */}
      <section className="border-b border-white/12 bg-[#111315] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF613F]">
              Studio Environment
            </p>
            <h2 className="t5-display mt-3 text-3xl font-bold text-[#F4F2ED]">
              Built as a working workshop, not a showroom.
            </h2>
          </div>

          <ImageReveal
            src={studioImg}
            alt="Northstar creative workspace with concrete walls, worktable, and spatial models"
            aspectClass="aspect-[16/9]"
            caption="Conceptual studio environment illustration"
          />
        </div>
      </section>

      <ContactCTA
        onStartConversation={onContact}
        onExploreWork={onExploreWork}
      />
    </div>
  );
};
