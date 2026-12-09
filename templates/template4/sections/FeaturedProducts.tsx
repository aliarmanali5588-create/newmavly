import React from 'react';
import { MAISON_PRODUCTS, type MaisonProduct } from '../data/products';
import { SectionHeading } from '../components/SectionHeading';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';

export interface FeaturedProductsProps {
  onOpenProduct: (slug: string) => void;
  onQuickAdd: (product: MaisonProduct) => void;
  onViewAllShop: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onOpenProduct,
  onQuickAdd,
  onViewAllShop,
}) => {
  const featured = MAISON_PRODUCTS.filter((p) => p.featured);

  return (
    <section className="border-b border-[#30251F]/12 bg-[#F5F0E8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="02 · Featured Formulations"
            title="Core essentials for a composed routine."
            description="Four foundational formulas engineered to layer smoothly without pilling, tackiness, or synthetic fragrance."
          />
          <Button variant="secondary" size="md" onClick={onViewAllShop}>
            View All Formulations
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={onOpenProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
