import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  caption?: string;
  priority?: boolean;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const ImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  caption,
  priority = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }
        }
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        className={`relative w-full overflow-hidden bg-[#D8D1C5]/55 ${aspectClassName}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-opacity duration-300 ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#D8D1C5] p-6 text-center">
            <span className="t1-serif text-lg text-[#20231F]">Atelier Nord</span>
            <span className="mt-1 text-xs text-[#8B8478]">{alt}</span>
          </div>
        )}
      </motion.div>
      {caption && (
        <figcaption className="mt-3 text-[12.5px] leading-[1.5] text-[#8B8478]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
