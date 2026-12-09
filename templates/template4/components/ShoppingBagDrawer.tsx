import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ShoppingBag, X } from 'lucide-react';
import { CartItem, type BagLineItem } from './CartItem';
import { Button } from './Button';

export interface ShoppingBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagLineItem[];
  onUpdateQuantity: (key: string, nextQty: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
  onBrowseShop: () => void;
  onOpenProduct: (slug: string) => void;
}

const COMPLIMENTARY_THRESHOLD = 120;

export const ShoppingBagDrawer: React.FC<ShoppingBagDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onBrowseShop,
  onOpenProduct,
}) => {
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForGift = Math.max(0, COMPLIMENTARY_THRESHOLD - subtotal);
  const giftProgress = Math.min(100, (subtotal / COMPLIMENTARY_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#211F1C]/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 z-50 flex h-[100dvh] w-full max-w-md flex-col border-l border-[#30251F]/16 bg-[#FBF9F5] text-[#30251F] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#30251F]/12 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 shrink-0 text-[#30251F]" />
                <h2 className="t4-serif truncate text-2xl font-normal text-[#30251F]">
                  Your Bag
                </h2>
                <span className="t4-tabular shrink-0 text-xs uppercase tracking-[0.16em] text-[#8E857C]">
                  ({totalCount})
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#554B43] transition-colors hover:text-[#30251F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Complimentary Vial Threshold */}
            <div className="border-b border-[#30251F]/10 bg-[#F5F0E8] px-6 py-3.5">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#554B43]">
                {remainingForGift === 0
                  ? 'Complimentary botanical travel vial unlocked'
                  : `Add $${remainingForGift.toFixed(0)} USD more for a complimentary botanical travel vial`}
              </p>
              <div className="mt-2 h-1 w-full bg-[#E5DED3]">
                <div
                  className="h-full bg-[#30251F] transition-all duration-300"
                  style={{ width: `${giftProgress}%` }}
                />
              </div>
            </div>

            {/* Bag Items */}
            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <p className="t4-serif text-2xl text-[#30251F]">
                    Your ritual bag is empty.
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#8E857C]">
                    Explore cold-processed botanical serums, porcelain barrier creams, and discovery travel edits.
                  </p>
                  <Button
                    variant="primary"
                    size="md"
                    className="mt-6"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                  >
                    Explore Formulations
                  </Button>
                </div>
              ) : (
                <div>
                  {items.map((item) => (
                    <CartItem
                      key={item.key}
                      item={item}
                      onUpdateQuantity={onUpdateQuantity}
                      onRemove={onRemoveItem}
                      onOpenProduct={(slug) => {
                        onClose();
                        onOpenProduct(slug);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Footer / Subtotal & Demo Checkout */}
            {items.length > 0 && (
              <div className="border-t border-[#30251F]/12 bg-[#F5F0E8] px-6 py-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#8E857C]">
                  <span>Estimated Subtotal</span>
                  <span className="t4-tabular text-base font-medium text-[#30251F]">
                    ${subtotal.toFixed(2)} USD
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#8E857C]">
                  Frontend preview bag — quantities persist locally in your browser without processing live payments.
                </p>

                {checkoutNotice ? (
                  <div className="mt-4 border border-[#30251F]/20 bg-[#FBF9F5] p-3.5 text-xs text-[#30251F]">
                    <div className="flex items-center gap-2 font-medium uppercase tracking-[0.12em]">
                      <Check className="h-3.5 w-3.5 text-[#30251F]" />
                      <span>Preview Checkout Summary Prepared</span>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-[#554B43]">
                      Storefront preview only — no real order was submitted.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCheckoutNotice(false)}
                      className="mt-2.5 text-[10.5px] uppercase tracking-[0.14em] text-[#928575] underline hover:text-[#30251F]"
                    >
                      Continue Editing Bag
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      onClick={() => setCheckoutNotice(true)}
                    >
                      Proceed to Preview Checkout
                    </Button>
                    <button
                      type="button"
                      onClick={onClearBag}
                      className="w-full py-1.5 text-center text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C] transition-colors hover:text-[#30251F]"
                    >
                      Clear Shopping Bag
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
