import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { MavlyLogo } from './MavlyLogo';
import { MavlyButton } from './MavlyButton';
import { useTheme } from '../context/ThemeContext';

export type HomepageSectionId =
  | 'features'
  | 'website-showcase'
  | 'pricing'
  | 'faq';

interface NavLinkItem {
  label: 'Templates' | 'Features' | 'Pricing' | 'Resources';
  href: string;
  sectionId: HomepageSectionId;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Templates', href: '#website-showcase', sectionId: 'website-showcase' },
  { label: 'Features', href: '#features', sectionId: 'features' },
  { label: 'Pricing', href: '#pricing', sectionId: 'pricing' },
  { label: 'Resources', href: '#faq', sectionId: 'faq' },
];

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface NavbarProps {
  activeSection: HomepageSectionId | null;
  onNavigateToSection: (sectionId: HomepageSectionId) => void;
  onNavigateToLogin: () => void;
  onResetHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigateToSection,
  onNavigateToLogin,
  onResetHome,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: HomepageSectionId
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateToSection(sectionId);
  };

  const themeToggleLabel =
    theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full border-b border-[var(--color-divider)] bg-[var(--color-background)]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:gap-6 sm:px-6 lg:gap-8 lg:px-10">
        {/* Left: Mavly Logo */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: easeMinimal }}
        >
          <MavlyLogo
            onClick={() => {
              setMobileOpen(false);
              onResetHome();
            }}
          />
        </motion.div>

        {/* Center: Direct Section Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-5 lg:gap-9 xl:gap-11"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link, index) => {
            const isActive = activeSection === link.sectionId;
            return (
              <motion.div
                key={link.label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.38,
                  delay: 0.04 + index * 0.035,
                  ease: easeMinimal,
                }}
              >
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.sectionId)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`mavly-underline-link py-1 text-[14px] font-medium whitespace-nowrap shrink-0 rounded-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-background)] ${
                    isActive
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]'
                  }`}
                >
                  {link.label}
                </a>
              </motion.div>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Log in and Sign up actions */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.18, ease: easeMinimal }}
          className="hidden md:flex items-center gap-3 shrink-0"
        >
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            aria-pressed={theme === 'dark'}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-colors duration-150 hover:border-[var(--color-accent)]/55 hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.85} />
            )}
          </button>

          <MavlyButton
            variant="secondary"
            size="md"
            onClick={onNavigateToLogin}
          >
            Log in
          </MavlyButton>

          <MavlyButton
            variant="primary"
            size="md"
            onClick={onNavigateToLogin}
          >
            Sign up
          </MavlyButton>
        </motion.div>

        {/* Mobile Menu Trigger & Theme Toggle */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            aria-pressed={theme === 'dark'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-colors duration-150 hover:border-[var(--color-accent)]/55 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.85} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-accent)]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            className="md:hidden max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-y-contain border-t border-[var(--color-divider)] bg-[var(--color-background)] px-4 py-5 sm:px-6"
          >
            <nav className="space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.sectionId)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive
                        ? 'bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                        : 'text-[var(--color-text-primary)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-accent)]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[var(--color-divider)] pt-4 min-[360px]:grid-cols-2 min-[360px]:gap-3">
              <MavlyButton
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateToLogin();
                }}
              >
                Log in
              </MavlyButton>
              <MavlyButton
                variant="primary"
                size="md"
                fullWidth
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateToLogin();
                }}
              >
                Sign up
              </MavlyButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
