import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { MonographPageRoute } from '../data/monographData';

interface NavbarProps {
  activeRoute: MonographPageRoute;
  onNavigateRoute: (route: MonographPageRoute) => void;
  compact?: boolean;
}

const NAV_ITEMS: Array<{ key: 'home' | 'work' | 'about' | 'contact'; label: string }> = [
  { key: 'home', label: 'Home' },
  { key: 'work', label: 'Work' },
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigateRoute,
  compact = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = (e?: Event) => {
      const target = e?.target as HTMLElement | Document | undefined;
      const top =
        target && 'scrollTop' in target && typeof target.scrollTop === 'number'
          ? target.scrollTop
          : window.scrollY;
      setScrolled(top > 18);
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

  const isRouteActive = (key: 'home' | 'work' | 'about' | 'contact') => {
    if (key === 'work') {
      return activeRoute === 'work' || activeRoute.startsWith('work/');
    }
    return activeRoute === key;
  };

  const navigate = (route: MonographPageRoute) => {
    setMobileOpen(false);
    onNavigateRoute(route);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[rgba(17,17,17,0.16)] bg-[#FBFAF7]/95'
          : 'border-[rgba(17,17,17,0.10)] bg-[#F4F1EA]/90'
      }`}
    >
      <ResponsiveContainer>
        <div className="flex h-[70px] items-center justify-between gap-8">
          {/* Left: MONOGRAPH Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="cursor-pointer whitespace-nowrap shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <span className="t3-sans text-[15px] font-semibold tracking-[0.18em] uppercase text-[#111111]">
              MONOGRAPH
            </span>
          </button>

          {/* Right: Nav Links + Compact Inquiry CTA */}
          <div className="flex items-center gap-7 shrink-0">
            {!compact && (
              <nav
                aria-label="Monograph primary navigation"
                className="hidden md:flex items-center gap-7"
              >
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(item.key);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => navigate(item.key)}
                      className={`relative cursor-pointer py-1.5 text-[13.5px] whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                        active
                          ? 'font-semibold text-[#111111]'
                          : 'font-medium text-[#77746D] hover:text-[#111111]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C6E56B]"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            )}

            {!compact && (
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="hidden md:inline-flex cursor-pointer items-center border border-[#111111] bg-[#111111] px-4 py-2 text-[12px] font-medium tracking-[0.04em] text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C6E56B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                Inquire
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center border border-[rgba(17,17,17,0.18)] bg-[#FBFAF7] text-[#111111] transition-colors hover:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                compact ? 'inline-flex' : 'md:hidden inline-flex'
              }`}
            >
              {mobileOpen ? (
                <X className="h-4.5 w-4.5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-4.5 w-4.5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </ResponsiveContainer>

      {/* Accessible Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Monograph mobile navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[rgba(17,17,17,0.14)] bg-[#FBFAF7]"
          >
            <ResponsiveContainer className="py-5">
              <div className="flex flex-col divide-y divide-[rgba(17,17,17,0.12)]">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item.key);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => navigate(item.key)}
                      className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between py-3 text-left text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                        active
                          ? 'font-semibold text-[#111111]'
                          : 'text-[#77746D]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`t3-mono text-[11px] ${
                          active ? 'bg-[#C6E56B] px-1.5 py-0.5 text-[#111111]' : ''
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </ResponsiveContainer>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
