import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft } from 'lucide-react';
import {
  getProductBySlug,
  getRelatedProducts,
  MAISON_PRODUCTS,
  type MaisonProduct,
} from '../data/products';
import { ProductGallery } from '../components/ProductGallery';
import { ProductVariantSelector } from '../components/ProductVariantSelector';
import { QuantitySelector } from '../components/QuantitySelector';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../sections/NewsletterSection';

export interface ProductDetailProps {
  productSlug: string;
  compact?: boolean;
  onBackToShop: () => void;
  onOpenProduct: (slug: string) => void;
  onAddToBag: (
    product: MaisonProduct,
    variantId: string,
    quantity: number
  ) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  productSlug,
  compact = false,
  onBackToShop,
  onOpenProduct,
  onAddToBag,
}) => {
  const product = getProductBySlug(productSlug) ?? MAISON_PRODUCTS[0];
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0].id
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(0);
  const [addedConfirm, setAddedConfirm] = useState(false);

  useEffect(() => {
    setSelectedVariantId(product.variants[0].id);
    setQuantity(1);
    setOpenAccordionIndex(0);
    setAddedConfirm(false);
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const unitPrice = product.price + activeVariant.priceDelta;
  const related = getRelatedProducts(product);

  const handleAdd = () => {
    onAddToBag(product, activeVariant.id, quantity);
    setAddedConfirm(true);
    window.setTimeout(() => setAddedConfirm(false), 1800);
  };

  return (
    <div className="bg-[#F5F0E8]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#30251F]/10 bg-[#FBF9F5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#8E857C] sm:px-8">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-[#30251F] hover:text-[#928575]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to All Formulations</span>
          </button>
          <span className="t4-tabular hidden sm:inline">
            SKU {activeVariant.sku}
          </span>
        </div>
      </div>

      {/* Main Split Gallery + Sticky Buy Module */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ProductGallery product={product} compact={compact} />
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#30251F]/12 bg-[#FBF9F5] p-6 sm:p-8 lg:sticky lg:top-28">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#928575]">
                <span>{product.category}</span>
                <span className="t4-tabular">No. {product.code}</span>
              </div>

              <h1 className="t4-serif mt-2.5 text-3xl font-normal text-[#30251F] sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1 text-sm italic text-[#8E857C]">
                {product.subtitle}
              </p>

              <div className="mt-5 flex items-baseline gap-3 border-b border-[#30251F]/10 pb-5">
                <span className="t4-tabular text-2xl font-normal text-[#30251F]">
                  ${unitPrice.toFixed(2)} USD
                </span>
                <span className="text-xs text-[#8E857C]">
                  · {activeVariant.volume}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#554B43]">
                {product.shortDescription}
              </p>

              <div className="mt-6">
                <ProductVariantSelector
                  variants={product.variants}
                  selectedVariantId={selectedVariantId}
                  onSelect={setSelectedVariantId}
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <QuantitySelector
                  quantity={quantity}
                  onChange={setQuantity}
                />
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleAdd}
                >
                  {addedConfirm
                    ? 'Added to Your Bag'
                    : `Add to Bag — $${(unitPrice * quantity).toFixed(2)}`}
                </Button>
              </div>

              {/* Accordions */}
              <div className="mt-8 divide-y divide-[#30251F]/12 border-t border-[#30251F]/12">
                {product.detailsAccordion.map((acc, idx) => {
                  const isOpen = openAccordionIndex === idx;
                  return (
                    <div key={acc.title}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordionIndex(isOpen ? null : idx)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between py-3.5 text-left text-[11px] uppercase tracking-[0.16em] text-[#30251F]"
                      >
                        <span>{acc.title}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-xs leading-relaxed text-[#554B43]">
                          {acc.body}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Story, Ingredients, Ritual Sequence */}
      <section className="border-y border-[#30251F]/12 bg-[#FBF9F5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#928575]">
                Formulation Narrative
              </p>
              <h2 className="t4-serif mt-3 text-3xl text-[#30251F]">
                Crafted for daily ease.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#554B43]">
                {product.story}
              </p>

              <div className="mt-8 border-t border-[#30251F]/12 pt-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#928575]">
                  How to Apply
                </p>
                <ol className="mt-4 space-y-3">
                  {product.ritualSteps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex gap-3 text-sm leading-relaxed text-[#554B43]"
                    >
                      <span className="t4-tabular text-xs font-medium text-[#30251F]">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#928575]">
                Key Illustrative Botanicals
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {product.keyIngredients.map((ing) => (
                  <div
                    key={ing.name}
                    className="border border-[#30251F]/12 bg-[#F5F0E8]/70 p-5"
                  >
                    <h3 className="t4-serif text-xl text-[#30251F]">
                      {ing.name}
                    </h3>
                    <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-[#8E857C]">
                      {ing.origin}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#554B43]">
                      {ing.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Formulations */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
          Complementary Pairing
        </p>
        <h2 className="t4-serif mt-2 text-3xl text-[#30251F]">
          Complete your ritual sequence.
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onOpenProduct={onOpenProduct}
              onQuickAdd={(p) => onAddToBag(p, p.variants[0].id, 1)}
            />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
};
