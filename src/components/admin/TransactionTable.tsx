import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import {
  ADMIN_MAVLY_PLANS,
  type AdminDemoTransaction,
  type MavlyPlanTier,
  type PaymentCurrency,
  type PaymentStatus,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

type TxDateRangeFilter = 'all' | '7d' | '30d' | '90d';
type PaidPlanTier = Exclude<MavlyPlanTier, 'Free'>;

const PAID_PLANS = ADMIN_MAVLY_PLANS.filter((p) => p.isPaid);

function formatTxAmount(amount: number, currency: PaymentCurrency): string {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

const STATUS_STYLE_MAP: Record<PaymentStatus, string> = {
  Succeeded:
    'border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] text-[var(--color-accent)]',
  Pending:
    'border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] text-[var(--color-warning)]',
  Failed:
    'border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] text-[var(--color-danger)]',
  Refunded:
    'border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] text-[var(--color-text-secondary)]',
};

interface TransactionTableProps {
  transactions: readonly AdminDemoTransaction[];
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState<'all' | PaymentCurrency>(
    'all'
  );
  const [statusFilter, setStatusFilter] = useState<'all' | PaymentStatus>(
    'all'
  );
  const [planFilter, setPlanFilter] = useState<'all' | PaidPlanTier>('all');
  const [dateRangeFilter, setDateRangeFilter] =
    useState<TxDateRangeFilter>('all');
  const [selectedTx, setSelectedTx] = useState<AdminDemoTransaction | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTx(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const refMs = new Date('2026-12-08T00:00:00Z').getTime();

    return transactions.filter((tx) => {
      if (
        q &&
        !tx.id.toLowerCase().includes(q) &&
        !tx.userEmail.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (currencyFilter !== 'all' && tx.currency !== currencyFilter) {
        return false;
      }
      if (statusFilter !== 'all' && tx.status !== statusFilter) {
        return false;
      }
      if (planFilter !== 'all' && tx.plan !== planFilter) {
        return false;
      }
      if (dateRangeFilter !== 'all') {
        const txMs = new Date(`${tx.paymentDate}T00:00:00Z`).getTime();
        const diffDays = (refMs - txMs) / (1000 * 60 * 60 * 24);
        if (dateRangeFilter === '7d' && diffDays > 7) return false;
        if (dateRangeFilter === '30d' && diffDays > 30) return false;
        if (dateRangeFilter === '90d' && diffDays > 90) return false;
      }
      return true;
    });
  }, [
    transactions,
    search,
    currencyFilter,
    statusFilter,
    planFilter,
    dateRangeFilter,
  ]);

  const hasFilters =
    search.trim() !== '' ||
    currencyFilter !== 'all' ||
    statusFilter !== 'all' ||
    planFilter !== 'all' ||
    dateRangeFilter !== 'all';

  const resetFilters = () => {
    setSearch('');
    setCurrencyFilter('all');
    setStatusFilter('all');
    setPlanFilter('all');
    setDateRangeFilter('all');
  };

  return (
    <>
      <section
        aria-label="Transaction history"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        {/* Filters Toolbar */}
        <div className="flex flex-col gap-3 border-b border-[var(--color-divider)] p-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative min-w-0 flex-1 xl:max-w-[300px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
              strokeWidth={1.85}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transaction ID or email..."
              aria-label="Search transaction ID or email"
              className="h-9 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] pl-9 pr-3 text-[13px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by currency"
              value={currencyFilter}
              onChange={(e) =>
                setCurrencyFilter(e.target.value as 'all' | PaymentCurrency)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              <option value="all">All Currencies</option>
              <option value="USD">USD</option>
              <option value="INR">INR</option>
            </select>

            <select
              aria-label="Filter by payment status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | PaymentStatus)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="Succeeded">Succeeded</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
              <option value="Refunded">Refunded</option>
            </select>

            <select
              aria-label="Filter by plan"
              value={planFilter}
              onChange={(e) =>
                setPlanFilter(e.target.value as 'all' | PaidPlanTier)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              <option value="all">All Plans</option>
              {PAID_PLANS.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by date range"
              value={dateRangeFilter}
              onChange={(e) =>
                setDateRangeFilter(e.target.value as TxDateRangeFilter)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              <option value="all">All Dates</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 text-[12px] font-medium text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Transactions Table */}
        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[14.5px] font-medium text-[var(--color-text-primary)]">
              No matching demonstration transactions
            </p>
            <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
              Adjust currency, status, plan, or date filters to view sample
              transactions.
            </p>
            {hasFilters && (
              <div className="mt-4">
                <MavlyButton
                  variant="secondary"
                  size="sm"
                  onClick={resetFilters}
                >
                  Clear filters
                </MavlyButton>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[11.5px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                  <th scope="col" className="px-4 py-3">
                    Transaction ID
                  </th>
                  <th scope="col" className="px-4 py-3">
                    User Email
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Plan
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Amount
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Currency
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Payment Date
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Payment Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-divider)] text-[13.5px]">
                {filtered.map((tx) => (
                  <tr
                    key={tx.id}
                    onClick={() => setSelectedTx(tx)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-[var(--color-surface-hover)]"
                  >
                    <td className="px-4 py-3 font-mono text-[12.5px] font-medium text-[var(--color-text-primary)]">
                      {tx.id}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-text-secondary)]">{tx.userEmail}</td>
                    <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                      {tx.plan}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-[var(--color-text-primary)] tabular-nums">
                      {formatTxAmount(tx.amount, tx.currency)}
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--color-text-secondary)]">
                      {tx.currency}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-text-secondary)] tabular-nums">
                      {tx.paymentDate}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                          STATUS_STYLE_MAP[tx.status]
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Transaction Detail Drawer */}
      <AnimatePresence>
        {selectedTx && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tx-detail-title"
            className="fixed inset-0 z-40 flex justify-end"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              onClick={() => setSelectedTx(null)}
              className="fixed inset-0 bg-[var(--color-scrim)]"
            />

            <motion.aside
              initial={shouldReduceMotion ? false : { x: 420 }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: 420 }}
              transition={{ duration: 0.24, ease: easeMinimal }}
              className="relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-[var(--color-shadow-popover)]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6 sm:py-5">
                <div>
                  <p className="font-mono text-[12px] text-[var(--color-text-muted)]">
                    {selectedTx.id}
                  </p>
                  <h2
                    id="tx-detail-title"
                    className="mt-1 text-[18px] font-semibold text-[var(--color-text-primary)] tabular-nums"
                  >
                    {formatTxAmount(selectedTx.amount, selectedTx.currency)}{' '}
                    <span className="text-[13px] font-medium text-[var(--color-text-muted)]">
                      ({selectedTx.currency})
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTx(null)}
                  aria-label="Close transaction details"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.85} />
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto overscroll-y-contain p-4 sm:p-6">
                <div className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5 text-[12px] leading-[1.45] text-[var(--color-text-muted)]">
                  Read-only demonstration transaction record. No live Razorpay
                  API, payment gateway, or refund processor is connected.
                </div>

                <dl className="space-y-3.5 rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface)] p-4 text-[13px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-3">
                    <dt className="text-[var(--color-text-muted)]">Transaction ID</dt>
                    <dd className="font-mono text-[12.5px] font-medium text-[var(--color-text-primary)]">
                      {selectedTx.id}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-3">
                    <dt className="text-[var(--color-text-muted)]">Customer Email</dt>
                    <dd className="min-w-0 truncate font-medium text-[var(--color-text-primary)]">
                      {selectedTx.userEmail}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[var(--color-text-muted)]">Plan</dt>
                    <dd className="font-medium text-[var(--color-text-primary)]">
                      {selectedTx.plan}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[var(--color-text-muted)]">Amount &amp; Currency</dt>
                    <dd className="font-semibold text-[var(--color-text-primary)] tabular-nums">
                      {formatTxAmount(selectedTx.amount, selectedTx.currency)} ·{' '}
                      {selectedTx.currency}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[var(--color-text-muted)]">Payment Status</dt>
                    <dd>
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                          STATUS_STYLE_MAP[selectedTx.status]
                        }`}
                      >
                        {selectedTx.status}
                      </span>
                    </dd>
                  </div>
                  {selectedTx.paymentMethod && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[var(--color-text-muted)]">Payment Method</dt>
                      <dd className="font-medium text-[var(--color-text-primary)]">
                        {selectedTx.paymentMethod}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[var(--color-text-muted)]">Payment Date</dt>
                    <dd className="text-[var(--color-text-primary)] tabular-nums">
                      {selectedTx.paymentDate}
                    </dd>
                  </div>
                </dl>

                {selectedTx.status === 'Refunded' && selectedTx.refundInfo && (
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4">
                    <h3 className="text-[13.5px] font-semibold text-[var(--color-text-primary)]">
                      Refund Information (Sample Record)
                    </h3>
                    <dl className="mt-3 space-y-2 text-[12.5px]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[var(--color-text-muted)]">Refund Amount</dt>
                        <dd className="font-semibold text-[var(--color-text-primary)] tabular-nums">
                          {formatTxAmount(
                            selectedTx.refundInfo.refundAmount,
                            selectedTx.currency
                          )}{' '}
                          ({selectedTx.currency})
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[var(--color-text-muted)]">Refund Date</dt>
                        <dd className="text-[var(--color-text-primary)] tabular-nums">
                          {selectedTx.refundInfo.refundDate}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[var(--color-text-muted)]">Reason</dt>
                        <dd className="mt-0.5 text-[var(--color-text-secondary)]">
                          {selectedTx.refundInfo.reason}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
