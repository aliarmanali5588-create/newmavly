import React from 'react';
import { SAFFRON_GALLERY } from '../data/restaurantData';
import { SectionHeading } from '../components/SectionHeading';
import { GalleryItem } from '../components/GalleryItem';
import { Button } from '../components/Button';

export interface EditorialGallerySectionProps {
  onOpenGallery: () => void;
}

export const EditorialGallerySection: React.FC<
  EditorialGallerySectionProps
> = ({ onOpenGallery }) => {
  const preview = SAFFRON_GALLERY.slice(0, 3);

  return (
    <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="06 · Editorial Gallery"
            title="Light across olive linen, stoneware, and late courses."
          />
          <Button variant="secondary" size="md" onClick={onOpenGallery}>
            View Full Gallery
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {preview.map((photo, idx) => (
            <GalleryItem key={photo.id} photo={photo} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
