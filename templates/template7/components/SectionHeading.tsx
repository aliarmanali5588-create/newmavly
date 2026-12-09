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
        className={`text-[11px] uppercase tracking-[0.22em] ${
          light ? 'text-[#D5D5CB]' : 'text-[#697A64]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`t7-serif mt-3 text-3xl font-normal sm:text-4xl lg:text-[42px] leading-[1.12] ${
          light ? '!text-[#F8F6F0]' : 'text-[#303C32]'
        }`}
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? 'text-[#E9E1D3]/85' : 'text-[#545850]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
