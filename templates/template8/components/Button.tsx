import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'navy' | 'secondary' | 'light';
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
    sm: 'px-4 py-2 text-[12px] tracking-[0.04em]',
    md: 'px-5 py-2.5 text-[13px] tracking-[0.03em]',
    lg: 'px-7 py-3.5 text-[13.5px] tracking-[0.03em]',
  };

  const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'border border-[#5276D8] bg-[#5276D8] text-[#FFFFFF] hover:bg-[#3F62C4] hover:border-[#3F62C4]',
    navy:
      'border border-[#172B3A] bg-[#172B3A] text-[#FFFFFF] hover:bg-[#101E29] hover:border-[#101E29]',
    secondary:
      'border border-[#172B3A]/25 bg-transparent text-[#172B3A] hover:border-[#172B3A] hover:bg-[#172B3A]/5',
    light:
      'border border-[#FFFFFF] bg-[#FFFFFF] text-[#172B3A] hover:bg-[#E8EEF9] hover:border-[#E8EEF9]',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5276D8] focus-visible:ring-offset-2 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
