import React, { useMemo } from 'react';
import {
  GALLERY_CATEGORIES,
  SAFFRON_GALLERY,
  type GalleryCategory,
} from '../data/restaurantData';
import { GalleryItem } from '../components/GalleryItem';
import { ReservationCTASection } from '../sections/ReservationCTASection';

export interface GalleryProps {
  selectedCategory: GalleryCategory;
  onSelectCategory: (cat: GalleryCategory) => void;
  onReserveTable: () => void;
  onContact: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({
  selectedCategory,
  onSelectCategory,
  onReserveTable,
  onContact,
}) => {
  const photos = useMemo(() => {
    if (selectedCategory === 'All') return SAFFRON_GALLERY;
    return SAFFRON_GALLERY.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#F5F1E8]">
      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
            Visual Journal
          </p>
          <h1 className="t6-serif mt-3 text-4xl font-normal text-[#343B2B] sm:text-5xl">
            Plates, Plaster & Afternoon Light
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#55564C] sm:text-base">
            Studies from the Saffron Table dining room, stoneware kiln firings, seasonal pass pours, and late-harvest menu plates.
          </p>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter visual journal gallery"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`border px-4 py-2 text-xs uppercase tracking-[0.15em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'border-[#343B2B] bg-[#343B2B] text-[#FFFCF5]'
                      : 'border-[#343B2B]/20 bg-[#F5F1E8]/60 text-[#343B2B] hover:border-[#343B2B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="mb-6 flex items-center justify-between border-b border-[#343B2B]/12 pb-3 text-[11px] uppercase tracking-[0.18em] text-[#77766B]">
          <span>Collection · {selectedCategory}</span>
          <span className="t6-tabular">{photos.length} Studies</span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <GalleryItem key={photo.id} photo={photo} index={idx} />
          ))}
        </div>
      </section>

      <ReservationCTASection
        onReserveTable={onReserveTable}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default Gallery;
