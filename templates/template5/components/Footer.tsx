import React from 'react';
import type { NorthstarPageRoute } from './Navbar';

export interface FooterProps {
  onNavigateRoute: (route: NorthstarPageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  return (
    <footer className="border-t border-white/12 bg-[#111315] text-[#F4F2ED]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Studio Lockup */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="t5-display text-2xl font-bold tracking-[0.18em] uppercase text-[#F4F2ED]"
            >
              NORTHSTAR STUDIO
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#969A9E]">
              Creative direction for what comes next. Independent brand architecture, spatial 3D systems, and digital storytelling.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#FF613F]">
              Brand Identity · Digital Experiences · Creative Development
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#969A9E]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['Home', 'home'],
                  ['Work', 'work'],
                  ['Services', 'services'],
                  ['About', 'about'],
                  ['Contact', 'contact'],
                ] as const
              ).map(([label, route]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(route)}
                    className="text-[#F4F2ED]/85 transition-colors hover:text-[#FF613F]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Inquiries & Demo Social */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#969A9E]">
              Inquiries
            </h3>
            <p className="mt-4 text-sm text-[#F4F2ED]">
              hello@northstar-demo.example
            </p>
            <p className="mt-1 text-xs text-[#969A9E]">
              Illustrative studio contact address
            </p>

            <div className="mt-6">
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#969A9E]">
                Channels (Preview Links)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-5 text-xs uppercase tracking-[0.15em] text-[#F4F2ED]/80">
                <button
                  type="button"
                  onClick={() => onNavigateRoute('work')}
                  className="hover:text-[#FF613F]"
                >
                  Archive
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('services')}
                  className="hover:text-[#FF613F]"
                >
                  Capabilities
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('contact')}
                  className="hover:text-[#FF613F]"
                >
                  Brief Form
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-[11px] uppercase tracking-[0.16em] text-[#969A9E] sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Northstar Studio · Fictional Agency Showcase
          </span>
          <span>All work studies are illustrative demonstration concepts</span>
        </div>
      </div>
    </footer>
  );
};
