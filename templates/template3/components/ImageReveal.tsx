import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ImageRevealProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  fallbackLabel?: string;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const ImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = '',
  caption,
  fallbackLabel,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.72 }
        }
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        className={`relative w-full overflow-hidden border border-[rgba(17,17,17,0.14)] bg-[#E7E3DA] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-opacity duration-300 ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#20201F] p-6 text-center text-[#F4F1EA]">
            <span className="t3-mono text-[11px] uppercase tracking-[0.2em] text-[#C6E56B]">
              Monograph Plate
            </span>
            <p className="mt-2 t3-editorial text-[22px] italic">
              {fallbackLabel || alt}
            </p>
          </div>
        )}
      </motion.div>
      {caption && (
        <figcaption className="mt-2.5 t3-mono text-[11px] tracking-[0.06em] text-[#77746D]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
