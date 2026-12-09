import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  const sizeStyles: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-4 py-2 text-[11px] tracking-[0.15em]',
    md: 'px-6 py-3 text-xs tracking-[0.16em]',
    lg: 'px-8 py-3.5 text-xs tracking-[0.17em]',
  };

  const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'border border-[#303C32] bg-[#303C32] text-[#F8F6F0] hover:bg-[#232C25] hover:border-[#232C25]',
    accent:
      'border border-[#697A64] bg-[#697A64] text-[#F8F6F0] hover:bg-[#576753] hover:border-[#576753]',
    secondary:
      'border border-[#303C32]/30 bg-transparent text-[#303C32] hover:border-[#303C32] hover:bg-[#303C32]/5',
    light:
      'border border-[#F8F6F0]/80 bg-[#F8F6F0] text-[#303C32] hover:bg-[#E9E1D3] hover:border-[#E9E1D3]',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 uppercase font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#697A64] focus-visible:ring-offset-2 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
