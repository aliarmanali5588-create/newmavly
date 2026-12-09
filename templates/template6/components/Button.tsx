import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'light';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-[11px] tracking-[0.14em]'
      : size === 'lg'
        ? 'px-7 py-3.5 text-[12px] tracking-[0.16em]'
        : 'px-6 py-2.5 text-[11.5px] tracking-[0.15em]';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#343B2B] text-[#FFFCF5] border border-[#343B2B] hover:bg-[#252622] hover:border-[#252622]'
      : variant === 'accent'
        ? 'bg-[#B96F50] text-[#FFFCF5] border border-[#B96F50] hover:bg-[#9E5B3E]'
        : variant === 'light'
          ? 'bg-[#FFFCF5] text-[#343B2B] border border-[#FFFCF5] hover:bg-[#EAE3D5]'
          : 'bg-transparent text-[#343B2B] border border-[#343B2B]/35 hover:border-[#343B2B] hover:bg-[#343B2B]/[0.05]';

  return (
    <button
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 uppercase font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#343B2B] disabled:opacity-45 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
