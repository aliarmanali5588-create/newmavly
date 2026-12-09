import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';

export type NorthstarPageRoute =
  | 'home'
  | 'work'
  | 'services'
  | 'about'
  | 'contact'
  | `work/${string}`;

export interface NavbarProps {
  activeRoute: NorthstarPageRoute;
  onNavigateRoute: (route: NorthstarPageRoute) => void;
  compact?: boolean;
}

const CENTER_LINKS: { label: string; route: NorthstarPageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Work', route: 'work' },
  { label: 'Services', route: 'services' },
  { label: 'About', route: 'about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigateRoute,
  compact = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (route: NorthstarPageRoute) => {
    onNavigateRoute(route);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-white/16 bg-[#111315]/95 backdrop-blur-md'
          : 'border-white/10 bg-[#111315]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 sm:px-8">
        {/* Zone 1: Left NORTHSTAR Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="t5-display whitespace-nowrap shrink-0 text-base font-bold tracking-[0.2em] uppercase text-[#F4F2ED] transition-colors hover:text-[#FF613F] sm:text-lg"
        >
          NORTHSTAR
        </button>

        {/* Zone 2: Center Navigation Links */}
        {!compact && (
          <nav
            aria-label="Northstar primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {CENTER_LINKS.map((item) => {
              const isActive =
                activeRoute === item.route ||
                (item.route === 'work' && activeRoute.startsWith('work/'));
              return (
                <button
                  key={item.route}
                  type="button"
                  data-active={isActive}
                  onClick={() => handleNav(item.route)}
                  className={`t5-nav-link whitespace-nowrap shrink-0 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'text-[#F4F2ED]'
                      : 'text-[#969A9E] hover:text-[#F4F2ED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Right Contact CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {!compact && (
            <div className="hidden md:block">
              <Button
                variant={activeRoute === 'contact' ? 'accent' : 'primary'}
                size="sm"
                onClick={() => handleNav('contact')}
              >
                Contact
              </Button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`border border-white/16 p-2 text-[#F4F2ED] transition-colors hover:border-[#FF613F] ${
              compact ? 'inline-flex' : 'inline-flex md:hidden'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/12 bg-[#191C20] px-6 py-6">
          <nav className="flex flex-col gap-3">
            {CENTER_LINKS.map((item) => {
              const isActive =
                activeRoute === item.route ||
                (item.route === 'work' && activeRoute.startsWith('work/'));
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`border-b border-white/10 pb-3 text-left text-xs font-semibold uppercase tracking-[0.18em] ${
                    isActive ? 'text-[#FF613F]' : 'text-[#F4F2ED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2">
              <Button
                variant="accent"
                size="md"
                fullWidth
                onClick={() => handleNav('contact')}
              >
                Start a Conversation
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
