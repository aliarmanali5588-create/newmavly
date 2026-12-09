import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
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
        ? 'px-8 py-4 text-[12px] tracking-[0.16em]'
        : 'px-6 py-3 text-[11.5px] tracking-[0.15em]';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#30251F] text-[#FBF9F5] border border-[#30251F] hover:bg-[#211F1C] hover:border-[#211F1C]'
      : variant === 'secondary'
        ? 'bg-transparent text-[#30251F] border border-[#30251F]/35 hover:border-[#30251F] hover:bg-[#30251F]/[0.04]'
        : 'bg-transparent text-[#30251F] border border-transparent hover:text-[#928575]';

  return (
    <button
      className={`inline-flex items-center justify-center gap-2.5 uppercase font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#30251F] disabled:opacity-45 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
