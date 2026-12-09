import React from 'react';
import { AETHER_GALLERY } from '../data/resortData';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';

export interface EditorialPhotographySectionProps {
  onOpenGallery: () => void;
}

export const EditorialPhotographySection: React.FC<
  EditorialPhotographySectionProps
> = ({ onOpenGallery }) => {
  const selection = AETHER_GALLERY.slice(0, 4);

  return (
    <section className="border-b border-[#303C32]/14 bg-[#D5D5CB]/38 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Atmosphere & Light"
            title="Glimpses across seasons, stone thresholds, and morning mist."
          />
          <Button variant="secondary" size="md" onClick={onOpenGallery}>
            Open Visual Gallery
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          <figure className="border border-[#303C32]/14 bg-[#F8F6F0] md:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={selection[2].image}
                alt={selection[2].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-[#303C32]/10 p-4 text-xs text-[#545850]">
              <span className="uppercase tracking-[0.16em] text-[#697A64]">
                {selection[2].category}
              </span>{' '}
              — {selection[2].title}
            </figcaption>
          </figure>

          <figure className="border border-[#303C32]/14 bg-[#F8F6F0] md:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden md:h-[calc(100%-49px)] md:aspect-auto">
              <img
                src={selection[1].image}
                alt={selection[1].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-[#303C32]/10 p-4 text-xs text-[#545850]">
              <span className="uppercase tracking-[0.16em] text-[#697A64]">
                {selection[1].category}
              </span>{' '}
              — {selection[1].title}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
