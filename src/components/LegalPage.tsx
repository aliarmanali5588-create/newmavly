import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { MavlyLogo } from './MavlyLogo';
import { MavlyButton } from './MavlyButton';
import type { LegalRoute } from './Footer';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface LegalPageProps {
  route: LegalRoute;
  onNavigateHome: () => void;
  onNavigateLegal: (route: LegalRoute) => void;
}

const LEGAL_DOC_META: Record<
  LegalRoute,
  {
    title: string;
    notice: string;
  }
> = {
  '/terms': {
    title: 'Terms & Conditions',
    notice:
      'This route is reserved for Mavly’s Terms & Conditions. The finalized legal terms have not yet been published and will be added here prior to public release.',
  },
  '/privacy': {
    title: 'Privacy Policy',
    notice:
      'This route is reserved for Mavly’s Privacy Policy. The finalized privacy commitments and data handling disclosures have not yet been published and will be added here prior to public release.',
  },
  '/cookies': {
    title: 'Cookie Policy',
    notice:
      'This route is reserved for Mavly’s Cookie Policy. The finalized cookie usage disclosures have not yet been published and will be added here prior to public release.',
  },
};

const ALL_LEGAL_ROUTES: Array<{ route: LegalRoute; label: string }> = [
  { route: '/terms', label: 'Terms & Conditions' },
  { route: '/privacy', label: 'Privacy Policy' },
  { route: '/cookies', label: 'Cookie Policy' },
];

export const LegalPage: React.FC<LegalPageProps> = ({
  route,
  onNavigateHome,
  onNavigateLegal,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const doc = LEGAL_DOC_META[route];

  return (
    <div className="min-h-[100dvh] w-full bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <header className="w-full border-b border-[var(--color-divider)] bg-[var(--color-background)]">
        <div className="mx-auto flex h-[68px] sm:h-[76px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-10">
          <MavlyLogo onClick={onNavigateHome} />

          <MavlyButton variant="secondary" size="sm" onClick={onNavigateHome}>
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </MavlyButton>
        </div>
      </header>

      <main className="mx-auto max-w-[780px] px-4 py-14 sm:px-10 sm:py-28">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: easeMinimal }}
        >
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)]">
            LEGAL · PENDING PUBLICATION
          </p>
          <h1 className="mt-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[var(--color-text-primary)]">
            {doc.title}
          </h1>

          <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-9">
            <p className="text-[13px] font-medium text-[var(--color-accent)]">
              Draft placeholder · Document not yet finalized
            </p>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--color-text-secondary)]">
              {doc.notice}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--color-divider)] pt-6">
              {ALL_LEGAL_ROUTES.map((item) => {
                const isActive = item.route === route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => onNavigateLegal(item.route)}
                    className={`cursor-pointer rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 ${
                      isActive
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]/45 hover:text-[var(--color-accent)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
