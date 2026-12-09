import React, { useMemo } from 'react';
import {
  MAISON_PRODUCTS,
  type MaisonCollectionSlug,
  type MaisonProduct,
  type MaisonProductCategory,
} from '../data/products';
import { MAISON_COLLECTIONS } from '../data/collections';
import { ProductCard } from '../components/ProductCard';
import {
  ProductFilters,
  type ShopSortOption,
} from '../components/ProductFilters';
import { Button } from '../components/Button';
import { NewsletterSection } from '../sections/NewsletterSection';

export interface ShopProps {
  selectedCategory: 'All Products' | MaisonProductCategory;
  onSelectCategory: (cat: 'All Products' | MaisonProductCategory) => void;
  selectedCollectionSlug: MaisonCollectionSlug | null;
  onClearCollectionFilter: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: ShopSortOption;
  onSortChange: (sort: ShopSortOption) => void;
  onOpenProduct: (slug: string) => void;
  onQuickAdd: (product: MaisonProduct) => void;
}

export const Shop: React.FC<ShopProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedCollectionSlug,
  onClearCollectionFilter,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onOpenProduct,
  onQuickAdd,
}) => {
  const activeCollection = selectedCollectionSlug
    ? MAISON_COLLECTIONS.find((c) => c.slug === selectedCollectionSlug) ?? null
    : null;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = MAISON_PRODUCTS.filter((p) => {
      if (
        selectedCategory !== 'All Products' &&
        p.category !== selectedCategory
      ) {
        return false;
      }
      if (selectedCollectionSlug && p.collectionSlug !== selectedCollectionSlug) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    const sorted = [...list];
    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [selectedCategory, selectedCollectionSlug, searchQuery, sortBy]);

  const resetAll = () => {
    onSelectCategory('All Products');
    onSearchChange('');
    onSortChange('featured');
    onClearCollectionFilter();
  };

  return (
    <div className="bg-[#F5F0E8]">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-10 sm:px-8 sm:pt-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
          Apothecary Archive
        </p>
        <h1 className="t4-serif mt-3 text-4xl font-normal text-[#30251F] sm:text-5xl">
          All Formulations
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#554B43] sm:text-[15px]">
          Cold-processed serums, gentle amino cleansers, barrier moisturizers, and refillable glass edits crafted for daily cadence.
        </p>
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-7xl px-6 sm:px-8">
        <ProductFilters
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          sortBy={sortBy}
          onSortChange={onSortChange}
          resultCount={filteredProducts.length}
          activeCollectionTitle={activeCollection?.title ?? null}
          onClearCollectionFilter={onClearCollectionFilter}
        />
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        {filteredProducts.length === 0 ? (
          <div className="border border-[#30251F]/12 bg-[#FBF9F5] px-6 py-16 text-center">
            <h2 className="t4-serif text-2xl text-[#30251F]">
              No formulations match your current filter.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#8E857C]">
              Try clearing your search terms or switching back to All Products to inspect our complete botanical line.
            </p>
            <Button variant="primary" size="md" className="mt-6" onClick={resetAll}>
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={onOpenProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </section>

      <NewsletterSection />
    </div>
  );
};
