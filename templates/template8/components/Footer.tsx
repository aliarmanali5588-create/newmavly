import React from 'react';
import {
  MERIDIAN_CONTACT_INFO,
  type MeridianPageRoute,
} from '../data/corporateData';

export interface FooterProps {
  onNavigateRoute: (route: MeridianPageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  return (
    <footer className="border-t border-[#172B3A]/12 bg-[#101E29] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="t8-display cursor-pointer text-xl font-bold tracking-tight text-[#FFFFFF] transition-opacity hover:opacity-80"
            >
              Meridian Partners
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E5E8EB]/75">
              Corporate strategy, management advisory, and operational execution built for established enterprises navigating structural growth.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8EEF9]">
              Advisory Practice
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['About the Firm', 'about'],
                  ['Advisory Services', 'services'],
                  ['Industries Served', 'industries'],
                  ['Case Studies', 'case-studies'],
                  ['Business Insights', 'insights'],
                ] as const
              ).map(([label, route]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(route)}
                    className="cursor-pointer text-[#E5E8EB]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8EEF9]">
              Sample Office
            </h3>
            <p className="mt-4 text-sm text-[#FFFFFF]">
              {MERIDIAN_CONTACT_INFO.addressLine1}
            </p>
            <p className="text-sm text-[#E5E8EB]/75">
              {MERIDIAN_CONTACT_INFO.addressLine2}
            </p>
            <p className="t8-tabular mt-3 text-xs text-[#E5E8EB]/85">
              {MERIDIAN_CONTACT_INFO.phone}
            </p>
            <p className="mt-1 text-xs text-[#E5E8EB]/75">
              {MERIDIAN_CONTACT_INFO.email}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8EEF9]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('consultation')}
                  className="cursor-pointer font-medium text-[#E8EEF9] underline decoration-[#5276D8] underline-offset-4 transition-colors hover:text-[#FFFFFF]"
                >
                  Let&apos;s Talk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('leadership')}
                  className="cursor-pointer text-[#E5E8EB]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  Leadership Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('contact')}
                  className="cursor-pointer text-[#E5E8EB]/80 transition-colors hover:text-[#FFFFFF]"
                >
                  Contact Office
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#FFFFFF]/12 pt-8 text-xs text-[#E5E8EB]/65 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Meridian Partners · {MERIDIAN_CONTACT_INFO.disclaimer}
          </span>
          <span>Corporate Business &amp; Strategic Advisory</span>
        </div>
      </div>
    </footer>
  );
};
