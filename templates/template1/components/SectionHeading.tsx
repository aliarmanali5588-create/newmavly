import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  as = 'h2',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const HeadingTag = as;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      className={`${align === 'center' ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      {eyebrow && (
        <p className="t1-eyebrow mb-3.5">{eyebrow}</p>
      )}
      <HeadingTag className="t1-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#20231F]">
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-4 text-[15px] leading-[1.7] text-[#20231F]/78 sm:text-[15.5px] ${
            align === 'center' ? 'mx-auto max-w-[60ch]' : 'max-w-[58ch]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
