import React from 'react';
import type { MaisonProduct } from '../data/products';

export interface ProductCardProps {
  product: MaisonProduct;
  onOpenProduct: (slug: string) => void;
  onQuickAdd: (product: MaisonProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenProduct,
  onQuickAdd,
}) => {
  return (
    <article className="group flex flex-col border border-[#30251F]/12 bg-[#FBF9F5] transition-colors duration-200 hover:border-[#30251F]/35">
      <button
        type="button"
        onClick={() => onOpenProduct(product.slug)}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#30251F]/10 bg-[#E5DED3]/45 text-left"
      >
        <img
          src={product.heroImage}
          alt={`${product.name} — ${product.subtitle}`}
          loading="lazy"
          className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-92"
        />
        <span className="t4-tabular absolute top-3.5 left-3.5 border border-[#30251F]/15 bg-[#FBF9F5]/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#30251F] backdrop-blur-xs">
          No. {product.code}
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.18em] text-[#928575]">
            <span>{product.category}</span>
            <span className="t4-tabular text-[#8E857C]">
              {product.defaultSizeLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product.slug)}
            className="mt-2 block text-left"
          >
            <h3 className="t4-serif text-xl font-normal tracking-[-0.01em] text-[#30251F] transition-colors duration-200 group-hover:text-[#928575] sm:text-2xl">
              {product.name}
            </h3>
          </button>

          <p className="mt-1 text-xs italic text-[#8E857C]">
            {product.subtitle}
          </p>

          <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-[#554B43]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#30251F]/10 pt-4">
          <span className="t4-tabular text-sm font-medium text-[#30251F]">
            ${product.price} USD
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenProduct(product.slug)}
              className="text-[11px] uppercase tracking-[0.14em] text-[#8E857C] transition-colors duration-200 hover:text-[#30251F]"
            >
              Details
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="border border-[#30251F] bg-[#30251F] px-3.5 py-2 text-[10.5px] uppercase tracking-[0.15em] text-[#FBF9F5] transition-colors duration-200 hover:bg-[#211F1C]"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
