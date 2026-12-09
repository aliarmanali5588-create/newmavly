import React from 'react';
import { Box } from 'lucide-react';

export interface SceneFallbackProps {
  title?: string;
  subtitle?: string;
  tone?: 'dark' | 'light';
  className?: string;
}

export const SceneFallback: React.FC<SceneFallbackProps> = ({
  title = '3D Scene',
  subtitle = 'Interactive 3D Experience',
  tone = 'dark',
  className = '',
}) => {
  const isLight = tone === 'light';
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center p-6 text-center ${
        isLight
          ? 'bg-gradient-to-br from-[#F5F3EE] to-[#E6E1D8] text-[#1C1E1D]'
          : 'bg-gradient-to-br from-neutral-900 to-neutral-950 text-white'
      } ${className}`}
    >
      <div
        className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl backdrop-blur-md ${
          isLight ? 'bg-black/5 text-[#1C1E1D]/70' : 'bg-white/10 text-white/80'
        }`}
      >
        <Box className="h-7 w-7" />
      </div>
      <p
        className={`text-sm font-medium tracking-wide ${
          isLight ? 'text-[#1C1E1D]' : 'text-white/90'
        }`}
      >
        {title}
      </p>
      <p
        className={`mt-1 text-xs ${
          isLight ? 'text-[#1C1E1D]/60' : 'text-white/50'
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
};
