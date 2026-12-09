import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FileText } from 'lucide-react';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export const SettingsInvoicesPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[25px]">
          Billing History
        </h1>
        <p className="mt-1.5 text-[14.5px] text-[var(--color-text-secondary)]">
          View and manage your billing documents.
        </p>
      </div>

      {/* Invoice History Table with Clean Empty State */}
      <motion.section
        aria-labelledby="invoices-table-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: easeMinimal }}
        className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6">
          <h2
            id="invoices-table-heading"
            className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
          >
            Invoices
          </h2>
          <span className="text-[12px] text-[var(--color-text-muted)]">
            Billing integration inactive
          </span>
        </div>

        <div className="overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-divider)] bg-[var(--color-background)] text-[11.5px] font-medium tracking-[0.04em] uppercase text-[var(--color-text-muted)]">
                <th className="px-6 py-3">Invoice Number</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
          </table>
        </div>

        {/* Empty State */}
        <div className="px-6 py-14 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-accent)]">
            <FileText className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <h3 className="mt-4 text-[15.5px] font-semibold text-[var(--color-text-primary)]">
            No invoices yet.
          </h3>
          <p className="mx-auto mt-1.5 max-w-[360px] text-[13.5px] leading-[1.55] text-[var(--color-text-muted)]">
            Your billing documents will appear here when available.
          </p>
        </div>
      </motion.section>
    </div>
  );
};
