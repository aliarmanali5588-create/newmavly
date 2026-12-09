import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ClipboardList, Search, X } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import type {
  AdminActivityActionType,
  AdminActivityLogEntry,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const ACTION_TYPES: readonly AdminActivityActionType[] = [
  'Plan Change',
  'Account Suspension',
  'Account Reactivation',
  'Banner Created',
  'Banner Edited',
  'Banner Published',
  'Banner Hidden',
  'Banner Removed',
];

type ActivityDateFilter = 'all' | '7d' | '30d';

interface ActivityLogTableProps {
  entries: readonly AdminActivityLogEntry[];
}

export const ActivityLogTable: React.FC<ActivityLogTableProps> = ({
  entries,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState<
    'all' | AdminActivityActionType
  >('all');
  const [adminFilter, setAdminFilter] = useState<'all' | string>('all');
  const [dateFilter, setDateFilter] = useState<ActivityDateFilter>('all');
  const [selectedEntry, setSelectedEntry] =
    useState<AdminActivityLogEntry | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEntry(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const adminNames = useMemo(
    () => Array.from(new Set(entries.map((entry) => entry.adminName))),
    [entries]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const refMs = new Date('2026-12-08T00:00:00Z').getTime();

    return entries.filter((entry) => {
      if (
        q &&
        !entry.action.toLowerCase().includes(q) &&
        !entry.target.toLowerCase().includes(q) &&
        !entry.details.toLowerCase().includes(q) &&
        !entry.adminName.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (actionFilter !== 'all' && entry.action !== actionFilter) {
        return false;
      }
      if (adminFilter !== 'all' && entry.adminName !== adminFilter) {
        return false;
      }
      if (dateFilter !== 'all') {
        const entryMs = new Date(`${entry.dateIso}T00:00:00Z`).getTime();
        const diffDays = (refMs - entryMs) / (1000 * 60 * 60 * 24);
        if (dateFilter === '7d' && diffDays > 7) return false;
        if (dateFilter === '30d' && diffDays > 30) return false;
      }
      return true;
    });
  }, [entries, search, actionFilter, adminFilter, dateFilter]);

  const hasFilters =
    search.trim() !== '' ||
    actionFilter !== 'all' ||
    adminFilter !== 'all' ||
    dateFilter !== 'all';

  const resetFilters = () => {
    setSearch('');
    setActionFilter('all');
    setAdminFilter('all');
    setDateFilter('all');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[24px]">
          Admin Activity Log
        </h2>
        <p className="mt-1 text-[13.5px] text-[var(--color-text-secondary)]">
          Local frontend record of administrative demo actions across Users and
          Platform Controls.
        </p>
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
        <span className="font-semibold text-[var(--color-text-primary)]">
          Local Demonstration Log:
        </span>{' '}
        Changes performed in Users or Platform Controls automatically append
        entries here during your session. This is not a permanent or
        tamper-proof server audit system.
      </div>

      <section
        aria-label="Administrative activity table"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        {/* Filters */}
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
              placeholder="Search action, target, or details..."
              aria-label="Search activity log"
              className="h-9 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] pl-9 pr-3 text-[13px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by action type"
              value={actionFilter}
              onChange={(e) =>
                setActionFilter(
                  e.target.value as 'all' | AdminActivityActionType
                )
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              <option value="all">All Action Types</option>
              {ACTION_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by admin"
              value={adminFilter}
              onChange={(e) => setAdminFilter(e.target.value)}
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              <option value="all">All Admins</option>
              {adminNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by date range"
              value={dateFilter}
              onChange={(e) =>
                setDateFilter(e.target.value as ActivityDateFilter)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              <option value="all">All Dates</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 text-[12px] font-medium text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Activity Table */}
        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <ClipboardList className="mx-auto h-6 w-6 text-[var(--color-text-muted)]" />
            <p className="mt-2.5 text-[14.5px] font-medium text-[var(--color-text-primary)]">
              No matching activity entries
            </p>
            <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
              Try clearing your filters or perform a demo plan or banner action
              to generate a new entry.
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
                    Timestamp
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Admin
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Action
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Target
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-divider)] text-[13px]">
                {filtered.map((entry) => (
                  <tr
                    key={entry.id}
                    onClick={() => setSelectedEntry(entry)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-[var(--color-surface-hover)]"
                  >
                    <td className="px-4 py-3 whitespace-nowrap text-[var(--color-text-muted)] tabular-nums">
                      {entry.timestamp}
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                      {entry.adminName}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                          entry.origin === 'Local demo action'
                            ? 'border-[var(--color-accent)]/30 bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                            : 'border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-secondary)]'
                        }`}
                      >
                        {entry.action}
                      </span>
                    </td>
                    <td className="max-w-[220px] truncate px-4 py-3 font-medium text-[var(--color-text-primary)]">
                      {entry.target}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                      {entry.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Activity Detail Drawer */}
      <AnimatePresence>
        {selectedEntry && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="activity-detail-title"
            className="fixed inset-0 z-40 flex justify-end"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              onClick={() => setSelectedEntry(null)}
              className="fixed inset-0 bg-[var(--color-scrim)]"
            />

            <motion.aside
              initial={shouldReduceMotion ? false : { x: 400 }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: 400 }}
              transition={{ duration: 0.24, ease: easeMinimal }}
              className="relative z-10 flex h-full w-full max-w-[430px] flex-col border-l border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-[var(--color-shadow-popover)]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6 sm:py-5">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-accent)]">
                    {selectedEntry.origin}
                  </span>
                  <h3
                    id="activity-detail-title"
                    className="mt-1 text-[17px] font-semibold text-[var(--color-text-primary)]"
                  >
                    {selectedEntry.action}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedEntry(null)}
                  aria-label="Close activity detail"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.85} />
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto overscroll-y-contain p-4 sm:p-6">
                <div className="rounded-lg border border-[var(--color-accent)]/25 bg-[var(--color-accent-tint-soft)] px-3.5 py-2.5 text-[12px] text-[var(--color-text-secondary)]">
                  <span className="font-semibold text-[var(--color-text-primary)]">
                    Demo Mode Indicator:
                  </span>{' '}
                  {selectedEntry.origin === 'Local demo action'
                    ? 'Recorded during your current frontend session. Not stored on a server.'
                    : 'Pre-populated illustrative sample log record.'}
                </div>

                <dl className="space-y-4 rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface)] p-4 text-[13px]">
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                      Action Performed
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[var(--color-text-primary)]">
                      {selectedEntry.action}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                      Target User or Banner
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--color-text-primary)]">
                      {selectedEntry.target}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">Admin</dt>
                    <dd className="mt-0.5 text-[var(--color-text-secondary)]">
                      {selectedEntry.adminName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">Timestamp</dt>
                    <dd className="mt-0.5 text-[var(--color-text-secondary)] tabular-nums">
                      {selectedEntry.timestamp}
                    </dd>
                  </div>
                  {selectedEntry.previousValue !== undefined && (
                    <div>
                      <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                        Previous Value
                      </dt>
                      <dd className="mt-0.5 rounded-md border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-2.5 py-1.5 text-[12.5px] text-[var(--color-text-secondary)]">
                        {selectedEntry.previousValue}
                      </dd>
                    </div>
                  )}
                  {selectedEntry.newValue !== undefined && (
                    <div>
                      <dt className="text-[11.5px] text-[var(--color-text-muted)]">New Value</dt>
                      <dd className="mt-0.5 rounded-md border border-[var(--color-accent)]/25 bg-[var(--color-accent-tint-soft)] px-2.5 py-1.5 text-[12.5px] font-medium text-[var(--color-text-primary)]">
                        {selectedEntry.newValue}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">Summary</dt>
                    <dd className="mt-0.5 text-[var(--color-text-secondary)]">
                      {selectedEntry.details}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
