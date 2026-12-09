import React from 'react';
import { Search, X } from 'lucide-react';
import {
  MAISON_CATEGORIES,
  type MaisonProductCategory,
} from '../data/products';

export type ShopSortOption =
  | 'featured'
  | 'name-asc'
  | 'price-asc'
  | 'price-desc';

export interface ProductFiltersProps {
  selectedCategory: 'All Products' | MaisonProductCategory;
  onSelectCategory: (cat: 'All Products' | MaisonProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: ShopSortOption;
  onSortChange: (sort: ShopSortOption) => void;
  resultCount: number;
  activeCollectionTitle?: string | null;
  onClearCollectionFilter?: () => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  resultCount,
  activeCollectionTitle,
  onClearCollectionFilter,
}) => {
  return (
    <div className="border-y border-[#30251F]/12 bg-[#FBF9F5]/80 py-5">
      <div className="flex flex-col gap-5">
        {/* Top Row: Search + Sort + Result count */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#928575]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search serums, rosehip, hydration..."
              aria-label="Search Maison Élan products"
              className="w-full border border-[#30251F]/20 bg-[#FBF9F5] py-2.5 pr-9 pl-10 text-xs text-[#30251F] placeholder:text-[#8E857C] focus:border-[#30251F] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#928575] hover:text-[#30251F]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            {activeCollectionTitle && onClearCollectionFilter && (
              <button
                type="button"
                onClick={onClearCollectionFilter}
                className="inline-flex items-center gap-1.5 border border-[#30251F]/25 bg-[#E5DED3]/60 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#30251F] hover:border-[#30251F]"
              >
                <span>Edit: {activeCollectionTitle}</span>
                <X className="h-3 w-3" />
              </button>
            )}

            <span className="t4-tabular text-[11px] uppercase tracking-[0.16em] text-[#8E857C]">
              {resultCount} {resultCount === 1 ? 'Formulation' : 'Formulations'}
            </span>

            <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#8E857C]">
              <span>Sort</span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as ShopSortOption)}
                className="border border-[#30251F]/20 bg-[#FBF9F5] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[#30251F] focus:border-[#30251F] focus:outline-none"
              >
                <option value="featured">Featured Order</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Bottom Row: Category Filters */}
        <div className="flex flex-wrap gap-2">
          {MAISON_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`border px-3.5 py-2 text-[11px] uppercase tracking-[0.15em] transition-colors duration-200 ${
                  isActive
                    ? 'border-[#30251F] bg-[#30251F] text-[#FBF9F5]'
                    : 'border-[#30251F]/16 bg-transparent text-[#554B43] hover:border-[#30251F]/45 hover:text-[#30251F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
