import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface ImageRevealProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  caption?: string;
  darkFrame?: boolean;
}

export const ImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  caption,
  darkFrame = true,
}) => {
  const shouldReduce = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, clipPath: 'inset(0 0 8% 0)' }}
        whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className={`relative overflow-hidden border ${
          darkFrame
            ? 'border-white/12 bg-[#191C20]'
            : 'border-[#111315]/12 bg-[#E6E3DC]'
        } ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="t5-display text-sm uppercase tracking-[0.2em] text-[#FF613F]">
              Northstar Artwork Plate
            </span>
            <p className="mt-2 max-w-xs text-xs text-[#969A9E]">{alt}</p>
          </div>
        )}
      </motion.div>
      {caption && (
        <figcaption
          className={`mt-2.5 text-[11px] uppercase tracking-[0.14em] ${
            darkFrame ? 'text-[#969A9E]' : 'text-[#5A5E63]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
