import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'light-primary' | 'light-secondary';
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
        ? 'px-7 py-3.5 text-[12px] tracking-[0.15em]'
        : 'px-5 py-2.5 text-[11.5px] tracking-[0.14em]';

  const variantClasses =
    variant === 'accent'
      ? 'bg-[#FF613F] text-[#111315] border border-[#FF613F] hover:bg-[#FF8A70] hover:border-[#FF8A70]'
      : variant === 'primary'
        ? 'bg-[#F3F1EB] text-[#111315] border border-[#F3F1EB] hover:bg-[#E6E3DC] hover:border-[#E6E3DC]'
        : variant === 'secondary'
          ? 'bg-transparent text-[#F4F2ED] border border-white/25 hover:border-[#F4F2ED] hover:bg-white/[0.06]'
          : variant === 'light-primary'
            ? 'bg-[#111315] text-[#F4F2ED] border border-[#111315] hover:bg-[#24282D]'
            : 'bg-transparent text-[#181A1C] border border-[#111315]/30 hover:border-[#111315] hover:bg-[#111315]/[0.05]';

  return (
    <button
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 font-semibold uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF613F] disabled:opacity-45 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
