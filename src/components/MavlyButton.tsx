import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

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
  const { theme } = useTheme();
  const [clickPulseId, setClickPulseId] = useState(0);
  const isDark = theme === 'dark';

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
        className={`${baseLayout} cursor-not-allowed border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] opacity-65 ${className}`}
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
      ? 'border border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]'
      : variant === 'secondary'
      ? 'border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text-primary)] focus-visible:border-[var(--color-accent)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/25'
      : 'border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-secondary)] focus-visible:border-[var(--color-accent)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/25';

  const hoverAnimation = isDark
    ? variant === 'primary'
      ? {
          backgroundColor: '#ACBFAD',
          borderColor: '#ACBFAD',
          boxShadow: '0 0 18px rgba(154, 175, 155, 0.24)',
        }
      : variant === 'secondary'
      ? {
          backgroundColor: '#2B352D',
          borderColor: '#9AAF9B',
          color: '#FAFAF8',
          boxShadow: '0 0 14px rgba(154, 175, 155, 0.14)',
        }
      : {
          backgroundColor: '#2B352D',
          borderColor: 'rgba(154, 175, 155, 0.5)',
          color: '#FAFAF8',
          boxShadow: '0 0 12px rgba(154, 175, 155, 0.12)',
        }
    : variant === 'primary'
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

  const tapAnimation = isDark
    ? variant === 'primary'
      ? {
          backgroundColor: '#8BA28C',
          boxShadow: '0 0 22px rgba(154, 175, 155, 0.30)',
        }
      : {
          backgroundColor: '#222923',
          borderColor: '#9AAF9B',
          boxShadow: '0 0 18px rgba(154, 175, 155, 0.20)',
        }
    : variant === 'primary'
    ? {
        backgroundColor: '#455648',
        boxShadow: '0 0 20px rgba(87, 106, 90, 0.30)',
      }
    : {
        backgroundColor: '#F4F6F3',
        borderColor: '#576A5A',
        boxShadow: '0 0 18px rgba(87, 106, 90, 0.20)',
      };

  const pulseInitialGlow = isDark
    ? '0 0 14px 3px rgba(154, 175, 155, 0.36)'
    : '0 0 14px 3px rgba(87, 106, 90, 0.36)';
  const pulseEndGlow = isDark
    ? '0 0 22px 6px rgba(154, 175, 155, 0)'
    : '0 0 22px 6px rgba(87, 106, 90, 0)';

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
            boxShadow: pulseInitialGlow,
          }}
          animate={{
            opacity: 0,
            boxShadow: pulseEndGlow,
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
