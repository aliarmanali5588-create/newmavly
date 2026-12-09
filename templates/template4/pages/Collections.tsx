import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MAISON_COLLECTIONS,
  getCollectionProductCount,
} from '../data/collections';
import {
  MAISON_PRODUCTS,
  type MaisonCollectionSlug,
} from '../data/products';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { ProductCollectionScene } from '../scenes/ProductCollectionScene';
import { Button } from '../components/Button';
import { NewsletterSection } from '../sections/NewsletterSection';

export interface CollectionsProps {
  compact?: boolean;
  onSelectCollection: (slug: MaisonCollectionSlug) => void;
  onOpenProduct: (slug: string) => void;
}

export const Collections: React.FC<CollectionsProps> = ({
  compact = false,
  onSelectCollection,
  onOpenProduct,
}) => {
  return (
    <div className="bg-[#F5F0E8]">
      {/* Header + 3D Vessel Study */}
      <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
                Curated Rituals
              </p>
              <h1 className="t4-serif mt-3 text-4xl font-normal text-[#30251F] sm:text-5xl">
                Four edits shaped around hour and climate.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#554B43] sm:text-[15px]">
                Every Maison Élan formulation belongs to an intentional sequence — pairing complementary textures rather than competing active concentrations.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#30251F]/12 bg-[#EAE2D6]/65">
                <SceneCanvas
                  fallbackTitle="Collections 3D Ritual Quartet"
                  fallbackTone="light"
                  camera={{ position: [0, 0.32, 4.35], fov: 35 }}
                  compact={compact}
                  className="h-[300px] w-full sm:h-[340px]"
                >
                  <ProductCollectionScene compact={compact} />
                </SceneCanvas>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Editorial Collection Spreads */}
      <section className="mx-auto max-w-7xl divide-y divide-[#30251F]/12 px-6 sm:px-8">
        {MAISON_COLLECTIONS.map((col, idx) => {
          const items = MAISON_PRODUCTS.filter(
            (p) => p.collectionSlug === col.slug
          );
          const count = getCollectionProductCount(col.slug);
          const isReversed = idx % 2 === 1;

          return (
            <div
              key={col.id}
              className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20"
            >
              <div
                className={
                  isReversed ? 'lg:order-2 lg:col-span-6' : 'lg:col-span-6'
                }
              >
                <div className="overflow-hidden border border-[#30251F]/12 bg-[#E5DED3]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={col.image}
                      alt={col.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div
                className={
                  isReversed ? 'lg:order-1 lg:col-span-6' : 'lg:col-span-6'
                }
              >
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#928575]">
                  <span>{col.number}</span>
                  <span>·</span>
                  <span>{col.editorialTag}</span>
                  <span>·</span>
                  <span className="t4-tabular">
                    {count} {count === 1 ? 'Formulation' : 'Formulations'}
                  </span>
                </div>

                <h2 className="t4-serif mt-3 text-3xl font-normal text-[#30251F] sm:text-4xl">
                  {col.title}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#554B43]">
                  {col.description}
                </p>

                {/* Linked products inside edit */}
                <div className="mt-6 space-y-2 border-t border-[#30251F]/10 pt-5">
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8E857C]">
                    Included Inside Edit
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenProduct(item.slug)}
                        className="border border-[#30251F]/18 bg-[#FBF9F5] px-3 py-1.5 text-xs text-[#30251F] transition-colors hover:border-[#30251F]"
                      >
                        No. {item.code} {item.name} — ${item.price}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => onSelectCollection(col.slug)}
                  >
                    <span>Shop {col.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <NewsletterSection />
    </div>
  );
};
