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
        className="size-full rounded-full border-[1.5px] border-[#576A5A]/30 border-t-[#576A5A] animate-spin"
        style={{ width: size, height: size }}
      />
    </div>
  );
}
