import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { MavlyLogo } from './MavlyLogo';
import { MavlyButton } from './MavlyButton';

export type HomepageSectionId =
  | 'features'
  | 'website-showcase'
  | 'pricing'
  | 'faq';

interface NavLinkItem {
  label: 'Features' | 'Templates' | 'Pricing' | 'Resources';
  href: string;
  sectionId: HomepageSectionId;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Features', href: '#features', sectionId: 'features' },
  { label: 'Templates', href: '#website-showcase', sectionId: 'website-showcase' },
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

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-8 px-6 sm:px-10">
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
          className="hidden md:flex items-center gap-9 lg:gap-11"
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
                  className={`mavly-underline-link py-1 text-[14px] font-medium whitespace-nowrap shrink-0 rounded-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAFAF8] ${
                    isActive
                      ? 'text-[#576A5A]'
                      : 'text-[#424A43] hover:text-[#576A5A]'
                  }`}
                >
                  {link.label}
                </a>
              </motion.div>
            );
          })}
        </nav>

        {/* Right: Log in and Sign up actions */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.18, ease: easeMinimal }}
          className="hidden md:flex items-center gap-3 shrink-0"
        >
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

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#181C19] transition-colors duration-150 hover:border-[#576A5A]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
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
            className="md:hidden border-t border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-6 py-5"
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
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                      isActive
                        ? 'bg-[#DEE5DD]/55 text-[#576A5A]'
                        : 'text-[#181C19] hover:bg-[#DEE5DD]/30 hover:text-[#576A5A]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[rgba(24,28,25,0.08)] pt-4">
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
