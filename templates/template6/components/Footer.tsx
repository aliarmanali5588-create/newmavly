import React from 'react';
import { SAFFRON_INFO, type SaffronPageRoute } from '../data/restaurantData';

export interface FooterProps {
  onNavigateRoute: (route: SaffronPageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  return (
    <footer className="border-t border-[#343B2B]/14 bg-[#252622] text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="t6-serif text-3xl font-normal tracking-[0.04em] text-[#FFFCF5]"
            >
              Saffron Table
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A5A88E]">
              Contemporary fine dining dedicated to warm hospitality, ceramic craftsmanship, and peak seasonal harvests.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['Our Story', 'story'],
                  ['Seasonal Menu', 'menu'],
                  ['Our Chef', 'chef'],
                  ['Dining Experience', 'experience'],
                  ['Gallery', 'gallery'],
                ] as const
              ).map(([label, route]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(route)}
                    className="text-[#F5F1E8]/85 transition-colors hover:text-[#FFFCF5]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
              Visit & Hours
            </h3>
            <p className="mt-4 text-sm text-[#FFFCF5]">{SAFFRON_INFO.street}</p>
            <p className="text-sm text-[#A5A88E]">{SAFFRON_INFO.city}</p>
            <p className="mt-3 text-xs text-[#F5F1E8]/80">{SAFFRON_INFO.phone}</p>
            <p className="mt-1 text-xs text-[#A5A88E]">{SAFFRON_INFO.email}</p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
              Table Service
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('reservations')}
                  className="text-[#FFFCF5] underline decoration-[#B96F50] underline-offset-4 hover:text-[#B96F50]"
                >
                  Reserve a Table
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('contact')}
                  className="text-[#F5F1E8]/85 hover:text-[#FFFCF5]"
                >
                  Contact Concierge
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-[11px] uppercase tracking-[0.16em] text-[#A5A88E] sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Saffron Table · {SAFFRON_INFO.disclaimer}
          </span>
          <span>Wednesday – Sunday Dinner Service</span>
        </div>
      </div>
    </footer>
  );
};
