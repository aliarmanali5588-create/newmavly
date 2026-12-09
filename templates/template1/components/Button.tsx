import React from 'react';

export interface AtelierButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<AtelierButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  type = 'button',
  ...rest
}) => {
  const sizeClass =
    size === 'sm'
      ? 'min-h-[40px] px-5 py-2 text-[12px]'
      : size === 'lg'
        ? 'min-h-[48px] px-8 py-3.5 text-[13.5px]'
        : 'min-h-[44px] px-6 py-2.5 text-[13px]';

  const variantClass =
    variant === 'primary'
      ? 'bg-[#20231F] text-[#FBFAF7] hover:bg-[#38483D] border border-[#20231F] hover:border-[#38483D]'
      : variant === 'secondary'
        ? 'bg-transparent text-[#20231F] border border-[#C1B8A9] hover:border-[#20231F] hover:bg-[#FBFAF7]'
        : 'bg-transparent text-[#20231F] border border-transparent hover:text-[#38483D]';

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2.5 font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
