import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { PROJECT_GALLERY_ITEMS } from '../data/atelierData';

export const ProjectGallery: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeItem =
    lightboxIndex !== null ? PROJECT_GALLERY_ITEMS[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % PROJECT_GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PROJECT_GALLERY_ITEMS.length) %
              PROJECT_GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section
      id="gallery"
      className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="ARCHITECTURAL ARCHIVE"
            title="Spatial studies & built details."
          />
          <p className="max-w-[36ch] text-[13.5px] leading-[1.6] text-[#8B8478]">
            Select any architectural photograph to inspect full-resolution detail and spatial context.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {PROJECT_GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`group flex flex-col ${item.spanClass}`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className="relative flex-1 cursor-pointer overflow-hidden border border-[#C1B8A9]/55 bg-[#D8D1C5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center border border-[#FBFAF7]/45 bg-[#20231F]/70 text-[#FBFAF7] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" strokeWidth={1.7} />
                </span>
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="text-[13.5px] font-medium text-[#20231F]">
                  {item.title}
                </span>
                <span className="shrink-0 text-[12px] text-[#8B8478]">
                  {item.project}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </ResponsiveContainer>

      {/* Fullscreen Keyboard-Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#20231F]/94 p-4 text-[#FBFAF7] sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 border-b border-[#FBFAF7]/12 pb-4"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A8B2A4]">
                  {activeItem.project} ·{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {PROJECT_GALLERY_ITEMS.length}
                  </span>
                </p>
                <p className="mt-1 t1-serif text-[22px] text-[#FBFAF7]">
                  {activeItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#FBFAF7]/25 text-[#FBFAF7] transition-colors hover:border-[#FBFAF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B2A4]"
              >
                <X className="h-4.5 w-4.5" strokeWidth={1.7} />
              </button>
            </div>

            {/* Image Viewport */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="my-auto flex min-h-0 flex-1 items-center justify-center py-6"
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[62dvh] max-w-full object-contain"
              />
            </div>

            {/* Caption & Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-start justify-between gap-4 border-t border-[#FBFAF7]/12 pt-4 sm:flex-row sm:items-center"
            >
              <p className="text-[13.5px] text-[#D8D1C5]">{activeItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + PROJECT_GALLERY_ITEMS.length) %
                        PROJECT_GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous gallery image"
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-[#FBFAF7]/25 px-4 text-[12.5px] text-[#FBFAF7] transition-colors hover:border-[#FBFAF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B2A4]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % PROJECT_GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Next gallery image"
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-[#FBFAF7]/25 px-4 text-[12.5px] text-[#FBFAF7] transition-colors hover:border-[#FBFAF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B2A4]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
