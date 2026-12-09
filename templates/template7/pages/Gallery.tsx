import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  AETHER_GALLERY,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type HotelGalleryItem,
} from '../data/resortData';
import { GalleryItem } from '../components/GalleryItem';
import { BookingCTASection } from '../sections/BookingCTASection';

export interface GalleryProps {
  selectedCategory: GalleryCategory;
  onSelectCategory: (cat: GalleryCategory) => void;
  onBookStay: () => void;
  onContact: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({
  selectedCategory,
  onSelectCategory,
  onBookStay,
  onContact,
}) => {
  const [lightboxItem, setLightboxItem] = useState<HotelGalleryItem | null>(null);

  const items = useMemo(() => {
    if (selectedCategory === 'All') return AETHER_GALLERY;
    return AETHER_GALLERY.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = items.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(items[(idx + 1) % items.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = items.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(items[(idx - 1 + items.length) % items.length]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, items]);

  const stepLightbox = (delta: number) => {
    if (!lightboxItem || items.length === 0) return;
    const idx = items.findIndex((i) => i.id === lightboxItem.id);
    const nextIdx = (idx + delta + items.length) % items.length;
    setLightboxItem(items[nextIdx]);
  };

  return (
    <div className="bg-[#E9E1D3]">
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#697A64]">
            Visual Archive
          </p>
          <h1 className="t7-serif mt-3 text-4xl font-normal text-[#303C32] sm:text-5xl">
            Light, Stone & Quiet Horizons
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
            Curated architectural studies across seasons. Select any category to filter, or open an image for full-frame viewing.
          </p>

          <div
            role="tablist"
            aria-label="Filter gallery photographs by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[40px] border px-4 py-2 text-xs uppercase tracking-[0.15em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'border-[#303C32] bg-[#303C32] text-[#F8F6F0]'
                      : 'border-[#303C32]/22 bg-[#E9E1D3]/45 text-[#303C32] hover:border-[#303C32]'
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
        <div className="mb-6 flex items-center justify-between border-b border-[#303C32]/14 pb-3 text-[11px] uppercase tracking-[0.18em] text-[#777970]">
          <span>Collection · {selectedCategory}</span>
          <span className="t7-tabular">{items.length} Frames</span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <GalleryItem
              key={item.id}
              item={item}
              index={idx}
              onSelect={setLightboxItem}
            />
          ))}
        </div>
      </section>

      {/* Accessible Full-Size Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size photograph: ${lightboxItem.title}`}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292C28]/90 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden border border-[#F8F6F0]/20 bg-[#F8F6F0]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#303C32]/14 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0">
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#697A64]">
                  {lightboxItem.category}
                </p>
                <h2 className="t7-serif truncate text-xl text-[#303C32]">
                  {lightboxItem.title}
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous image"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#303C32]/20 text-[#303C32] hover:border-[#303C32]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next image"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#303C32]/20 text-[#303C32] hover:border-[#303C32]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close full-size image viewer"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#303C32] bg-[#303C32] text-[#F8F6F0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[65dvh] overflow-hidden bg-[#292C28]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[65dvh] w-full object-contain"
              />
            </div>

            <div className="border-t border-[#303C32]/14 px-4 py-3 text-xs text-[#545850] sm:px-5">
              {lightboxItem.caption}
            </div>
          </div>
        </div>
      )}

      <BookingCTASection
        onBookStay={onBookStay}
        onContactConcierge={onContact}
      />
    </div>
  );
};

export default Gallery;
