import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  surface?: 'dark' | 'light';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  surface = 'dark',
  className = '',
}) => {
  const shouldReduce = useReducedMotion();
  const isLight = surface === 'light';

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-3xl ${className}`}
    >
      <p
        className={`flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${
          isLight ? 'text-[#5A5E63]' : 'text-[#969A9E]'
        }`}
      >
        <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2
        className={`t5-display mt-3.5 text-3xl leading-[1.04] font-bold sm:text-4xl lg:text-[3.1rem] ${
          isLight ? 'text-[#181A1C]' : 'text-[#F4F2ED]'
        }`}
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
            isLight ? 'text-[#44484D]' : 'text-[#969A9E]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
