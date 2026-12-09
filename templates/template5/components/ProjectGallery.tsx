import React, { useState } from 'react';
import { motion } from 'motion/react';

export interface ProjectGalleryProps {
  items: { src: string; alt: string; caption: string }[];
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden border border-white/12 bg-[#191C20]">
        <motion.div
          key={current.caption}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="aspect-[16/10] w-full overflow-hidden bg-[#24282D]"
        >
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-[#969A9E] sm:px-5">
          <span className="min-w-0 break-words">{current.caption}</span>
          <span className="t5-tabular shrink-0">
            0{activeIndex + 1} / 0{items.length}
          </span>
        </div>
      </div>

      {items.length > 1 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.caption}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`overflow-hidden border text-left transition-colors ${
                  isSelected
                    ? 'border-[#FF613F]'
                    : 'border-white/12 opacity-65 hover:border-white/40 hover:opacity-100'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#24282D]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
