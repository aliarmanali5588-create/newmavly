import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'violet' | 'teal';
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'violet',
  className = '',
  as = 'h2',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const HeadingTag = as;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: EASE_TECH }}
      className={`${align === 'center' ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-3 text-[11px] font-semibold tracking-[0.18em] uppercase ${
            tone === 'teal' ? 'text-[#76D9C7]' : 'text-[#C4BAFF]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <HeadingTag className="t2-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F5F3]">
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-4 text-[15.5px] leading-[1.68] text-[#A2A5AE] ${
            align === 'center' ? 'mx-auto max-w-[58ch]' : 'max-w-[56ch]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
