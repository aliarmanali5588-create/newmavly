import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { GalleryPhoto } from '../data/restaurantData';

export interface GalleryItemProps {
  photo: GalleryPhoto;
  index?: number;
}

export const GalleryItem: React.FC<GalleryItemProps> = ({
  photo,
  index = 0,
}) => {
  const shouldReduce = useReducedMotion();
  const [imgErr, setImgErr] = useState(false);

  return (
    <motion.figure
      layout
      initial={shouldReduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      className="group overflow-hidden border border-[#343B2B]/14 bg-[#FFFCF5]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE4D8]">
        {!imgErr ? (
          <img
            src={photo.image}
            alt={photo.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.18em] text-[#77766B]">
            {photo.title}
          </div>
        )}
      </div>

      <figcaption className="border-t border-[#343B2B]/10 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[#B96F50]">
          <span>{photo.category}</span>
        </div>
        <h3 className="t6-serif mt-1.5 text-xl text-[#343B2B]">
          {photo.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#77766B]">
          {photo.caption}
        </p>
      </figcaption>
    </motion.figure>
  );
};
