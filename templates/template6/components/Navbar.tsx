import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SaffronPageRoute } from '../data/restaurantData';
import { Button } from './Button';

export interface NavbarProps {
  activeRoute: SaffronPageRoute;
  onNavigateRoute: (route: SaffronPageRoute) => void;
  compact?: boolean;
}

const PRIMARY_NAV: { label: string; route: SaffronPageRoute }[] = [
  { label: 'Our Story', route: 'story' },
  { label: 'Menu', route: 'menu' },
  { label: 'Our Chef', route: 'chef' },
  { label: 'Experience', route: 'experience' },
  { label: 'Gallery', route: 'gallery' },
];

const MOBILE_ALL_LINKS: { label: string; route: SaffronPageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Our Story', route: 'story' },
  { label: 'Menu', route: 'menu' },
  { label: 'Our Chef', route: 'chef' },
  { label: 'Dining Experience', route: 'experience' },
  { label: 'Gallery', route: 'gallery' },
  { label: 'Reservations', route: 'reservations' },
  { label: 'Contact', route: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigateRoute,
  compact = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (route: SaffronPageRoute) => {
    onNavigateRoute(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#343B2B]/14 bg-[#F5F1E8]/95 backdrop-blur-md">
      {/* Optional subtle hospitality announcement strip */}
      <div className="border-b border-[#343B2B]/10 bg-[#343B2B] px-4 py-1.5 text-center text-[10.5px] uppercase tracking-[0.18em] text-[#FFFCF5]">
        <span>Seasonal Tasting Service · Wednesday through Sunday</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="t6-serif whitespace-nowrap shrink-0 text-2xl font-normal tracking-[0.04em] text-[#343B2B] transition-opacity hover:opacity-75"
        >
          Saffron Table
        </button>

        {/* Zone 2: Clean 5-link Navigation */}
        {!compact && (
          <nav
            aria-label="Saffron Table navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  data-active={isActive}
                  onClick={() => navigate(item.route)}
                  className={`t6-nav-link whitespace-nowrap shrink-0 text-xs uppercase tracking-[0.15em] transition-colors ${
                    isActive
                      ? 'font-medium text-[#343B2B]'
                      : 'text-[#55564C] hover:text-[#343B2B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Single Primary Action + Mobile Drawer */}
        <div className="flex items-center gap-3 shrink-0">
          {!compact && (
            <div className="hidden lg:block">
              <Button
                variant={activeRoute === 'reservations' ? 'accent' : 'primary'}
                size="sm"
                onClick={() => navigate('reservations')}
              >
                Reserve a Table
              </Button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle restaurant menu"
            aria-expanded={mobileOpen}
            className={`border border-[#343B2B]/25 p-2 text-[#343B2B] ${
              compact ? 'inline-flex' : 'inline-flex lg:hidden'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#343B2B]/14 bg-[#FFFCF5] px-6 py-5">
          <nav className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {MOBILE_ALL_LINKS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`border-b border-[#343B2B]/10 pb-2.5 text-left text-xs uppercase tracking-[0.16em] ${
                    isActive ? 'font-semibold text-[#B96F50]' : 'text-[#343B2B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
