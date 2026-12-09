import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { MeridianPageRoute } from '../data/corporateData';
import { Button } from './Button';

export interface NavbarProps {
  activeRoute: MeridianPageRoute;
  onNavigateRoute: (route: MeridianPageRoute) => void;
  compact?: boolean;
}

const DESKTOP_NAV: { label: string; route: MeridianPageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Industries', route: 'industries' },
  { label: 'Case Studies', route: 'case-studies' },
  { label: 'Insights', route: 'insights' },
  { label: 'Leadership', route: 'leadership' },
  { label: 'Contact', route: 'contact' },
];

const MOBILE_NAV: { label: string; route: MeridianPageRoute }[] = [
  ...DESKTOP_NAV,
  { label: "Let's Talk", route: 'consultation' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigateRoute,
  compact = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (route: MeridianPageRoute) => {
    onNavigateRoute(route);
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  const isNavActive = (itemRoute: MeridianPageRoute) => {
    if (itemRoute === 'services' && activeRoute.startsWith('services/')) return true;
    if (itemRoute === 'case-studies' && activeRoute.startsWith('case-studies/')) {
      return true;
    }
    if (itemRoute === 'insights' && activeRoute.startsWith('insights/')) return true;
    return activeRoute === itemRoute;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#172B3A]/12 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="t8-display whitespace-nowrap shrink-0 cursor-pointer text-lg font-bold tracking-tight text-[#172B3A] transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5276D8]"
        >
          Meridian Partners
        </button>

        {/* Zone 2: Desktop Navigation */}
        {!compact && (
          <nav
            aria-label="Meridian Partners primary navigation"
            className="hidden items-center gap-4 xl:gap-5 lg:flex"
          >
            {DESKTOP_NAV.map((item) => {
              const active = isNavActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  data-active={active}
                  onClick={() => navigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`t8-nav-link whitespace-nowrap shrink-0 cursor-pointer text-[12.5px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5276D8] ${
                    active
                      ? 'font-semibold text-[#172B3A]'
                      : 'font-medium text-[#54606A] hover:text-[#172B3A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Let's Talk CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          {!compact && (
            <div className="hidden lg:block">
              <Button
                variant={activeRoute === 'consultation' ? 'navy' : 'primary'}
                size="sm"
                onClick={() => navigate('consultation')}
              >
                Let&apos;s Talk
              </Button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`min-h-[40px] min-w-[40px] items-center justify-center border border-[#172B3A]/20 p-2 text-[#172B3A] cursor-pointer transition-colors hover:border-[#172B3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5276D8] ${
              compact ? 'inline-flex' : 'inline-flex lg:hidden'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#172B3A]/12 bg-[#FFFFFF] px-6 py-5">
          <nav
            aria-label="Mobile navigation"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2"
          >
            {MOBILE_NAV.map((item) => {
              const active = isNavActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] border-b border-[#172B3A]/10 py-2.5 text-left text-[13px] cursor-pointer transition-colors ${
                    active
                      ? 'font-semibold text-[#5276D8]'
                      : 'font-medium text-[#172B3A] hover:text-[#5276D8]'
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
