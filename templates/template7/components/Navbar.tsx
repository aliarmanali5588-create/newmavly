import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AetherPageRoute } from '../data/resortData';
import { Button } from './Button';

export interface NavbarProps {
  activeRoute: AetherPageRoute;
  onNavigateRoute: (route: AetherPageRoute) => void;
  compact?: boolean;
}

const NAV_ITEMS: { label: string; route: AetherPageRoute }[] = [
  { label: 'Stay', route: 'home' },
  { label: 'Rooms', route: 'rooms' },
  { label: 'Experiences', route: 'experiences' },
  { label: 'Gallery', route: 'gallery' },
  { label: 'Our Story', route: 'about' },
  { label: 'Location', route: 'location' },
];

const MOBILE_DRAWER_ITEMS: { label: string; route: AetherPageRoute }[] = [
  ...NAV_ITEMS,
  { label: 'Book Your Stay', route: 'booking' },
  { label: 'Contact', route: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigateRoute,
  compact = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (route: AetherPageRoute) => {
    onNavigateRoute(route);
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isRouteActive = (itemRoute: AetherPageRoute) => {
    if (itemRoute === 'rooms' && activeRoute.startsWith('rooms/')) return true;
    return activeRoute === itemRoute;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#303C32]/14 bg-[#F8F6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="t7-serif whitespace-nowrap shrink-0 text-2xl font-normal tracking-[0.06em] text-[#303C32] cursor-pointer transition-opacity duration-200 hover:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#697A64]"
        >
          Aether Stay
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        {!compact && (
          <nav
            aria-label="Aether Stay primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  data-active={active}
                  onClick={() => navigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`t7-nav-link whitespace-nowrap shrink-0 cursor-pointer text-[11.5px] uppercase tracking-[0.16em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#697A64] ${
                    active
                      ? 'font-semibold text-[#303C32]'
                      : 'text-[#5A5E56] hover:text-[#303C32]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Prominent Primary Booking CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {!compact && (
            <div className="hidden lg:block">
              <Button
                variant={activeRoute === 'booking' ? 'primary' : 'accent'}
                size="sm"
                onClick={() => navigate('booking')}
              >
                Book Your Stay
              </Button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`min-h-[40px] min-w-[40px] items-center justify-center border border-[#303C32]/25 p-2 text-[#303C32] cursor-pointer transition-colors hover:border-[#303C32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#697A64] ${
              compact ? 'inline-flex' : 'inline-flex lg:hidden'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#303C32]/14 bg-[#F8F6F0] px-6 py-5">
          <nav
            aria-label="Mobile navigation"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2"
          >
            {MOBILE_DRAWER_ITEMS.map((item) => {
              const active = isRouteActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] border-b border-[#303C32]/10 py-2.5 text-left text-xs uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                    active
                      ? 'font-semibold text-[#697A64]'
                      : 'text-[#303C32] hover:text-[#697A64]'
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
