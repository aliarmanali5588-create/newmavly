import React from 'react';
import mainLogoUrl from '../../Mainlogo.png';

export type MavlyLogoSize = 'navbar' | 'auth' | 'footer';

interface MavlyLogoProps {
  onClick?: () => void;
  size?: MavlyLogoSize;
  className?: string;
}

const SIZE_CLASSES: Record<MavlyLogoSize, string> = {
  navbar: 'h-[36px] w-auto sm:h-[42px]',
  auth: 'h-[34px] w-auto sm:h-[38px]',
  footer: 'h-[34px] w-auto sm:h-[38px]',
};

export const MavlyLogo: React.FC<MavlyLogoProps> = ({
  onClick,
  size = 'navbar',
  className = '',
}) => {
  return (
    <a
      href={onClick ? '#top' : '/'}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      className={`group inline-flex select-none items-center whitespace-nowrap shrink-0 rounded-md transition-opacity duration-150 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-background)] ${className}`}
      aria-label="Mavly homepage"
    >
      <img
        src={mainLogoUrl}
        alt="Mavly"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className={`mavly-logo-img ${SIZE_CLASSES[size]}`}
        decoding="async"
      />
    </a>
  );
};
