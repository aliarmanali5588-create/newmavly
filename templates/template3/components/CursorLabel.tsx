import React, { useState } from 'react';

interface CursorLabelProps {
  label?: string;
  children: React.ReactNode;
  className?: string;
}

export const CursorLabel: React.FC<CursorLabelProps> = ({
  label = 'Open Study',
  children,
  className = '',
}) => {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      onMouseLeave={() => setCoords(null)}
      className={`relative ${className}`}
    >
      {children}
      {coords && (
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${coords.x + 12}px, ${coords.y + 12}px, 0)`,
          }}
          className="pointer-events-none absolute left-0 top-0 z-20 hidden bg-[#111111] px-2.5 py-1 t3-mono text-[10px] uppercase tracking-[0.16em] text-[#C6E56B] md:inline-block"
        >
          {label}
        </span>
      )}
    </div>
  );
};
