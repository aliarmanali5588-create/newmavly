"use client";

import { cn } from "./utils/cn";

export type SpiralLoaderProps = {
  size?: number;
  className?: string;
};

export function SpiralLoader({ size = 16, className }: SpiralLoaderProps) {
  return (
    <div
      className={cn("relative shrink-0 flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <div
        className="size-full rounded-full border-[1.5px] border-[var(--color-accent)]/30 border-t-[var(--color-accent)] animate-spin"
        style={{ width: size, height: size }}
      />
    </div>
  );
}
