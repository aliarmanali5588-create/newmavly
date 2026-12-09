import React from 'react';

export interface FormaButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<FormaButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  type = 'button',
  ...rest
}) => {
  const sizeClass =
    size === 'sm'
      ? 'min-h-[38px] px-4 py-2 text-[12.5px]'
      : size === 'lg'
        ? 'min-h-[46px] px-7 py-3 text-[14px]'
        : 'min-h-[42px] px-5 py-2.5 text-[13px]';

  const variantClass =
    variant === 'primary'
      ? 'bg-[#9A8CFF] text-[#101114] font-semibold hover:bg-[#C4BAFF] border border-[#9A8CFF] hover:border-[#C4BAFF]'
      : variant === 'secondary'
        ? 'bg-[#20232A] text-[#F5F5F3] font-medium border border-white/15 hover:border-[#9A8CFF]/60 hover:bg-[#262A32]'
        : 'bg-transparent text-[#A2A5AE] font-medium border border-transparent hover:text-[#F5F5F3]';

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101114] disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
