import React from 'react';
import type { ProductVariant } from '../data/products';

export interface ProductVariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variantId: string) => void;
}

export const ProductVariantSelector: React.FC<ProductVariantSelectorProps> = ({
  variants,
  selectedVariantId,
  onSelect,
}) => {
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
        <span className="text-[#8E857C]">Vessel Size</span>
        <span className="t4-tabular text-[#30251F]">
          {variants.find((v) => v.id === selectedVariantId)?.volume}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelect(variant.id)}
              aria-pressed={isSelected}
              className={`border px-3 py-2.5 text-left transition-colors duration-200 ${
                isSelected
                  ? 'border-[#30251F] bg-[#30251F] text-[#FBF9F5]'
                  : 'border-[#30251F]/18 bg-[#FBF9F5] text-[#30251F] hover:border-[#30251F]/55'
              }`}
            >
              <span className="block text-[11.5px] font-medium tracking-[0.04em]">
                {variant.label}
              </span>
              <span
                className={`t4-tabular mt-0.5 block text-[10.5px] ${
                  isSelected ? 'text-[#C8B69B]' : 'text-[#8E857C]'
                }`}
              >
                {variant.priceDelta === 0
                  ? 'Included'
                  : variant.priceDelta > 0
                    ? `+$${variant.priceDelta}`
                    : `-$${Math.abs(variant.priceDelta)}`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
