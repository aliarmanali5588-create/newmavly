import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type MavlyButtonVariant = 'primary' | 'secondary' | 'subtle';
export type MavlyButtonSize = 'sm' | 'md' | 'lg';

interface MavlyButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'
  > {
  variant?: MavlyButtonVariant;
  size?: MavlyButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const SIZE_CLASSES: Record<MavlyButtonSize, string> = {
  sm: 'h-[36px] px-3.5 text-[13px] rounded-lg',
  md: 'h-[40px] px-4.5 text-[14px] rounded-lg',
  lg: 'h-[50px] px-5 text-[15px] rounded-xl',
};

export const MavlyButton: React.FC<MavlyButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  onClick,
  children,
  type = 'button',
  ...rest
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [clickPulseId, setClickPulseId] = useState(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (!shouldReduceMotion) {
      setClickPulseId((prev) => prev + 1);
    }
    onClick?.(e);
  };

  const baseLayout = `relative inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 select-none focus:outline-none ${
    SIZE_CLASSES[size]
  } ${fullWidth ? 'w-full' : ''}`;

  if (disabled) {
    return (
      <button
        type={type}
        disabled
        className={`${baseLayout} cursor-not-allowed border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] text-[#778078] opacity-65 ${className}`}
        {...rest}
      >
        <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
          {children}
        </span>
      </button>
    );
  }

  const staticClasses =
    variant === 'primary'
      ? 'border border-[#576A5A] bg-[#576A5A] text-[#FFFFFF] focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8]'
      : variant === 'secondary'
      ? 'border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] text-[#181C19] focus-visible:border-[#576A5A] focus-visible:ring-2 focus-visible:ring-[#576A5A]/20'
      : 'border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#424A43] focus-visible:border-[#576A5A] focus-visible:ring-2 focus-visible:ring-[#576A5A]/20';

  const hoverAnimation =
    variant === 'primary'
      ? {
          backgroundColor: '#4D5F50',
          borderColor: '#4D5F50',
          boxShadow: '0 0 16px rgba(87, 106, 90, 0.22)',
        }
      : variant === 'secondary'
      ? {
          backgroundColor: '#FCFCFA',
          borderColor: '#576A5A',
          color: '#576A5A',
          boxShadow: '0 0 14px rgba(87, 106, 90, 0.12)',
        }
      : {
          backgroundColor: '#F3F5F2',
          borderColor: 'rgba(87, 106, 90, 0.5)',
          color: '#181C19',
          boxShadow: '0 0 12px rgba(87, 106, 90, 0.10)',
        };

  const tapAnimation =
    variant === 'primary'
      ? {
          backgroundColor: '#455648',
          boxShadow: '0 0 20px rgba(87, 106, 90, 0.30)',
        }
      : {
          backgroundColor: '#F4F6F3',
          borderColor: '#576A5A',
          boxShadow: '0 0 18px rgba(87, 106, 90, 0.20)',
        };

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      whileHover={shouldReduceMotion ? undefined : hoverAnimation}
      whileTap={shouldReduceMotion ? undefined : tapAnimation}
      transition={{ duration: 0.18, ease: easeMinimal }}
      className={`${baseLayout} cursor-pointer ${staticClasses} ${className}`}
      {...rest}
    >
      {/* Signature Stationary Click Diffuse Blur Glow (behind label/icon) */}
      {clickPulseId > 0 && !shouldReduceMotion && (
        <motion.span
          key={clickPulseId}
          aria-hidden="true"
          initial={{
            opacity: 0.72,
            boxShadow: '0 0 14px 3px rgba(87, 106, 90, 0.36)',
          }}
          animate={{
            opacity: 0,
            boxShadow: '0 0 22px 6px rgba(87, 106, 90, 0)',
          }}
          transition={{ duration: 0.48, ease: easeMinimal }}
          className="pointer-events-none absolute -inset-[2px] z-0 rounded-[inherit] blur-[4px]"
        />
      )}

      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </motion.button>
  );
};
