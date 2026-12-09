import React from 'react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={alignment}>
      <p
        className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
          light ? 'text-[#E8EEF9]' : 'text-[#5276D8]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`t8-display mt-3 text-3xl font-semibold leading-[1.14] sm:text-4xl ${
          light ? 'text-[#FFFFFF]' : 'text-[#172B3A]'
        }`}
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? 'text-[#E5E8EB]/85' : 'text-[#54606A]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
