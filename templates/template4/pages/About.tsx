import React from 'react';
import { EDITORIAL_FEATURE_IMAGE } from '../data/collections';
import cleanserImg from '../../../src/assets/images/maison_botanical_cleanse_1796800161399.jpg';
import { ImageReveal } from '../components/ImageReveal';
import { ContactCTA } from '../sections/ContactCTA';

export interface AboutProps {
  onShopNow: () => void;
  onContactCare: () => void;
}

const MATERIAL_PILLARS = [
  {
    code: '01',
    title: 'UV-Filtering Flint & Amber Glass',
    copy: 'Dense mineral glass slows photo-oxidation of cold-pressed seed oils without opaque plastic dyes.',
  },
  {
    code: '02',
    title: 'Turned Ceramic Refill Pods',
    copy: 'Both Daily Veil Moisturizer and Élan Renewal Serum accept interchangeable inner pods engineered for minimal material turnover.',
  },
  {
    code: '03',
    title: 'Uncoated Cotton-Linen Cartons',
    copy: 'Foil-free debossed paper sleeves milled from post-agricultural cotton linters.',
  },
];

export const About: React.FC<AboutProps> = ({ onShopNow, onContactCare }) => {
  return (
    <div className="bg-[#F5F0E8]">
      {/* Hero */}
      <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#928575]">
            Maison Philosophy
          </p>
          <h1 className="t4-serif mt-4 text-4xl leading-[1.06] font-normal text-[#30251F] sm:text-5xl lg:text-6xl">
            An appreciation for the considered.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#554B43] sm:text-base">
            Founded between Montreal and Paris as a quiet botanical formulation house, Maison Élan treats skin care as architectural craft: fewer bottles, calm textures, and vessels built to endure beside natural stone.
          </p>
        </div>
      </section>

      {/* Dual Editorial Spread */}
      <section className="border-b border-[#30251F]/12 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageReveal
                src={EDITORIAL_FEATURE_IMAGE}
                alt="Maison Élan frosted glass serum and ceramic moisturizer arranged on limestone"
                aspectClass="aspect-[4/3]"
                caption="Atelier Packaging Study — Spring 2025"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#928575]">
                Our Founding Premise
              </p>
              <h2 className="t4-serif mt-3 text-3xl text-[#30251F] sm:text-4xl">
                Clarity emerges when noise steps aside.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#554B43]">
                Modern routines frequently overwhelm the skin surface with incompatible exfoliants and heavy silicones. Rather than promising overnight transformation, our studio focuses on patient consistency: calm washing hydrosols, weightless birch conditioning waters, and unrefined lipid barriers.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#554B43]">
                Each formula is evaluated primarily by texture weight, seasonal adaptability, and sensory quietude.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Material & Packaging Philosophy */}
      <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#928575]">
                Materials & Vessels
              </p>
              <h2 className="t4-serif mt-3 text-3xl text-[#30251F] sm:text-4xl">
                Tactile objects meant for permanence.
              </h2>
              <div className="mt-8 space-y-6">
                {MATERIAL_PILLARS.map((item) => (
                  <div
                    key={item.code}
                    className="border-t border-[#30251F]/12 pt-4"
                  >
                    <span className="t4-tabular text-[11px] uppercase tracking-[0.18em] text-[#928575]">
                      {item.code}
                    </span>
                    <h3 className="t4-serif mt-1.5 text-2xl text-[#30251F]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#554B43]">
                      {item.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal
                src={cleanserImg}
                alt="Botanical Cleanse smoked mineral glass pump beside travertine stone basin"
                aspectClass="aspect-[4/3]"
                caption="Smoked mineral pump vessel beside olive branch"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA onShopNow={onShopNow} onContactCare={onContactCare} />
    </div>
  );
};
