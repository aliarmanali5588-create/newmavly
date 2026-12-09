import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface ImageRevealProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  caption?: string;
}

export const ImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  caption,
}) => {
  const shouldReduce = useReducedMotion();

  return (
    <figure className={`overflow-hidden ${className}`}>
      <motion.div
        initial={shouldReduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden border border-[#30251F]/10 bg-[#E5DED3]/45 ${aspectClass}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-opacity duration-500"
        />
      </motion.div>
      {caption && (
        <figcaption className="mt-2.5 text-[11px] uppercase tracking-[0.14em] text-[#8E857C]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
