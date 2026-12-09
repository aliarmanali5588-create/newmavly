import React from 'react';
import { Trash2 } from 'lucide-react';
import { QuantitySelector } from './QuantitySelector';

export interface BagLineItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  variantId: string;
  variantLabel: string;
  volume: string;
  unitPrice: number;
  quantity: number;
}

export interface CartItemProps {
  item: BagLineItem;
  onUpdateQuantity: (key: string, nextQty: number) => void;
  onRemove: (key: string) => void;
  onOpenProduct: (slug: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
  onOpenProduct,
}) => {
  return (
    <div className="flex gap-4 border-b border-[#30251F]/12 py-5 last:border-b-0">
      <button
        type="button"
        onClick={() => onOpenProduct(item.slug)}
        className="h-20 w-20 shrink-0 overflow-hidden border border-[#30251F]/12 bg-[#E5DED3]/45"
      >
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
        />
      </button>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <button
              type="button"
              onClick={() => onOpenProduct(item.slug)}
              className="t4-serif text-left text-lg leading-snug text-[#30251F] hover:text-[#928575]"
            >
              {item.name}
            </button>
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#8E857C]">
              {item.variantLabel} · {item.volume}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRemove(item.key)}
            aria-label={`Remove ${item.name} from bag`}
            className="p-1 text-[#928575] transition-colors hover:text-[#30251F]"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <QuantitySelector
            size="sm"
            quantity={item.quantity}
            onChange={(qty) => onUpdateQuantity(item.key, qty)}
          />
          <span className="t4-tabular text-xs font-medium text-[#30251F]">
            ${(item.unitPrice * item.quantity).toFixed(2)} USD
          </span>
        </div>
      </div>
    </div>
  );
};
