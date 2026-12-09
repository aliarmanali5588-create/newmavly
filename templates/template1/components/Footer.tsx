import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { AtelierPageKey } from '../data/atelierData';

interface FooterProps {
  onNavigatePage: (page: AtelierPageKey) => void;
  onScrollTop?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigatePage,
  onScrollTop,
}) => {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleBackToTop = () => {
    if (onScrollTop) {
      onScrollTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#C1B8A9]/45 bg-[#20231F] text-[#FBFAF7]">
      <ResponsiveContainer className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-[#FBFAF7]/12 pb-14 md:grid-cols-12">
          {/* Studio Brand & Description */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="t1-serif cursor-pointer text-left text-[24px] font-normal tracking-[0.14em] text-[#FBFAF7] uppercase transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B2A4]"
            >
              Atelier Nord
            </button>
            <p className="max-w-sm text-[14px] leading-[1.7] text-[#D8D1C5]/85">
              Architectural and interior practice crafting serene residences, cultural pavilions, and tactile spaces grounded in light, limestone, and enduring craft.
            </p>
          </div>

          {/* Working Page Navigation */}
          <div className="md:col-span-2 space-y-3.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A8B2A4]">
              Studio
            </p>
            <ul className="space-y-2.5 text-[14px]">
              {(
                [
                  { key: 'home', label: 'Home' },
                  { key: 'about', label: 'About' },
                  { key: 'services', label: 'Services' },
                  { key: 'contact', label: 'Contact' },
                ] as const
              ).map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onNavigatePage(item.key)}
                    className="cursor-pointer text-[#D8D1C5] transition-colors duration-150 hover:text-[#FBFAF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B2A4]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Illustrative Contact Information */}
          <div className="md:col-span-3 space-y-3.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A8B2A4]">
              Studios (Illustrative)
            </p>
            <div className="space-y-3 text-[13.5px] leading-[1.6] text-[#D8D1C5]/90">
              <div>
                <p className="font-medium text-[#FBFAF7]">Copenhagen</p>
                <p>Bredgade 45 · 1260 København K</p>
              </div>
              <div>
                <p className="font-medium text-[#FBFAF7]">Oslo</p>
                <p>Bygdøy Allé 18 · 0262 Oslo</p>
              </div>
              <p className="pt-1 text-[#A8B2A4]">studio@ateliernord.example</p>
            </div>
          </div>

          {/* Preview Social / Monograph Links */}
          <div className="md:col-span-2 space-y-3.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A8B2A4]">
              Journal
            </p>
            <div className="flex flex-col items-start gap-2.5 text-[13.5px]">
              {['Instagram', 'ArchDaily', 'LinkedIn'].map((platform) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() =>
                    setSocialNotice(
                      `${platform} external profile is illustrative in this template preview.`
                    )
                  }
                  className="cursor-pointer text-[#D8D1C5] transition-colors duration-150 hover:text-[#FBFAF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B2A4]"
                >
                  {platform}
                </button>
              ))}
            </div>
            {socialNotice && (
              <p className="pt-1 text-[11.5px] leading-[1.45] text-[#A8B2A4]">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        {/* Copyright + Back to Top */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[12px] text-[#8B8478] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Atelier Nord Architectural Studio · Illustrative Editorial Preview</p>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex cursor-pointer items-center gap-2 text-[#D8D1C5] transition-colors duration-150 hover:text-[#FBFAF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8B2A4]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>
      </ResponsiveContainer>
    </footer>
  );
};
