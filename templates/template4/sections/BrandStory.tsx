import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { EDITORIAL_FEATURE_IMAGE } from '../data/collections';

export interface BrandStoryProps {
  onLearnMore: () => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ onLearnMore }) => {
  return (
    <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ImageReveal
              src={EDITORIAL_FEATURE_IMAGE}
              alt="Maison Élan dropper bottle, stoneware jar, and embossed box on raw travertine"
              aspectClass="aspect-[4/3]"
              caption="Atelier study — Travertine & frosted mineral glass"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="01 · The House"
              title="Restraint as the truest luxury in skincare."
              description="Maison Élan began with an objection to overcrowded vanities and hurried multi-acid routines. Rather than chasing novelty ingredients, our botanical chemists focus on biocompatible lipids, gentle hydrosols, and tactile textures that invite slow, unhurried application."
            />

            <p className="mt-5 text-sm leading-relaxed text-[#554B43]">
              Every vessel is compounded in small numbered runs and bottled in UV-filtering glass or stoneware designed to sit quietly on travertine, wood, or porcelain.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onLearnMore}
                className="t4-link-underline text-[11px] uppercase tracking-[0.18em] text-[#30251F]"
              >
                Read Maison Philosophy
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
