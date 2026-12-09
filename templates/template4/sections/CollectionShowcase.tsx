import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MAISON_COLLECTIONS,
  getCollectionProductCount,
} from '../data/collections';
import type { MaisonCollectionSlug } from '../data/products';
import { SectionHeading } from '../components/SectionHeading';
import { SceneCanvas } from '../../shared/SceneCanvas';
import { ProductCollectionScene } from '../scenes/ProductCollectionScene';

export interface CollectionShowcaseProps {
  compact?: boolean;
  onSelectCollection: (slug: MaisonCollectionSlug) => void;
  onOpenCollectionsPage: () => void;
}

export const CollectionShowcase: React.FC<CollectionShowcaseProps> = ({
  compact = false,
  onSelectCollection,
  onOpenCollectionsPage,
}) => {
  return (
    <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Interactive 3D Collection Ensemble */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="03 · Curated Edits"
              title="Rituals composed by climate and hour."
              description="Explore curated pairings crafted around morning barrier prep, deep evening oil layering, and carry-on essentials."
            />

            <div className="mt-8 overflow-hidden border border-[#30251F]/12 bg-[#EAE2D6]/65">
              <SceneCanvas
                fallbackTitle="Maison Élan Ritual Pairing 3D"
                fallbackTone="light"
                camera={{ position: [0, 0.35, 4.35], fov: 35 }}
                compact={compact}
                className="h-[310px] w-full sm:h-[360px]"
              >
                <ProductCollectionScene compact={compact} />
              </SceneCanvas>
              <div className="flex items-center justify-between border-t border-[#30251F]/10 bg-[#FBF9F5] px-4 py-2.5 text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                <span>Ritual Pairing Ensemble</span>
                <button
                  type="button"
                  onClick={onOpenCollectionsPage}
                  className="text-[#30251F] hover:text-[#928575]"
                >
                  All Edits →
                </button>
              </div>
            </div>
          </div>

          {/* 4 Collection Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {MAISON_COLLECTIONS.map((col) => {
              const count = getCollectionProductCount(col.slug);
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onSelectCollection(col.slug)}
                  className="group flex flex-col overflow-hidden border border-[#30251F]/12 bg-[#F5F0E8]/60 text-left transition-colors duration-200 hover:border-[#30251F]/40"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#30251F]/10 bg-[#E5DED3]">
                    <img
                      src={col.image}
                      alt={col.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.18em] text-[#928575]">
                        <span>{col.number} · {col.editorialTag}</span>
                        <span className="t4-tabular">
                          {count} {count === 1 ? 'Item' : 'Items'}
                        </span>
                      </div>
                      <h3 className="t4-serif mt-2 text-2xl text-[#30251F]">
                        {col.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#554B43]">
                        {col.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#30251F]">
                      <span>Explore Edit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
