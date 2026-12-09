import React from 'react';

export interface MonographButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'carbon' | 'ivory' | 'outline' | 'chartreuse';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<MonographButtonProps> = ({
  variant = 'carbon',
  size = 'md',
  children,
  className = '',
  type = 'button',
  ...rest
}) => {
  const sizeClass =
    size === 'sm'
      ? 'min-h-[38px] px-4 py-2 text-[12px]'
      : size === 'lg'
        ? 'min-h-[46px] px-7 py-3 text-[13.5px]'
        : 'min-h-[42px] px-5 py-2.5 text-[13px]';

  const variantClass =
    variant === 'carbon'
      ? 'bg-[#111111] text-[#F4F1EA] border border-[#111111] hover:bg-[#20201F] hover:text-[#C6E56B]'
      : variant === 'ivory'
        ? 'bg-[#F4F1EA] text-[#111111] border border-[#F4F1EA] hover:bg-[#C6E56B] hover:border-[#C6E56B]'
        : variant === 'chartreuse'
          ? 'bg-[#C6E56B] text-[#111111] border border-[#C6E56B] hover:bg-[#111111] hover:text-[#F4F1EA] hover:border-[#111111]'
          : 'bg-transparent text-[#171717] border border-[rgba(17,17,17,0.22)] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F4F1EA]';

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA] disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
