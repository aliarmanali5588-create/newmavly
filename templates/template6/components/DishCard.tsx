import React, { useState } from 'react';
import type { DishItem } from '../data/restaurantData';

export interface DishCardProps {
  dish: DishItem;
  onReserveClick?: () => void;
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  onReserveClick,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="flex flex-col border border-[#343B2B]/14 bg-[#FFFCF5] transition-colors duration-200 hover:border-[#343B2B]/40">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#343B2B]/10 bg-[#EAE4D8]">
        {!imgErr ? (
          <img
            src={dish.image}
            alt={dish.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-xs uppercase tracking-[0.18em] text-[#77766B]">
            {dish.name}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="t6-serif text-xl font-normal text-[#343B2B] sm:text-2xl">
              {dish.name}
            </h3>
            <span className="t6-tabular shrink-0 text-sm font-medium text-[#343B2B]">
              ${dish.price}
            </span>
          </div>

          <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#B96F50]">
            {dish.category} · {dish.notes}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#55564C]">
            {dish.description}
          </p>
        </div>

        {onReserveClick && (
          <div className="mt-5 border-t border-[#343B2B]/10 pt-3.5">
            <button
              type="button"
              onClick={onReserveClick}
              className="text-[11px] uppercase tracking-[0.16em] text-[#343B2B] transition-colors hover:text-[#B96F50]"
            >
              Reserve for Tasting →
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
