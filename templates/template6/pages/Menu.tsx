import React, { useMemo } from 'react';
import {
  MENU_CATEGORIES,
  SAFFRON_MENU,
  type MenuCategory,
} from '../data/restaurantData';
import { DishCard } from '../components/DishCard';
import { ReservationCTASection } from '../sections/ReservationCTASection';

export interface MenuProps {
  selectedCategory: 'All' | MenuCategory;
  onSelectCategory: (cat: 'All' | MenuCategory) => void;
  onReserveTable: () => void;
  onContact: () => void;
}

export const Menu: React.FC<MenuProps> = ({
  selectedCategory,
  onSelectCategory,
  onReserveTable,
  onContact,
}) => {
  const filterTabs: ('All' | MenuCategory)[] = ['All', ...MENU_CATEGORIES];

  const dishes = useMemo(() => {
    if (selectedCategory === 'All') return SAFFRON_MENU;
    return SAFFRON_MENU.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#F5F1E8]">
      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
            Seasonal Carte & Tasting Notes
          </p>
          <h1 className="t6-serif mt-3 text-4xl font-normal text-[#343B2B] sm:text-5xl">
            Evening Dinner Menu
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#55564C] sm:text-base">
            Prepared daily around wild coastal landings, orchard fruits, and small-producer Mediterranean harvests. Prices shown in USD for illustrative presentation.
          </p>

          {/* Local Interactive Menu Category Switcher */}
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter seasonal menu courses"
          >
            {filterTabs.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(cat)}
                  className={`border px-4 py-2 text-xs uppercase tracking-[0.15em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'border-[#343B2B] bg-[#343B2B] text-[#FFFCF5]'
                      : 'border-[#343B2B]/20 bg-[#F5F1E8]/60 text-[#343B2B] hover:border-[#343B2B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onReserveClick={onReserveTable}
            />
          ))}
        </div>
      </section>

      <ReservationCTASection
        onReserveTable={onReserveTable}
        onContactConcierge={onContact}
      />
    </div>
  );
};
