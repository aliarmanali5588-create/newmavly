import React from 'react';
import { Minus, Plus } from 'lucide-react';

export interface QuantitySelectorProps {
  quantity: number;
  min?: number;
  max?: number;
  onChange: (nextQuantity: number) => void;
  size?: 'sm' | 'md';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  min = 1,
  max = 10,
  onChange,
  size = 'md',
}) => {
  const heightClass = size === 'sm' ? 'h-8' : 'h-11';
  const btnWidth = size === 'sm' ? 'w-8' : 'w-10';

  return (
    <div
      className={`inline-flex items-center border border-[#30251F]/22 bg-[#FBF9F5] ${heightClass}`}
      aria-label="Quantity selector"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className={`flex h-full ${btnWidth} items-center justify-center text-[#30251F] transition-colors hover:bg-[#30251F]/[0.05] disabled:opacity-35`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="t4-tabular min-w-[2.25rem] text-center text-xs font-medium text-[#30251F]">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className={`flex h-full ${btnWidth} items-center justify-center text-[#30251F] transition-colors hover:bg-[#30251F]/[0.05] disabled:opacity-35`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
