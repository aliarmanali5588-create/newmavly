import React, { useState } from 'react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { MonographPageRoute } from '../data/monographData';

interface FooterProps {
  onNavigateRoute: (route: MonographPageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  return (
    <footer className="border-t border-[rgba(17,17,17,0.14)] bg-[#111111] text-[#F4F1EA]">
      <ResponsiveContainer className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 md:grid-cols-12">
          {/* Editorial Wordmark & Positioning */}
          <div className="space-y-4 md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6E56B]"
            >
              <span className="t3-sans text-[18px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EA]">
                MONOGRAPH
              </span>
            </button>
            <p className="max-w-[34ch] t3-editorial text-[24px] leading-[1.2] text-[#E7E3DA]">
              Independent thinking. Distinctive forms.
            </p>
            <p className="t3-mono text-[11px] uppercase tracking-[0.16em] text-[#77746D]">
              Creative Direction · Visual Identity · Digital Exhibition
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3 md:col-span-3">
            <p className="t3-eyebrow text-[#C6E56B]">Navigation</p>
            <ul className="space-y-2.5 text-[14px] text-[#E7E3DA]/80">
              {(
                [
                  { route: 'home', label: 'Home' },
                  { route: 'work', label: 'Work' },
                  { route: 'about', label: 'About' },
                  { route: 'contact', label: 'Contact' },
                ] as const
              ).map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(item.route)}
                    className="cursor-pointer transition-colors hover:text-[#C6E56B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6E56B]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Desk & Demo Social Links */}
          <div className="space-y-3 md:col-span-4">
            <p className="t3-eyebrow text-[#77746D]">Practice &amp; Inquiries</p>
            <p className="text-[14px] text-[#F4F1EA]">
              studio@monograph.example{' '}
              <span className="t3-mono text-[11px] text-[#77746D]">
                (Illustrative)
              </span>
            </p>
            <p className="text-[13px] text-[#E7E3DA]/70">
              Zurich / Copenhagen — Remote Collaboration (Illustrative Studio Location)
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-[12.5px] text-[#E7E3DA]/80">
              {['Instagram (Demo)', 'Are.na (Demo)', 'Behance (Demo)'].map(
                (label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() =>
                      setSocialNotice(
                        `${label} link is a local illustrative placeholder inside this template preview.`
                      )
                    }
                    className="cursor-pointer border-b border-white/20 pb-0.5 transition-colors hover:border-[#C6E56B] hover:text-[#C6E56B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6E56B]"
                  >
                    {label}
                  </button>
                )
              )}
            </div>

            {socialNotice && (
              <p role="status" className="pt-1 t3-mono text-[11px] text-[#C6E56B]">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-7 text-[12px] text-[#77746D] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Monograph Studio · Illustrative Creative Portfolio</p>
          <p className="t3-mono text-[11px] uppercase tracking-[0.14em] text-[#E7E3DA]/65">
            Template Edition 03
          </p>
        </div>
      </ResponsiveContainer>
    </footer>
  );
};
