import React from 'react';
import type { MaisonPageRoute } from './Navbar';

export interface FooterProps {
  onNavigateRoute: (route: MaisonPageRoute) => void;
  onFilterCategory: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateRoute,
  onFilterCategory,
}) => {
  return (
    <footer className="border-t border-[#30251F]/12 bg-[#211F1C] text-[#F5F0E8]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="t4-serif text-2xl tracking-[0.18em] uppercase text-[#FBF9F5]"
            >
              MAISON ÉLAN
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B9AA98]">
              Every ritual, thoughtfully refined. Small-batch botanical skincare housed in architectural frosted glass and stoneware.
            </p>
            <p className="mt-6 text-[10.5px] uppercase tracking-[0.2em] text-[#928575]">
              Paris · Montreal · Botanical Atelier
            </p>
          </div>

          {/* Formulations Column */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#C8B69B]">
              Formulations
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#E5DED3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('shop')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  All Formulations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('Serums')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  Serums
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('Moisturizers')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  Moisturizers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('Facial Oils')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  Facial Oils
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterCategory('Sets')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  Discovery Sets
                </button>
              </li>
            </ul>
          </div>

          {/* House Column */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#C8B69B]">
              The House
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#E5DED3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('collections')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  Curated Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('about')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  Our Philosophy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('contact')}
                  className="transition-colors hover:text-[#FBF9F5]"
                >
                  Customer Care
                </button>
              </li>
            </ul>
          </div>

          {/* Care Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#C8B69B]">
              Client Concierge
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#B9AA98]">
              Routine consultations & vessel refill inquiries:
            </p>
            <p className="mt-2 text-xs text-[#FBF9F5]">care@maisonelan.example</p>
            <p className="mt-1 text-xs text-[#928575]">
              Monday – Friday · 9:00 – 17:30 EST
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F0E8]/12 pt-8 text-[11px] uppercase tracking-[0.16em] text-[#928575] sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Maison Élan. All formulations illustrative.</span>
          <div className="flex flex-wrap gap-6">
            <button
              type="button"
              onClick={() => onNavigateRoute('about')}
              className="hover:text-[#F5F0E8]"
            >
              Ingredient Standards
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute('contact')}
              className="hover:text-[#F5F0E8]"
            >
              Shipping & Refills
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
