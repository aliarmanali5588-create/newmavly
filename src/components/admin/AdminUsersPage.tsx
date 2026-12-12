import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ShieldAlert, UserCheck, UserMinus, Users } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { UserTable } from './UserTable';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabaseClient';
import {
  fetchAdminUserDetail,
  fetchAdminUsers,
  reactivateAdminUser,
  suspendAdminUser,
} from './adminUsersApi';
import type {
  AdminUserDetail,
  AdminUserFilters,
  AdminUserRecord,
  AdminUsersSummary,
  AdminUserStatus,
  MavlyPlanTier,
} from './adminData';

const DEFAULT_FILTERS: AdminUserFilters = {
  search: '',
  plan: 'all',
  status: 'all',
  joinDate: 'all',
};

function describeAdminError(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return 'The user directory could not be loaded.';
}

export const AdminUsersPage: React.FC = () => {
  const { accessToken } = useAuth();
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [summary, setSummary] = useState<AdminUsersSummary | null>(null);
  const [filters, setFilters] = useState<AdminUserFilters>(DEFAULT_FILTERS);
  const [offset, setOffset] = useState(0);
  const [page, setPage] = useState({ total: 0, limit: 200 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestSequence = useRef(0);

  const loadUsers = useCallback(
    async (
      nextFilters: AdminUserFilters,
      options: { showLoading?: boolean; offset?: number } = {}
    ): Promise<void> => {
      if (!accessToken) {
        setUsers([]);
        setSummary(null);
        setPage({ total: 0, limit: 200 });
        setLoading(false);
        setError('Your admin session has expired. Sign in again.');
        return;
      }

      const sequence = ++requestSequence.current;
      if (options.showLoading !== false) setLoading(true);
      setError(null);

      try {
        const result = await fetchAdminUsers(accessToken, nextFilters, {
          offset: options.offset,
        });
        if (sequence !== requestSequence.current) return;
        const requestedOffset = options.offset ?? 0;
        const lastPageOffset =
          result.total === 0
            ? 0
            : Math.floor((result.total - 1) / result.limit) * result.limit;
        if (requestedOffset > lastPageOffset) {
          setOffset(lastPageOffset);
          return;
        }
        setUsers(result.users);
        setSummary(result.summary);
        setPage({ total: result.total, limit: result.limit });
      } catch (err) {
        if (sequence !== requestSequence.current) return;
        setError(describeAdminError(err));
      } finally {
        if (sequence === requestSequence.current) setLoading(false);
      }
    },
    [accessToken]
  );

  useEffect(() => {
    // Debounce search typing and rapid filter changes while keeping every
    // filter combination server-side and authoritative.
    const timer = window.setTimeout(() => {
      void loadUsers(filters, { offset });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [filters, loadUsers, offset]);

  // Keep the latest filters and loader in refs so the Realtime channel below
  // subscribes exactly once per session instead of re-subscribing on every
  // keystroke, while still refreshing with the current filter set.
  const filtersRef = useRef(filters);
  filtersRef.current = filters;
  const offsetRef = useRef(offset);
  offsetRef.current = offset;
  const loadUsersRef = useRef(loadUsers);
  loadUsersRef.current = loadUsers;

  const refreshQuietly = useCallback(() => {
    void loadUsersRef.current(filtersRef.current, {
      showLoading: false,
      offset: offsetRef.current,
    });
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client || !accessToken) return;

    // The admin has a SELECT policy on every status row, so Realtime keeps
    // the directory and summary cards synchronized without a page refresh.
    const channel = client
      .channel('admin-account-status-directory')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'mavly_account_status',
        },
        () => {
          refreshQuietly();
        }
      )
      .subscribe();

    return () => {
      void client.removeChannel(channel);
    };
  }, [accessToken, refreshQuietly]);

  useEffect(() => {
    const refreshVisibleDirectory = () => {
      if (document.visibilityState === 'visible') refreshQuietly();
    };
    window.addEventListener('focus', refreshVisibleDirectory);
    const interval = window.setInterval(refreshVisibleDirectory, 60_000);
    return () => {
      window.removeEventListener('focus', refreshVisibleDirectory);
      window.clearInterval(interval);
    };
  }, [refreshQuietly]);

  const handleFiltersChange = useCallback((nextFilters: AdminUserFilters) => {
    setFilters(nextFilters);
    setOffset(0);
  }, []);

  const handleToggleUserStatus = useCallback(
    async (
      userId: string,
      nextStatus: AdminUserStatus,
      reason?: string
    ): Promise<AdminUserDetail> => {
      if (!accessToken) {
        throw new Error('Your admin session has expired. Sign in again.');
      }

      const detail =
        nextStatus === 'Suspended'
          ? await suspendAdminUser(accessToken, userId, reason ?? '')
          : await reactivateAdminUser(accessToken, userId);

      setUsers((previous) =>
        previous.map((user) => (user.id === detail.user.id ? detail.user : user))
      );
      refreshQuietly();
      return detail;
    },
    [accessToken, refreshQuietly]
  );

  const handleSuspendUser = useCallback(
    (userId: string, reason: string) =>
      handleToggleUserStatus(userId, 'Suspended', reason),
    [handleToggleUserStatus]
  );

  const handleReactivateUser = useCallback(
    (userId: string) => handleToggleUserStatus(userId, 'Active'),
    [handleToggleUserStatus]
  );

  const handleLoadUserDetail = useCallback(
    async (userId: string): Promise<AdminUserDetail> => {
      if (!accessToken) {
        throw new Error('Your admin session has expired. Sign in again.');
      }
      return fetchAdminUserDetail(accessToken, userId);
    },
    [accessToken]
  );

  const handleChangeUserPlan = useCallback(
    (userId: string, nextPlan: MavlyPlanTier) => {
      // Plan assignment is intentionally out of scope for this task. The
      // existing Change Plan interaction remains a local preview only and is
      // not presented as a billing or subscription update.
      setUsers((previous) =>
        previous.map((user) =>
          user.id === userId ? { ...user, plan: nextPlan } : user
        )
      );
    },
    []
  );

  const counts = useMemo(
    () => ({
      total: summary ? String(summary.total) : loading ? '…' : '—',
      free: summary ? String(summary.free) : loading ? '…' : '—',
      paid: summary ? String(summary.paid) : loading ? '…' : '—',
      suspended: summary ? String(summary.suspended) : loading ? '…' : '—',
    }),
    [loading, summary]
  );

  return (
    <div className="space-y-6">
      {/* Page Introduction */}
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[24px]">
          Users
        </h2>
        <p className="mt-1 text-[13.5px] text-[var(--color-text-secondary)]">
          Manage Mavly accounts, subscriptions and account status.
        </p>
      </div>

      {/* 4 User Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Users"
          value={counts.total}
          helperText="Registered Mavly accounts"
          icon={Users}
        />
        <MetricCard
          label="Free Users"
          value={counts.free}
          helperText="Accounts on the Free tier"
          icon={UserMinus}
        />
        <MetricCard
          label="Paid Users"
          value={counts.paid}
          helperText="Accounts with active paid subscriptions"
          icon={UserCheck}
        />
        <MetricCard
          label="Suspended Users"
          value={counts.suspended}
          helperText="Accounts currently restricted"
          icon={ShieldAlert}
        />
      </div>

      {/* Interactive Search, Filters & User Table */}
      <UserTable
        users={users}
        total={page.total}
        pageOffset={offset}
        pageLimit={page.limit}
        onPageChange={setOffset}
        loading={loading}
        error={error}
        onFiltersChange={handleFiltersChange}
        onRetry={() => {
          void loadUsers(filters, { offset });
        }}
        onChangeUserPlan={handleChangeUserPlan}
        onSuspendUser={handleSuspendUser}
        onReactivateUser={handleReactivateUser}
        onLoadUserDetail={handleLoadUserDetail}
      />
    </div>
  );
};
