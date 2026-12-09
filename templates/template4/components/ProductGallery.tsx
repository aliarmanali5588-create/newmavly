import React, { useState } from 'react';
import { Box, Image as ImageIcon } from 'lucide-react';
import type { MaisonProduct } from '../data/products';
import { ProductViewer } from './ProductViewer';

export interface ProductGalleryProps {
  product: MaisonProduct;
  compact?: boolean;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  product,
  compact = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'gallery' | '3d'>('gallery');

  const activeImage =
    product.galleryImages[activeIndex] ?? product.galleryImages[0];

  return (
    <div className="space-y-4">
      {/* Gallery / Interactive 3D Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#30251F]/10 pb-3">
        <span className="t4-tabular text-[11px] uppercase tracking-[0.18em] text-[#928575]">
          Formulation No. {product.code}
        </span>

        <div className="inline-flex border border-[#30251F]/20 bg-[#FBF9F5]">
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.15em] transition-colors ${
              viewMode === 'gallery'
                ? 'bg-[#30251F] text-[#FBF9F5]'
                : 'text-[#554B43] hover:text-[#30251F]'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Photography</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.15em] transition-colors ${
              viewMode === '3d'
                ? 'bg-[#30251F] text-[#FBF9F5]'
                : 'text-[#554B43] hover:text-[#30251F]'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>3D Vessel</span>
          </button>
        </div>
      </div>

      {/* Main Stage */}
      {viewMode === '3d' ? (
        <ProductViewer
          vesselType={product.vesselType}
          productName={product.name}
          compact={compact}
          className="h-[380px] w-full sm:h-[470px]"
        />
      ) : (
        <div className="overflow-hidden border border-[#30251F]/12 bg-[#E5DED3]/45">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="border-t border-[#30251F]/10 bg-[#FBF9F5] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[#8E857C]">
            {activeImage.caption}
          </div>
        </div>
      )}

      {/* Thumbnails */}
      <div className="grid grid-cols-2 gap-2.5 min-[380px]:grid-cols-3 sm:grid-cols-4 sm:gap-3">
        {product.galleryImages.map((img, idx) => {
          const isSelected = viewMode === 'gallery' && activeIndex === idx;
          return (
            <button
              key={img.caption}
              type="button"
              onClick={() => {
                setViewMode('gallery');
                setActiveIndex(idx);
              }}
              className={`overflow-hidden border transition-colors ${
                isSelected
                  ? 'border-[#30251F]'
                  : 'border-[#30251F]/14 opacity-75 hover:border-[#30251F]/50 hover:opacity-100'
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E5DED3]/40">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setViewMode('3d')}
          className={`flex aspect-[4/3] flex-col items-center justify-center gap-1 border text-[10px] uppercase tracking-[0.15em] transition-colors ${
            viewMode === '3d'
              ? 'border-[#30251F] bg-[#30251F] text-[#FBF9F5]'
              : 'border-[#30251F]/16 bg-[#FBF9F5] text-[#554B43] hover:border-[#30251F]/50'
          }`}
        >
          <Box className="h-4 w-4" />
          <span>3D Study</span>
        </button>
      </div>
    </div>
  );
};
