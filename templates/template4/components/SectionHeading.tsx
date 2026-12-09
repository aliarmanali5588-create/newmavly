import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) => {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
        {eyebrow}
      </p>
      <h2 className="t4-serif mt-3 text-3xl leading-[1.08] font-normal tracking-[-0.015em] text-[#30251F] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#554B43] sm:text-[15px]">
          {description}
        </p>
      )}
    </motion.div>
  );
};
