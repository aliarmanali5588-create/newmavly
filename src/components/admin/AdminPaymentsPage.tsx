import React, { useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MetricCard } from './MetricCard';
import { TransactionTable } from './TransactionTable';
import { INITIAL_ADMIN_TRANSACTIONS } from './adminData';

export const AdminPaymentsPage: React.FC = () => {
  const summary = useMemo(() => {
    const succeeded = INITIAL_ADMIN_TRANSACTIONS.filter(
      (t) => t.status === 'Succeeded'
    ).length;
    const pending = INITIAL_ADMIN_TRANSACTIONS.filter(
      (t) => t.status === 'Pending'
    ).length;
    const failed = INITIAL_ADMIN_TRANSACTIONS.filter(
      (t) => t.status === 'Failed'
    ).length;
    const refunded = INITIAL_ADMIN_TRANSACTIONS.filter(
      (t) => t.status === 'Refunded'
    ).length;
    return { succeeded, pending, failed, refunded };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[24px]">
          Payments &amp; Transactions
        </h2>
        <p className="mt-1 text-[13.5px] text-[var(--color-text-secondary)]">
          Inspect sample USD and INR payment records, statuses, and refund
          details. Read-only prototype.
        </p>
      </div>

      {/* 4 Payment Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Successful Payments"
          value={String(summary.succeeded)}
          helperText="Sample completed USD & INR charges"
          icon={CheckCircle2}
        />
        <MetricCard
          label="Pending Payments"
          value={String(summary.pending)}
          helperText="Sample awaiting confirmation"
          icon={Clock}
        />
        <MetricCard
          label="Failed Payments"
          value={String(summary.failed)}
          helperText="Sample declined or expired attempts"
          icon={XCircle}
        />
        <MetricCard
          label="Refunds"
          value={String(summary.refunded)}
          helperText="Sample refunded transactions (read-only)"
          icon={RotateCcw}
        />
      </div>

      <TransactionTable transactions={INITIAL_ADMIN_TRANSACTIONS} />
    </div>
  );
};
