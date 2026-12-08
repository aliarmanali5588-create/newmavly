import React, { useEffect, useMemo, useState } from 'react';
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
  type AdminDemoUser,
  type AdminUserStatus,
  type MavlyPlanTier,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

type DateFilterOption = 'all' | '7d' | '30d' | '90d';

interface UserTableProps {
  users: AdminDemoUser[];
  onChangeUserPlan: (userId: string, nextPlan: MavlyPlanTier) => void;
  onToggleUserStatus: (userId: string, nextStatus: AdminUserStatus) => void;
}

export const UserTable: React.FC<UserTableProps> = ({
  users,
  onChangeUserPlan,
  onToggleUserStatus,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState<'all' | MavlyPlanTier>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AdminUserStatus>(
    'all'
  );
  const [dateFilter, setDateFilter] = useState<DateFilterOption>('all');

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [isChangingPlan, setIsChangingPlan] = useState(false);
  const [draftPlan, setDraftPlan] = useState<MavlyPlanTier>('Starter');
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const [pendingStatusAction, setPendingStatusAction] = useState<{
    user: AdminDemoUser;
    nextStatus: AdminUserStatus;
  } | null>(null);

  const [pendingPlanConfirm, setPendingPlanConfirm] = useState<{
    user: AdminDemoUser;
    nextPlan: MavlyPlanTier;
  } | null>(null);

  const selectedUser = useMemo(
    () => users.find((u) => u.id === selectedUserId) ?? null,
    [users, selectedUserId]
  );

  useEffect(() => {
    if (!selectedUser) {
      setIsChangingPlan(false);
      return;
    }
    setDraftPlan(selectedUser.plan);
  }, [selectedUser]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !pendingStatusAction && !pendingPlanConfirm) {
        setSelectedUserId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pendingStatusAction, pendingPlanConfirm]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    const referenceDate = new Date('2026-12-08T00:00:00Z').getTime();

    return users.filter((u) => {
      if (
        q &&
        !u.name.toLowerCase().includes(q) &&
        !u.email.toLowerCase().includes(q) &&
        !u.id.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (planFilter !== 'all' && u.plan !== planFilter) {
        return false;
      }
      if (statusFilter !== 'all' && u.status !== statusFilter) {
        return false;
      }
      if (dateFilter !== 'all') {
        const joinedMs = new Date(`${u.joinedDate}T00:00:00Z`).getTime();
        const diffDays = (referenceDate - joinedMs) / (1000 * 60 * 60 * 24);
        if (dateFilter === '7d' && diffDays > 7) return false;
        if (dateFilter === '30d' && diffDays > 30) return false;
        if (dateFilter === '90d' && diffDays > 90) return false;
      }
      return true;
    });
  }, [users, search, planFilter, statusFilter, dateFilter]);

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

  return (
    <>
      <section
        aria-label="User directory"
        className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]"
      >
        {/* Search & Filters Toolbar */}
        <div className="flex flex-col gap-3 border-b border-[rgba(24,28,25,0.08)] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative min-w-0 flex-1 lg:max-w-[340px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778078]"
              strokeWidth={1.85}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              aria-label="Search users by name or email"
              className="h-9 w-full rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] pl-9 pr-3 text-[13px] text-[#181C19] placeholder:text-[#778078] focus:border-[#576A5A] focus:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/20"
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
              className="h-9 cursor-pointer rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] px-3 text-[12.5px] font-medium text-[#424A43] focus:border-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/20"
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
              className="h-9 cursor-pointer rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] px-3 text-[12.5px] font-medium text-[#424A43] focus:border-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/20"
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
              className="h-9 cursor-pointer rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] px-3 text-[12.5px] font-medium text-[#424A43] focus:border-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/20"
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
                className="h-9 cursor-pointer rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-3 text-[12px] font-medium text-[#576A5A] transition-colors hover:border-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Inline Demo Confirmation Banner */}
        <AnimatePresence>
          {demoNotice && (
            <motion.div
              role="status"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              className="flex items-center justify-between gap-3 border-b border-[#576A5A]/20 bg-[#DEE5DD]/45 px-4 py-2.5 text-[12.5px] text-[#181C19]"
            >
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-[#576A5A]" />
                <span>{demoNotice}</span>
              </span>
              <button
                type="button"
                onClick={() => setDemoNotice(null)}
                aria-label="Dismiss demo notice"
                className="cursor-pointer rounded p-1 text-[#778078] hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Responsive Table */}
        {filteredUsers.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[14.5px] font-medium text-[#181C19]">
              No matching demonstration accounts
            </p>
            <p className="mt-1 text-[13px] text-[#778078]">
              Try adjusting your search query or clearing the active plan and
              status filters.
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
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] text-[11.5px] font-medium uppercase tracking-[0.05em] text-[#778078]">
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
              <tbody className="divide-y divide-[rgba(24,28,25,0.08)] text-[13.5px]">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    onClick={() => {
                      setSelectedUserId(user.id);
                      setIsChangingPlan(false);
                    }}
                    className="cursor-pointer transition-colors duration-150 hover:bg-[#FAFAF8]"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[11.5px] font-semibold text-[#181C19]">
                          {user.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#181C19]">
                            {user.name}
                          </p>
                          <p className="truncate text-[12px] text-[#778078]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-[#181C19]">
                      {user.plan}
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-[#424A43] tabular-nums">
                      {user.credits.toLocaleString('en-US')}
                    </td>
                    <td className="px-4 py-3 text-[#424A43] tabular-nums">
                      {user.joinedDate}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                          user.status === 'Active'
                            ? 'border-[#576A5A]/25 bg-[#DEE5DD]/45 text-[#576A5A]'
                            : 'border-[#B91C1C]/25 bg-[#DC2626]/5 text-[#B91C1C]'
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
                          setSelectedUserId(user.id);
                          setIsChangingPlan(false);
                        }}
                        className="cursor-pointer rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] px-3 py-1.5 text-[12px] font-medium text-[#181C19] whitespace-nowrap transition-colors duration-150 hover:border-[#576A5A] hover:text-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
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
              className="fixed inset-0 bg-[#181C19]/30"
            />

            <motion.aside
              initial={shouldReduceMotion ? false : { x: 420 }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: 420 }}
              transition={{ duration: 0.24, ease: easeMinimal }}
              className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] shadow-[-16px_0_40px_-24px_rgba(24,28,25,0.20)]"
            >
              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-3 border-b border-[rgba(24,28,25,0.08)] px-6 py-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#576A5A]/25 bg-[#DEE5DD]/55 text-[14px] font-semibold text-[#181C19]">
                    {selectedUser.initials}
                  </span>
                  <div className="min-w-0">
                    <h2
                      id="user-detail-drawer-title"
                      className="truncate text-[17px] font-semibold text-[#181C19]"
                    >
                      {selectedUser.name}
                    </h2>
                    <p className="truncate text-[13px] text-[#778078]">
                      {selectedUser.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedUserId(null)}
                  aria-label="Close user details"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors hover:bg-[#FAFAF8] hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.85} />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                <div className="rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-3.5 py-2.5 text-[12px] text-[#778078]">
                  Sample demonstration record · Changes affect local UI state
                  only and are logged in the local Activity Log.
                </div>

                {/* Key Attributes */}
                <dl className="grid grid-cols-2 gap-4 rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-4 text-[13px]">
                  <div>
                    <dt className="text-[11.5px] text-[#778078]">User ID</dt>
                    <dd className="mt-0.5 font-mono text-[12.5px] text-[#181C19]">
                      {selectedUser.id}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[#778078]">
                      Account Status
                    </dt>
                    <dd className="mt-1">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                          selectedUser.status === 'Active'
                            ? 'border-[#576A5A]/25 bg-[#DEE5DD]/45 text-[#576A5A]'
                            : 'border-[#B91C1C]/25 bg-[#DC2626]/5 text-[#B91C1C]'
                        }`}
                      >
                        {selectedUser.status}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[#778078]">
                      Current Plan
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#181C19]">
                      {selectedUser.plan}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[#778078]">
                      Credit Balance (Demo)
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#181C19] tabular-nums">
                      {selectedUser.credits.toLocaleString('en-US')} credits
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[#778078]">
                      Registration Date
                    </dt>
                    <dd className="mt-0.5 text-[#181C19] tabular-nums">
                      {selectedUser.joinedDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] text-[#778078]">
                      Sample Websites
                    </dt>
                    <dd className="mt-0.5 text-[#181C19] tabular-nums">
                      {selectedUser.websitesCount}
                    </dd>
                  </div>
                </dl>

                {/* Subscription Details */}
                <div className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-4">
                  <h3 className="text-[13px] font-semibold text-[#181C19]">
                    Subscription Details (Sample)
                  </h3>
                  <div className="mt-2.5 space-y-1.5 text-[12.5px] text-[#424A43]">
                    <p>
                      Billing cycle:{' '}
                      <span className="font-medium text-[#181C19]">
                        {selectedUser.billingCycle}
                      </span>{' '}
                      · Currency:{' '}
                      <span className="font-medium text-[#181C19]">
                        {selectedUser.billingCurrency}
                      </span>
                    </p>
                    <p className="text-[#778078]">{selectedUser.renewalLabel}</p>
                  </div>
                </div>

                {/* Change Plan Section (Upgrade / Downgrade) */}
                <div className="border-t border-[rgba(24,28,25,0.08)] pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-[14px] font-semibold text-[#181C19]">
                        Plan Assignment
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#778078]">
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
                    <div className="mt-4 space-y-3 rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-4">
                      <div className="grid grid-cols-1 gap-2">
                        {ADMIN_MAVLY_PLANS.map((planOption) => {
                          const isCurrent = selectedUser.plan === planOption.id;
                          const isSelected = draftPlan === planOption.id;
                          return (
                            <button
                              key={planOption.id}
                              type="button"
                              onClick={() => setDraftPlan(planOption.id)}
                              className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                                isSelected
                                  ? 'border-[#576A5A] bg-[#FFFFFF]'
                                  : 'border-[rgba(24,28,25,0.08)] bg-[#FFFFFF]/70 hover:border-[#576A5A]/45'
                              }`}
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-semibold text-[#181C19]">
                                    {planOption.name}
                                  </span>
                                  {isCurrent && (
                                    <span className="text-[11px] font-medium text-[#576A5A]">
                                      · Current
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-[11.5px] text-[#778078]">
                                  {planOption.monthlyUsdLabel}
                                </p>
                              </div>
                              {isSelected && (
                                <Check className="h-4 w-4 text-[#576A5A]" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {draftPlan !== selectedUser.plan && (
                        <div className="flex items-center justify-between rounded-lg border border-[#576A5A]/25 bg-[#DEE5DD]/45 px-3 py-2 text-[12px] text-[#181C19]">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            {draftDirection === 'Upgrade' ? (
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#576A5A]" />
                            ) : (
                              <ArrowDownRight className="h-3.5 w-3.5 text-[#B45309]" />
                            )}
                            {draftDirection}: {selectedUser.plan} → {draftPlan}
                          </span>
                          <span className="text-[#778078]">Demo preview</span>
                        </div>
                      )}

                      <div className="flex items-center justify-end gap-2 pt-1">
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
                <div className="border-t border-[rgba(24,28,25,0.08)] pt-5">
                  <h3 className="text-[14px] font-semibold text-[#181C19]">
                    Account Status Controls
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#778078]">
                    Suspending or reactivating updates only the local frontend
                    demonstration list.
                  </p>

                  <div className="mt-3">
                    {selectedUser.status === 'Active' ? (
                      <button
                        type="button"
                        onClick={() =>
                          setPendingStatusAction({
                            user: selectedUser,
                            nextStatus: 'Suspended',
                          })
                        }
                        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#B91C1C]/30 bg-[#FFFFFF] px-3.5 text-[13px] font-medium text-[#B91C1C] transition-colors duration-150 hover:border-[#B91C1C] hover:bg-[#DC2626]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]/30"
                      >
                        <ShieldAlert className="h-4 w-4" strokeWidth={1.85} />
                        <span>Suspend Account</span>
                      </button>
                    ) : (
                      <MavlyButton
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          setPendingStatusAction({
                            user: selectedUser,
                            nextStatus: 'Active',
                          })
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
              } Plan for ${pendingPlanConfirm.user.name}?`
            : 'Confirm Plan Change'
        }
        description={
          pendingPlanConfirm
            ? `Change local demo subscription tier from ${pendingPlanConfirm.user.plan} to ${pendingPlanConfirm.nextPlan} for ${pendingPlanConfirm.user.email}.`
            : ''
        }
        confirmLabel="Confirm Demo Change"
        demoNotice="Demo change only — not applied to a real account. No billing charge or live subscription update will occur."
        onCancel={() => setPendingPlanConfirm(null)}
        onConfirm={() => {
          if (!pendingPlanConfirm) return;
          onChangeUserPlan(
            pendingPlanConfirm.user.id,
            pendingPlanConfirm.nextPlan
          );
          setDemoNotice(
            `Demo change only — not applied to a real account: updated ${pendingPlanConfirm.user.name} from ${pendingPlanConfirm.user.plan} to ${pendingPlanConfirm.nextPlan}.`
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
            ? `Suspend ${pendingStatusAction.user.name}?`
            : `Reactivate ${pendingStatusAction?.user.name ?? 'Account'}?`
        }
        description={
          pendingStatusAction?.nextStatus === 'Suspended'
            ? `This will mark ${pendingStatusAction.user.email} as Suspended in the local demonstration table.`
            : `This will restore ${pendingStatusAction?.user.email} to Active status in the local demonstration table.`
        }
        confirmLabel={
          pendingStatusAction?.nextStatus === 'Suspended'
            ? 'Suspend Demo Account'
            : 'Reactivate Demo Account'
        }
        tone={
          pendingStatusAction?.nextStatus === 'Suspended' ? 'danger' : 'neutral'
        }
        demoNotice="Demo change only — not applied to a real account. Actual user sessions and access are unaffected."
        onCancel={() => setPendingStatusAction(null)}
        onConfirm={() => {
          if (!pendingStatusAction) return;
          onToggleUserStatus(
            pendingStatusAction.user.id,
            pendingStatusAction.nextStatus
          );
          setDemoNotice(
            `Demo change only — not applied to a real account: ${pendingStatusAction.user.name} is now marked ${pendingStatusAction.nextStatus}.`
          );
          setPendingStatusAction(null);
        }}
      />
    </>
  );
};
