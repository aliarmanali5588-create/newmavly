import React from 'react';
import { TextReveal } from './TextReveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  tone = 'light',
  align = 'left',
  as = 'h2',
  className = '',
}) => {
  const headingColor =
    tone === 'dark' ? 'text-[#F4F1EA]' : 'text-[#111111]';
  const subtitleColor =
    tone === 'dark' ? 'text-[#E7E3DA]/75' : 'text-[#77746D]';
  const eyebrowColor =
    tone === 'dark' ? 'text-[#C6E56B]' : 'text-[#77746D]';

  return (
    <div
      className={`${align === 'center' ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      {eyebrow && (
        <p className={`t3-eyebrow mb-3.5 ${eyebrowColor}`}>{eyebrow}</p>
      )}
      <TextReveal
        as={as}
        text={title}
        className={`t3-editorial text-[clamp(2.25rem,4.6vw,4.15rem)] font-medium leading-[1.01] tracking-[-0.025em] ${headingColor}`}
      />
      {subtitle && (
        <p
          className={`mt-5 text-[15.5px] leading-[1.68] ${subtitleColor} ${
            align === 'center' ? 'mx-auto max-w-[54ch]' : 'max-w-[52ch]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
