import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { HotelGalleryItem } from '../data/resortData';

export interface GalleryItemProps {
  item: HotelGalleryItem;
  index?: number;
  onSelect: (item: HotelGalleryItem) => void;
}

export const GalleryItem: React.FC<GalleryItemProps> = ({
  item,
  index = 0,
  onSelect,
}) => {
  const shouldReduce = useReducedMotion();
  const [imgErr, setImgErr] = useState(false);

  return (
    <motion.figure
      layout
      initial={shouldReduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group overflow-hidden border border-[#303C32]/14 bg-[#F8F6F0] transition-colors duration-200 hover:border-[#303C32]/32"
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`View full size: ${item.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#D5D5CB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#697A64]"
      >
        {!imgErr ? (
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-88"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.18em] text-[#697A64]">
            {item.title}
          </div>
        )}
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-[#303C32]/85 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#F8F6F0] opacity-90 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <Maximize2 className="h-3 w-3" />
          <span>Inspect</span>
        </span>
      </button>

      <figcaption className="border-t border-[#303C32]/10 p-4 sm:p-5">
        <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#697A64]">
          {item.category}
        </p>
        <h3 className="t7-serif mt-1.5 text-xl text-[#303C32]">{item.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[#777970]">
          {item.caption}
        </p>
      </figcaption>
    </motion.figure>
  );
};
