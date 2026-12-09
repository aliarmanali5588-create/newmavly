import React from 'react';
import {
  AETHER_LOCATION_INFO,
  type AetherPageRoute,
} from '../data/resortData';

export interface FooterProps {
  onNavigateRoute: (route: AetherPageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  return (
    <footer className="border-t border-[#303C32]/14 bg-[#303C32] text-[#F8F6F0]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="t7-serif cursor-pointer text-3xl font-normal tracking-[0.04em] !text-[#F8F6F0] transition-opacity hover:opacity-80"
            >
              Aether Stay
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#D5D5CB]/85">
              A quiet architectural retreat sculpted in limestone, brushed cedar, and mountain air for unhurried rest.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D5D5CB]">
              The Sanctuary
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['Stay Overview', 'home'],
                  ['Rooms & Suites', 'rooms'],
                  ['Curated Experiences', 'experiences'],
                  ['Visual Gallery', 'gallery'],
                  ['Our Story', 'about'],
                ] as const
              ).map(([label, route]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(route)}
                    className="cursor-pointer text-[#E9E1D3]/85 transition-colors hover:text-[#F8F6F0]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D5D5CB]">
              Sample Location
            </h3>
            <p className="mt-4 text-sm text-[#F8F6F0]">
              {AETHER_LOCATION_INFO.addressLine1}
            </p>
            <p className="text-sm text-[#D5D5CB]/85">
              {AETHER_LOCATION_INFO.addressLine2}
            </p>
            <p className="t7-tabular mt-3 text-xs text-[#E9E1D3]/85">
              {AETHER_LOCATION_INFO.phone}
            </p>
            <p className="mt-1 text-xs text-[#D5D5CB]/80">
              {AETHER_LOCATION_INFO.email}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D5D5CB]">
              Guest Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('booking')}
                  className="cursor-pointer text-[#F8F6F0] underline decoration-[#D5D5CB]/60 underline-offset-4 transition-colors hover:text-[#D5D5CB]"
                >
                  Book Your Stay
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('location')}
                  className="cursor-pointer text-[#E9E1D3]/85 transition-colors hover:text-[#F8F6F0]"
                >
                  Arrival & Directions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('contact')}
                  className="cursor-pointer text-[#E9E1D3]/85 transition-colors hover:text-[#F8F6F0]"
                >
                  Contact Concierge
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#F8F6F0]/12 pt-8 text-[11px] uppercase tracking-[0.16em] text-[#D5D5CB]/80 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Aether Stay · {AETHER_LOCATION_INFO.disclaimer}
          </span>
          <span>Seasonal Retreat Sanctuary</span>
        </div>
      </div>
    </footer>
  );
};
