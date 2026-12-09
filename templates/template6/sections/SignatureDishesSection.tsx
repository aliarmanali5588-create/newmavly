import React from 'react';
import { SAFFRON_MENU } from '../data/restaurantData';
import { SectionHeading } from '../components/SectionHeading';
import { DishCard } from '../components/DishCard';
import { Button } from '../components/Button';

export interface SignatureDishesSectionProps {
  onOpenMenu: () => void;
  onReserveTable: () => void;
}

export const SignatureDishesSection: React.FC<SignatureDishesSectionProps> = ({
  onOpenMenu,
  onReserveTable,
}) => {
  const featured = SAFFRON_MENU.filter((d) => d.featured);

  return (
    <section className="border-b border-[#343B2B]/14 bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="02 · Signature Creations"
            title="Plates shaped by afternoon harvest."
            description="Highlights from our current seasonal menu showcasing golden thread saffron infusions, coastal line catches, and stone-baked fruit tarts."
          />
          <Button variant="secondary" size="md" onClick={onOpenMenu}>
            Full Seasonal Menu
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onReserveClick={onReserveTable}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
