import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { AtelierPageKey } from '../data/atelierData';
import { Button } from './Button';

interface NavbarProps {
  activePage: AtelierPageKey;
  onNavigatePage: (page: AtelierPageKey) => void;
  compact?: boolean;
}

const NAV_ITEMS: Array<{ key: AtelierPageKey; label: string }> = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'services', label: 'Services' },
  { key: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigatePage,
  compact = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = (e?: Event) => {
      const target = e?.target as HTMLElement | Document | undefined;
      const scrollTop =
        target && 'scrollTop' in target && typeof target.scrollTop === 'number'
          ? target.scrollTop
          : window.scrollY;
      setScrolled(scrollTop > 18);
    };

    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectPage = (page: AtelierPageKey) => {
    setMobileOpen(false);
    onNavigatePage(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#C1B8A9]/60 bg-[#F6F4EF]/96'
          : 'border-[#C1B8A9]/35 bg-[#F6F4EF]/90'
      }`}
    >
      <ResponsiveContainer>
        <div className="flex h-[74px] items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => handleSelectPage('home')}
            className="t1-serif cursor-pointer whitespace-nowrap shrink-0 text-[22px] font-medium tracking-[0.14em] text-[#20231F] uppercase transition-opacity duration-150 hover:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
          >
            Atelier Nord
          </button>

          {/* Zone 2: Clean typographic navigation links (desktop) */}
          {!compact && (
            <nav
              aria-label="Atelier Nord primary navigation"
              className="hidden md:flex items-center gap-7"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectPage(item.key)}
                    className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[13.5px] tracking-[0.03em] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D] ${
                      isActive
                        ? 'font-medium text-[#20231F]'
                        : 'text-[#8B8478] hover:text-[#20231F]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[1px] bg-[#38483D]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            {!compact && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleSelectPage('contact')}
                className="hidden md:inline-flex"
              >
                Start a Project
              </Button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C1B8A9]/70 bg-[#FBFAF7] text-[#20231F] transition-colors duration-150 hover:border-[#20231F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D] ${
                compact ? 'inline-flex' : 'md:hidden inline-flex'
              }`}
            >
              {mobileOpen ? (
                <X className="h-4.5 w-4.5" strokeWidth={1.7} />
              ) : (
                <Menu className="h-4.5 w-4.5" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </ResponsiveContainer>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#C1B8A9]/45 bg-[#FBFAF7]"
          >
            <ResponsiveContainer className="py-5">
              <div className="flex flex-col divide-y divide-[#C1B8A9]/35">
                {NAV_ITEMS.map((item) => {
                  const isActive = activePage === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleSelectPage(item.key)}
                      className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between py-3 text-left text-[15px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D] ${
                        isActive ? 'font-medium text-[#20231F]' : 'text-[#8B8478]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#38483D]">
                          Current
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 pt-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleSelectPage('contact')}
                  className="w-full"
                >
                  Start a Project
                </Button>
              </div>
            </ResponsiveContainer>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
