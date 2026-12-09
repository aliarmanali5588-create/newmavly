import React from 'react';
import { SceneCanvas } from '../../shared/SceneCanvas';
import {
  ProductDetailScene,
  type ProductVesselType,
} from '../scenes/ProductDetailScene';

export interface ProductViewerProps {
  vesselType: ProductVesselType;
  productName: string;
  compact?: boolean;
  className?: string;
}

export const ProductViewer: React.FC<ProductViewerProps> = ({
  vesselType,
  productName,
  compact = false,
  className = 'h-[420px] sm:h-[500px] w-full',
}) => {
  return (
    <div className="relative border border-[#30251F]/12 bg-[#EAE2D6]/60">
      <SceneCanvas
        fallbackTitle={`${productName} 3D Study`}
        fallbackTone="light"
        camera={{ position: [0, 0.35, 3.8], fov: 36 }}
        compact={compact}
        className={className}
      >
        <ProductDetailScene vesselType={vesselType} compact={compact} />
      </SceneCanvas>

      <div className="pointer-events-none flex items-center justify-between border-t border-[#30251F]/10 bg-[#FBF9F5]/90 px-4 py-2.5 text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
        <span>Interactive 3D Packaging Study</span>
        <span>Drag to Inspect Vessel</span>
      </div>
    </div>
  );
};
