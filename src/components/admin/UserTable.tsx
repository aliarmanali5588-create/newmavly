import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Search,
  ShieldAlert,
  UserCheck,
  X,
} from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import { ConfirmationDialog } from './ConfirmationDialog';
import {
  ADMIN_MAVLY_PLANS,
  PLAN_RANK,
  type AdminUserDetail,
  type AdminUserFilters,
  type AdminUserRecord,
  type AdminUserStatus,
  type MavlyPlanTier,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

type DateFilterOption = AdminUserFilters['joinDate'];

interface UserTableProps {
  users: AdminUserRecord[];
  total: number;
  pageOffset: number;
  pageLimit: number;
  onPageChange: (offset: number) => void;
  loading: boolean;
  error: string | null;
  onFiltersChange: (filters: AdminUserFilters) => void;
  onRetry: () => void;
  onChangeUserPlan: (userId: string, nextPlan: MavlyPlanTier) => void;
  onSuspendUser: (userId: string, reason: string) => Promise<AdminUserDetail>;
  onReactivateUser: (userId: string) => Promise<AdminUserDetail>;
  onLoadUserDetail: (userId: string) => Promise<AdminUserDetail>;
}

export const UserTable: React.FC<UserTableProps> = ({
  users,
  total,
  pageOffset,
  pageLimit,
  onPageChange,
  loading,
  error,
  onFiltersChange,
  onRetry,
  onChangeUserPlan,
  onSuspendUser,
  onReactivateUser,
  onLoadUserDetail,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState<'all' | MavlyPlanTier>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AdminUserStatus>(
    'all'
  );
  const [dateFilter, setDateFilter] = useState<DateFilterOption>('all');

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<AdminUserDetail | null>(
    null
  );
  const [detailError, setDetailError] = useState<string | null>(null);
  const [detailRefreshKey, setDetailRefreshKey] = useState(0);
  const [isChangingPlan, setIsChangingPlan] = useState(false);
  const [draftPlan, setDraftPlan] = useState<MavlyPlanTier>('Starter');
  const [notice, setNotice] = useState<string | null>(null);

  const [pendingStatusAction, setPendingStatusAction] = useState<{
    user: AdminUserRecord;
    nextStatus: AdminUserStatus;
    reason: string;
  } | null>(null);
  const [statusSubmitting, setStatusSubmitting] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [pendingPlanConfirm, setPendingPlanConfirm] = useState<{
    user: AdminUserRecord;
    nextPlan: MavlyPlanTier;
  } | null>(null);

  const firstFilterSync = useRef(true);

  const selectedUser = useMemo(
    () =>
      (selectedDetail?.user.id === selectedUserId
        ? selectedDetail.user
        : null) ??
      users.find((u) => u.id === selectedUserId) ??
      null,
    [users, selectedUserId, selectedDetail]
  );

  // Push filter state up to the page, which performs the real server-side
  // search/filter request. The first run is skipped because the page already
  // fetches the initial directory.
  useEffect(() => {
    if (firstFilterSync.current) {
      firstFilterSync.current = false;
      return;
    }
    onFiltersChange({
      search,
      plan: planFilter,
      status: statusFilter,
      joinDate: dateFilter,
    });
  }, [search, planFilter, statusFilter, dateFilter, onFiltersChange]);

  // Load the authoritative selected-account record (and audit history) from
  // the backend instead of relying on a local sample object.
  useEffect(() => {
    if (!selectedUserId) {
      setSelectedDetail(null);
      setDetailError(null);
      return;
    }

    let cancelled = false;
    setDetailError(null);
    onLoadUserDetail(selectedUserId)
      .then((detail) => {
        if (!cancelled) setSelectedDetail(detail);
      })
      .catch((err) => {
        if (cancelled) return;
        setSelectedDetail(null);
        setDetailError(
          err instanceof Error
            ? err.message
            : 'The selected account details could not be loaded.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [selectedUserId, detailRefreshKey, onLoadUserDetail]);

  useEffect(() => {
    if (!selectedUser) {
      setIsChangingPlan(false);
      return;
    }
    setDraftPlan(selectedUser.plan);
  }, [selectedUser]);

  // Keep an open drawer in sync when the directory refreshes (for example after
  // a Realtime status change from another admin tab) without issuing a second
  // request or closing the drawer.
  useEffect(() => {
    if (!selectedUserId) return;
    const row = users.find((u) => u.id === selectedUserId);
    if (!row) return;

    setSelectedDetail((previous) => {
      if (!previous || previous.user.id !== row.id) return previous;
      if (
        previous.user.status === row.status &&
        previous.user.plan === row.plan &&
        previous.user.suspensionReason === row.suspensionReason &&
        previous.user.reactivatedAt === row.reactivatedAt
      ) {
        return previous;
      }
      return { ...previous, user: row };
    });
  }, [users, selectedUserId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const busy = pendingStatusAction !== null && statusSubmitting;
      if (e.key === 'Escape' && !pendingStatusAction && !pendingPlanConfirm && !busy) {
        setSelectedUserId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pendingStatusAction, pendingPlanConfirm, statusSubmitting]);

  const clearFilters = () => {
    setSearch('');
    setPlanFilter('all');
    setStatusFilter('all');
    setDateFilter('all');
  };

  const hasActiveFilters =
    search.trim() !== '' ||
    planFilter !== 'all' ||
    statusFilter !== 'all' ||
    dateFilter !== 'all';

  const draftDirection =
    selectedUser && draftPlan !== selectedUser.plan
      ? PLAN_RANK[draftPlan] > PLAN_RANK[selectedUser.plan]
        ? 'Upgrade'
        : 'Downgrade'
      : null;

  const creditsLabel =
    selectedUser && selectedUser.credits !== null
      ? selectedUser.credits.toLocaleString('en-US')
      : '—';

  const openUser = (userId: string) => {
    setSelectedUserId(userId);
    setIsChangingPlan(false);
  };

  const requestStatusChange = (
    user: AdminUserRecord,
    nextStatus: AdminUserStatus
  ) => {
    setStatusError(null);
    setPendingStatusAction({ user, nextStatus, reason: '' });
  };

  const handleConfirmStatus = async () => {
    if (!pendingStatusAction) return;
    const { user, nextStatus, reason } = pendingStatusAction;

    if (nextStatus === 'Suspended' && reason.trim().length < 3) {
      setStatusError('Enter a suspension reason of at least 3 characters.');
      return;
    }

    setStatusSubmitting(true);
    setStatusError(null);

    try {
      const detail =
        nextStatus === 'Suspended'
          ? await onSuspendUser(user.id, reason.trim())
          : await onReactivateUser(user.id);

      setSelectedDetail(detail);
      setDetailRefreshKey((key) => key + 1);
      setNotice(
        nextStatus === 'Suspended'
          ? `${user.name || user.email}'s account is suspended. Protected Mavly access is blocked immediately.`
          : `${user.name || user.email}'s account is active again. Access is restored without deleting projects or data.`
      );
      setPendingStatusAction(null);
    } catch (err) {
      setStatusError(
        err instanceof Error
          ? err.message
          : 'The account action could not be completed.'
      );
    } finally {
      setStatusSubmitting(false);
    }
  };

  const showEmptyState = !loading && !error && users.length === 0;

  return (
    <>
      <section
        aria-label="User directory"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        {/* Search & Filters Toolbar */}
        <div className="flex flex-col gap-3 border-b border-[var(--color-divider)] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative min-w-0 flex-1 lg:max-w-[340px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
              strokeWidth={1.85}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              aria-label="Search users by name or email"
              className="h-9 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] pl-9 pr-3 text-[13px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="admin-user-plan-filter">
              Filter by plan
            </label>
            <select
              id="admin-user-plan-filter"
              value={planFilter}
              onChange={(e) =>
                setPlanFilter(e.target.value as 'all' | MavlyPlanTier)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/20"
            >
              <option value="all">All Plans</option>
              {ADMIN_MAVLY_PLANS.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="admin-user-status-filter">
              Filter by status
            </label>
            <select
              id="admin-user-status-filter"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | AdminUserStatus)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/20"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>

            <label className="sr-only" htmlFor="admin-user-date-filter">
              Filter by registration date
            </label>
            <select
              id="admin-user-date-filter"
              value={dateFilter}
              onChange={(e) =>
                setDateFilter(e.target.value as DateFilterOption)
              }
              className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12.5px] font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/20"
            >
              <option value="all">Any Join Date</option>
              <option value="7d">Joined Last 7 Days</option>
              <option value="30d">Joined Last 30 Days</option>
              <option value="90d">Joined Last 90 Days</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="h-9 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 text-[12px] font-medium text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Backend error banner */}
        <AnimatePresence>
          {error && (
            <motion.div
              role="alert"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-4 py-2.5 text-[12.5px] text-[var(--color-danger)]"
            >
              <span className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                <span>{error}</span>
              </span>
              <MavlyButton variant="secondary" size="sm" onClick={onRetry}>
                Retry
              </MavlyButton>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live action confirmation banner */}
        <AnimatePresence>
          {notice && (
            <motion.div
              role="status"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              className="flex items-center justify-between gap-3 border-b border-[var(--color-accent)]/20 bg-[var(--color-accent-tint)] px-4 py-2.5 text-[12.5px] text-[var(--color-text-primary)]"
            >
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{notice}</span>
              </span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Dismiss notice"
                className="cursor-pointer rounded p-1 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Responsive Table */}
        {loading && users.length === 0 && !error ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[14.5px] font-medium text-[var(--color-text-primary)]">
              Loading Mavly accounts…
            </p>
            <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
              Reading real registered accounts from Supabase.
            </p>
          </div>
        ) : showEmptyState ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[14.5px] font-medium text-[var(--color-text-primary)]">
              {hasActiveFilters ? 'No matching accounts' : 'No registered accounts yet'}
            </p>
            <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
              {hasActiveFilters
                ? 'Try adjusting your search query or clearing the active plan and status filters.'
                : 'Accounts will appear here after users sign in to Mavly.'}
            </p>
            {hasActiveFilters && (
              <div className="mt-4">
                <MavlyButton
                  variant="secondary"
                  size="sm"
                  onClick={clearFilters}
                >
                  Clear filters
                </MavlyButton>
              </div>
            )}
          </div>
        ) : users.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[14.5px] font-medium text-[var(--color-text-primary)]">
              User directory unavailable
            </p>
            <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
              Retry once the database connection is available.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[11.5px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                  <th scope="col" className="px-4 py-3">
                    User
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Plan
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Credits
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Joined
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-divider)] text-[13.5px]">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    onClick={() => openUser(user.id)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-[var(--color-surface-hover)]"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[11.5px] font-semibold text-[var(--color-text-primary)]">
                          {user.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[var(--color-text-primary)]">
                            {user.name}
                          </p>
                          <p className="truncate text-[12px] text-[var(--color-text-muted)]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                      {user.plan}
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-[var(--color-text-secondary)] tabular-nums">
                      {user.credits === null
                        ? '—'
                        : user.credits.toLocaleString('en-US')}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-text-secondary)] tabular-nums">
                      {user.joinedDate}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                          user.status === 'Active'
                            ? 'border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                            : 'border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] text-[var(--color-danger)]'
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openUser(user.id);
                        }}
                        className="cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-text-primary)] whitespace-nowrap transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                      >
                        Manage user
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {total > pageLimit && (
          <div className="flex items-center justify-between gap-3 border-t border-[var(--color-divider)] px-4 py-3">
            <p className="text-[12px] text-[var(--color-text-muted)]">
              Showing {total === 0 ? 0 : pageOffset + 1}–
              {Math.min(pageOffset + users.length, total)} of {total}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPageChange(Math.max(0, pageOffset - pageLimit))}
                disabled={loading || pageOffset === 0}
                className="h-8 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12px] font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => onPageChange(pageOffset + pageLimit)}
                disabled={loading || pageOffset + pageLimit >= total}
                className="h-8 cursor-pointer rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[12px] font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Slide-Over User Details Drawer */}
      <AnimatePresence>
        {selectedUser && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-detail-drawer-title"
            className="fixed inset-0 z-40 flex justify-end"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              onClick={() => setSelectedUserId(null)}
              className="fixed inset-0 bg-[var(--color-scrim)]"
            />

            <motion.aside
              initial={shouldReduceMotion ? false : { x: 420 }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: 420 }}
              transition={{ duration: 0.24, ease: easeMinimal }}
              className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-[var(--color-shadow-popover)]"
            >
              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-3 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] text-[14px] font-semibold text-[var(--color-text-primary)]">
                    {selectedUser.initials}
                  </span>
                  <div className="min-w-0">
                    <h2
                      id="user-detail-drawer-title"
                      className="truncate text-[17px] font-semibold text-[var(--color-text-primary)]"
                    >
                      {selectedUser.name}
                    </h2>
                    <p className="truncate text-[13px] text-[var(--color-text-muted)]">
                      {selectedUser.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedUserId(null)}
                  aria-label="Close user details"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.85} />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 space-y-6 overflow-y-auto overscroll-y-contain p-4 sm:p-6">
                {detailError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3.5 py-3 text-[12.5px] text-[var(--color-danger)]"
                  >
                    <p>{detailError}</p>
                    <button
                      type="button"
                      onClick={() => setDetailRefreshKey((key) => key + 1)}
                      className="mt-2 cursor-pointer font-medium underline underline-offset-2"
                    >
                      Retry loading account details
                    </button>
                  </div>
                )}
                <div className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5 text-[12px] text-[var(--color-text-muted)]">
                  Live Mavly account · Administrative status changes apply to the
                  real account immediately.
                </div>

                {/* Key Attributes */}
                <dl className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3.5 sm:gap-4 rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface)] p-4 text-[13px]">
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">User ID</dt>
                    <dd className="mt-0.5 font-mono text-[12.5px] text-[var(--color-text-primary)]">
                      {selectedUser.id}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                      Account Status
                    </dt>
                    <dd className="mt-1">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                          selectedUser.status === 'Active'
                            ? 'border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                            : 'border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] text-[var(--color-danger)]'
                        }`}
                      >
                        {selectedUser.status}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                      Current Plan
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[var(--color-text-primary)]">
                      {selectedUser.plan}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                      Credit Balance
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[var(--color-text-primary)] tabular-nums">
                      {creditsLabel}
                      {selectedUser.credits !== null && (
                        <span className="font-normal text-[var(--color-text-muted)]">
                          {' '}
                          credits
                        </span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                      Registration Date
                    </dt>
                    <dd className="mt-0.5 text-[var(--color-text-primary)] tabular-nums">
                      {selectedUser.joinedDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[var(--color-text-muted)]">
                      Projects
                    </dt>
                    <dd className="mt-0.5 text-[var(--color-text-primary)] tabular-nums">
                      {selectedUser.websitesCount}
                    </dd>
                  </div>
                </dl>

                {/* Subscription Details */}
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4">
                  <h3 className="text-[13px] font-semibold text-[var(--color-text-primary)]">
                    Subscription Details
                  </h3>
                  <div className="mt-2.5 space-y-1.5 text-[12.5px] text-[var(--color-text-secondary)]">
                    <p>
                      Billing cycle:{' '}
                      <span className="font-medium text-[var(--color-text-primary)]">
                        {selectedUser.billingCycle}
                      </span>{' '}
                      · Currency:{' '}
                      <span className="font-medium text-[var(--color-text-primary)]">
                        {selectedUser.billingCurrency}
                      </span>
                    </p>
                    <p className="text-[var(--color-text-muted)]">
                      {selectedUser.renewalLabel}
                    </p>
                  </div>
                </div>

                {/* Change Plan Section (Upgrade / Downgrade) */}
                <div className="border-t border-[var(--color-divider)] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                        Plan Assignment
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                        Uses Mavly’s official plan tiers (Free, Starter, Pro,
                        Agency, Custom).
                      </p>
                    </div>
                    {!isChangingPlan && (
                      <MavlyButton
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setDraftPlan(selectedUser.plan);
                          setIsChangingPlan(true);
                        }}
                      >
                        Change Plan
                      </MavlyButton>
                    )}
                  </div>

                  {isChangingPlan && (
                    <div className="mt-4 space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4">
                      <div className="grid grid-cols-1 gap-2">
                        {ADMIN_MAVLY_PLANS.map((planOption) => {
                          const isCurrent = selectedUser.plan === planOption.id;
                          const isSelected = draftPlan === planOption.id;
                          return (
                            <button
                              key={planOption.id}
                              type="button"
                              onClick={() => setDraftPlan(planOption.id)}
                              className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                                isSelected
                                  ? 'border-[var(--color-accent)] bg-[var(--color-surface-elevated)]'
                                  : 'border-[var(--color-divider)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]/45'
                              }`}
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-semibold text-[var(--color-text-primary)]">
                                    {planOption.name}
                                  </span>
                                  {isCurrent && (
                                    <span className="text-[11px] font-medium text-[var(--color-accent)]">
                                      · Current
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                                  {planOption.monthlyUsdLabel}
                                </p>
                              </div>
                              {isSelected && (
                                <Check className="h-4 w-4 text-[var(--color-accent)]" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {draftPlan !== selectedUser.plan && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] px-3 py-2 text-[12px] text-[var(--color-text-primary)]">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            {draftDirection === 'Upgrade' ? (
                              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                            ) : (
                              <ArrowDownRight className="h-3.5 w-3.5 text-[var(--color-warning)]" />
                            )}
                            {draftDirection}: {selectedUser.plan} → {draftPlan}
                          </span>
                          <span className="text-[var(--color-text-muted)]">Preview only</span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                        <MavlyButton
                          variant="secondary"
                          size="sm"
                          onClick={() => setIsChangingPlan(false)}
                        >
                          Cancel
                        </MavlyButton>
                        <MavlyButton
                          variant="primary"
                          size="sm"
                          disabled={draftPlan === selectedUser.plan}
                          onClick={() =>
                            setPendingPlanConfirm({
                              user: selectedUser,
                              nextPlan: draftPlan,
                            })
                          }
                        >
                          Review Change
                        </MavlyButton>
                      </div>
                    </div>
                  )}
                </div>

                {/* Account Status Management */}
                <div className="border-t border-[var(--color-divider)] pt-5">
                  <h3 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                    Account Status Controls
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                    Suspension is enforced by the Mavly server on every protected
                    request and is reversible without deleting projects or data.
                  </p>

                  {selectedUser.status === 'Suspended' &&
                    selectedUser.suspensionReason && (
                      <p className="mt-2 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3 py-2 text-[12px] leading-[1.45] text-[var(--color-danger)]">
                        Reason: {selectedUser.suspensionReason}
                      </p>
                    )}

                  <div className="mt-3">
                    {selectedUser.status === 'Active' ? (
                      <button
                        type="button"
                        onClick={() =>
                          requestStatusChange(selectedUser, 'Suspended')
                        }
                        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-surface)] px-3.5 text-[13px] font-medium text-[var(--color-danger)] transition-colors duration-150 hover:border-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-danger)]/30"
                      >
                        <ShieldAlert className="h-4 w-4" strokeWidth={1.85} />
                        <span>Suspend Account</span>
                      </button>
                    ) : (
                      <MavlyButton
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          requestStatusChange(selectedUser, 'Active')
                        }
                      >
                        <UserCheck className="h-4 w-4" strokeWidth={1.85} />
                        <span>Reactivate Account</span>
                      </MavlyButton>
                    )}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Plan Change Confirmation Dialog */}
      <ConfirmationDialog
        open={pendingPlanConfirm !== null}
        title={
          pendingPlanConfirm
            ? `${
                PLAN_RANK[pendingPlanConfirm.nextPlan] >
                PLAN_RANK[pendingPlanConfirm.user.plan]
                  ? 'Upgrade'
                  : 'Downgrade'
            } Plan for ${pendingPlanConfirm.user.name || pendingPlanConfirm.user.email}?`
            : 'Confirm Plan Change'
        }
        description={
          pendingPlanConfirm
            ? `Change the plan preview from ${pendingPlanConfirm.user.plan} to ${pendingPlanConfirm.nextPlan} for ${pendingPlanConfirm.user.email}.`
            : ''
        }
        confirmLabel="Apply Preview"
        demoNotice="Plan assignment is not connected to billing yet. This preview does not change the real subscription or charge the account."
        onCancel={() => setPendingPlanConfirm(null)}
        onConfirm={() => {
          if (!pendingPlanConfirm) return;
          const { user, nextPlan } = pendingPlanConfirm;
          onChangeUserPlan(user.id, nextPlan);
          setSelectedDetail((previous) =>
            previous
              ? {
                  ...previous,
                  user: { ...previous.user, plan: nextPlan },
                }
              : previous
          );
          setNotice(
            `Plan preview only — no billing or subscription change was applied for ${user.name || user.email}.`
          );
          setPendingPlanConfirm(null);
          setIsChangingPlan(false);
        }}
      />

      {/* Account Status Confirmation Dialog */}
      <ConfirmationDialog
        open={pendingStatusAction !== null}
        title={
          pendingStatusAction?.nextStatus === 'Suspended'
            ? `Suspend ${pendingStatusAction.user.name || pendingStatusAction.user.email}?`
            : `Reactivate ${pendingStatusAction?.user.name || pendingStatusAction?.user.email || 'Account'}?`
        }
        description={
          pendingStatusAction?.nextStatus === 'Suspended'
            ? `This immediately blocks ${pendingStatusAction.user.email} from protected Mavly features, including the dashboard, workspace, generation, publishing and project APIs.`
            : `This restores ${pendingStatusAction?.user.email} to active status. Existing projects, credits and account data are preserved.`
        }
        confirmLabel={
          pendingStatusAction?.nextStatus === 'Suspended'
            ? 'Suspend Account'
            : 'Reactivate Account'
        }
        tone={
          pendingStatusAction?.nextStatus === 'Suspended' ? 'danger' : 'neutral'
        }
        demoNotice={
          pendingStatusAction?.nextStatus === 'Suspended'
            ? 'The account status is stored in Supabase and broadcast to the affected user’s open sessions in real time.'
            : 'Reactivation is stored in Supabase and restores access in the affected user’s open sessions in real time.'
        }
        errorMessage={statusError}
        reasonField={
          pendingStatusAction?.nextStatus === 'Suspended'
            ? {
                value: pendingStatusAction.reason,
                onChange: (value) =>
                  setPendingStatusAction((previous) =>
                    previous ? { ...previous, reason: value } : previous
                  ),
                error: null,
                disabled: statusSubmitting,
              }
            : undefined
        }
        busy={statusSubmitting}
        confirmDisabled={
          pendingStatusAction?.nextStatus === 'Suspended' &&
          pendingStatusAction.reason.trim().length < 3
        }
        onCancel={() => {
          if (statusSubmitting) return;
          setPendingStatusAction(null);
          setStatusError(null);
        }}
        onConfirm={() => {
          void handleConfirmStatus();
        }}
      />
    </>
  );
};
