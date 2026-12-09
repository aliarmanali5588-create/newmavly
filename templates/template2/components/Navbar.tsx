import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { FormaFlowPageKey } from '../data/formaflowData';
import { Button } from './Button';

interface NavbarProps {
  activePage: FormaFlowPageKey;
  onNavigatePage: (page: FormaFlowPageKey) => void;
  compact?: boolean;
}

const NAV_LINKS: Array<{ key: FormaFlowPageKey; label: string }> = [
  { key: 'home', label: 'Home' },
  { key: 'product', label: 'Product' },
  { key: 'solutions', label: 'Solutions' },
  { key: 'pricing', label: 'Pricing' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigatePage,
  compact = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signInEmail, setSignInEmail] = useState('');
  const [signInNotice, setSignInNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = (e?: Event) => {
      const target = e?.target as HTMLElement | Document | undefined;
      const top =
        target && 'scrollTop' in target && typeof target.scrollTop === 'number'
          ? target.scrollTop
          : window.scrollY;
      setScrolled(top > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSignInOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectPage = (page: FormaFlowPageKey) => {
    setMobileOpen(false);
    onNavigatePage(page);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          scrolled
            ? 'border-white/12 bg-[#17191F]/95'
            : 'border-white/6 bg-[#101114]/85'
        }`}
      >
        <ResponsiveContainer>
          <div className="flex h-[70px] items-center justify-between gap-3 sm:gap-6">
            {/* Left: FormaFlow Wordmark */}
            <button
              type="button"
              onClick={() => handleSelectPage('home')}
              className="flex cursor-pointer items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
            >
              <svg
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="h-7 w-7 shrink-0"
              >
                <rect width="28" height="28" rx="7" fill="#20232A" stroke="#9A8CFF" strokeOpacity="0.6" />
                <path d="M8 9.5H20M8 14H16.5M8 18.5H13" stroke="#9A8CFF" strokeWidth="2" strokeLinecap="round" />
                <circle cx="19" cy="18.5" r="2" fill="#76D9C7" />
              </svg>
              <span className="t2-display text-[17.5px] font-semibold tracking-[-0.02em] text-[#F5F5F3]">
                FormaFlow
              </span>
            </button>

            {/* Center: Navigation Links */}
            {!compact && (
              <nav
                aria-label="FormaFlow primary navigation"
                className="hidden md:flex items-center gap-7"
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activePage === link.key;
                  return (
                    <button
                      key={link.key}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleSelectPage(link.key)}
                      className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                        isActive
                          ? 'text-[#F5F5F3]'
                          : 'text-[#A2A5AE] hover:text-[#F5F5F3]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#9A8CFF]"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            )}

            {/* Right: Sign In & Get Started + Mobile Menu */}
            <div className="flex items-center gap-3 shrink-0">
              {!compact && (
                <div className="hidden md:flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSignInNotice(null);
                      setSignInOpen(true);
                    }}
                    className="cursor-pointer whitespace-nowrap px-3 py-2 text-[13px] font-medium text-[#A2A5AE] transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
                  >
                    Sign In
                  </button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleSelectPage('contact')}
                  >
                    Get Started
                  </Button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#17191F] text-[#F5F5F3] transition-colors hover:border-[#9A8CFF]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                  compact ? 'inline-flex' : 'md:hidden inline-flex'
                }`}
              >
                {mobileOpen ? (
                  <X className="h-4.5 w-4.5" strokeWidth={1.8} />
                ) : (
                  <Menu className="h-4.5 w-4.5" strokeWidth={1.8} />
                )}
              </button>
            </div>
          </div>
        </ResponsiveContainer>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="FormaFlow mobile navigation"
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-white/10 bg-[#17191F]"
            >
              <ResponsiveContainer className="py-4">
                <div className="flex flex-col divide-y divide-white/10">
                  {[...NAV_LINKS, { key: 'contact' as const, label: 'Contact' }].map(
                    (link) => {
                      const isActive = activePage === link.key;
                      return (
                        <button
                          key={link.key}
                          type="button"
                          onClick={() => handleSelectPage(link.key)}
                          className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between py-2.5 text-left text-[14.5px] ${
                            isActive
                              ? 'font-semibold text-[#F5F5F3]'
                              : 'text-[#A2A5AE]'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#9A8CFF]" />
                          )}
                        </button>
                      );
                    }
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-2.5 pt-2">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setMobileOpen(false);
                      setSignInNotice(null);
                      setSignInOpen(true);
                    }}
                    className="w-full"
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => handleSelectPage('contact')}
                    className="w-full"
                  >
                    Get Started
                  </Button>
                </div>
              </ResponsiveContainer>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Local Illustrative Sign In Preview Modal */}
      <AnimatePresence>
        {signInOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="formaflow-signin-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSignInOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85dvh] w-full max-w-[420px] overflow-y-auto overscroll-y-contain rounded-2xl border border-white/15 bg-[#17191F] p-5 text-[#F5F5F3] sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2
                  id="formaflow-signin-title"
                  className="t2-display text-[19px] font-semibold"
                >
                  Sign in to FormaFlow
                </h2>
                <button
                  type="button"
                  onClick={() => setSignInOpen(false)}
                  aria-label="Close sign in dialog"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#A2A5AE] hover:text-[#F5F5F3]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSignInNotice(
                    'Interactive preview only — workspace authentication is simulated locally.'
                  );
                }}
                className="mt-5 space-y-4"
              >
                <div>
                  <label
                    htmlFor="ff-signin-email"
                    className="mb-1.5 block text-[12px] font-medium text-[#A2A5AE]"
                  >
                    Work Email
                  </label>
                  <input
                    id="ff-signin-email"
                    type="email"
                    required
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder="alex@company.example"
                    className="h-11 w-full rounded-lg border border-white/15 bg-[#101114] px-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#A2A5AE]/50 focus:border-[#9A8CFF] focus:outline-none"
                  />
                </div>
                <Button type="submit" variant="primary" size="md" className="w-full">
                  Continue (Preview)
                </Button>
                {signInNotice && (
                  <p
                    role="status"
                    className="rounded-lg border border-[#76D9C7]/35 bg-[#76D9C7]/10 px-3.5 py-2.5 text-[12.5px] text-[#76D9C7]"
                  >
                    {signInNotice}
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
