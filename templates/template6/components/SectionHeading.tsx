import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  surface?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  surface = 'light',
  className = '',
}) => {
  const shouldReduce = useReducedMotion();
  const isDark = surface === 'dark';

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`${
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'
      } ${className}`}
    >
      <p
        className={`text-[11px] uppercase tracking-[0.22em] ${
          isDark ? 'text-[#A5A88E]' : 'text-[#77766B]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`t6-serif mt-3 text-3xl leading-[1.08] font-normal sm:text-4xl lg:text-[2.8rem] ${
          isDark ? 'text-[#FFFCF5]' : 'text-[#343B2B]'
        }`}
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-[15px] ${
            isDark ? 'text-[#F5F1E8]/80' : 'text-[#55564C]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
