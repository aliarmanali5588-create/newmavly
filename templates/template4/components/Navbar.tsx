import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AnnouncementBar } from './AnnouncementBar';

export type MaisonPageRoute =
  | 'home'
  | 'shop'
  | 'collections'
  | 'about'
  | 'contact'
  | `product/${string}`;

export interface NavbarProps {
  activeRoute: MaisonPageRoute;
  onNavigateRoute: (route: MaisonPageRoute) => void;
  onSearchSubmit: (query: string) => void;
  bagCount: number;
  onOpenBag: () => void;
  compact?: boolean;
}

const NAV_LINKS: { label: string; route: MaisonPageRoute }[] = [
  { label: 'Shop', route: 'shop' },
  { label: 'Collections', route: 'collections' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigateRoute,
  onSearchSubmit,
  bagCount,
  onOpenBag,
  compact = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchDraft, setSearchDraft] = useState('');

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchDraft.trim());
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#30251F]/12 bg-[#F5F0E8]/95 backdrop-blur-md">
      <AnnouncementBar onExploreRitual={() => onNavigateRoute('collections')} />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-8 sm:py-4">
        {/* Left Navigation (Desktop) or Menu Trigger (Mobile) */}
        <div className="flex items-center gap-3 sm:gap-7">
          {compact ? (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center text-[#30251F]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          ) : (
            <nav aria-label="Maison Élan primary navigation" className="hidden items-center gap-7 md:flex">
              {NAV_LINKS.map((item) => {
                const isActive =
                  activeRoute === item.route ||
                  (item.route === 'shop' && activeRoute.startsWith('product/'));
                return (
                  <button
                    key={item.route}
                    type="button"
                    data-active={isActive}
                    onClick={() => onNavigateRoute(item.route)}
                    className={`t4-link-underline text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      isActive ? 'text-[#30251F]' : 'text-[#554B43] hover:text-[#30251F]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}

          {!compact && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center text-[#30251F] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>

        {/* Center Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            onNavigateRoute('home');
            setMobileMenuOpen(false);
          }}
          className="t4-serif shrink-0 whitespace-nowrap text-[15px] tracking-[0.12em] uppercase text-[#30251F] transition-opacity hover:opacity-75 min-[390px]:text-lg sm:text-2xl sm:tracking-[0.18em]"
        >
          MAISON ÉLAN
        </button>

        {/* Right Actions: Search + Bag */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-5">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search formulations"
            className="inline-flex h-9 w-9 items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#554B43] transition-colors hover:text-[#30251F] sm:h-auto sm:w-auto"
          >
            <Search className="h-4 w-4" />
            {!compact && <span className="hidden sm:inline">Search</span>}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label="Open shopping bag"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#30251F]/22 bg-[#FBF9F5] px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#30251F] transition-colors hover:border-[#30251F] sm:gap-2 sm:px-3 sm:tracking-[0.16em]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="t4-tabular">Bag ({bagCount})</span>
          </button>
        </div>
      </div>

      {/* Expandable Search Tray */}
      {searchOpen && (
        <div className="border-t border-[#30251F]/10 bg-[#FBF9F5] px-5 py-3 sm:px-8">
          <form
            onSubmit={handleSubmitSearch}
            className="mx-auto flex max-w-3xl items-center gap-3"
          >
            <Search className="h-4 w-4 shrink-0 text-[#928575]" />
            <input
              type="text"
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              placeholder="Search Élan Renewal Serum, cleansers, camellia..."
              autoFocus
              className="w-full bg-transparent py-1.5 text-sm text-[#30251F] placeholder:text-[#8E857C] focus:outline-none"
            />
            <button
              type="submit"
              className="border border-[#30251F] bg-[#30251F] px-4 py-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#FBF9F5]"
            >
              Find
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search tray"
              className="p-1 text-[#8E857C] hover:text-[#30251F]"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#30251F]/12 bg-[#FBF9F5] px-6 py-5">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  onNavigateRoute(item.route);
                  setMobileMenuOpen(false);
                }}
                className={`border-b border-[#30251F]/8 pb-2.5 text-left text-xs uppercase tracking-[0.18em] ${
                  activeRoute === item.route ? 'font-medium text-[#30251F]' : 'text-[#554B43]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
