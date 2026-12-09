import React, { useMemo } from 'react';
import { ShieldAlert, UserCheck, UserMinus, Users } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { UserTable } from './UserTable';
import type {
  AdminDemoUser,
  AdminUserStatus,
  MavlyPlanTier,
} from './adminData';

interface AdminUsersPageProps {
  users: AdminDemoUser[];
  onChangeUserPlan: (userId: string, nextPlan: MavlyPlanTier) => void;
  onToggleUserStatus: (userId: string, nextStatus: AdminUserStatus) => void;
}

export const AdminUsersPage: React.FC<AdminUsersPageProps> = ({
  users,
  onChangeUserPlan,
  onToggleUserStatus,
}) => {
  const counts = useMemo(() => {
    const total = users.length;
    const free = users.filter((u) => u.plan === 'Free').length;
    const paid = users.filter((u) => u.plan !== 'Free').length;
    const suspended = users.filter((u) => u.status === 'Suspended').length;
    return { total, free, paid, suspended };
  }, [users]);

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
          value={String(counts.total)}
          helperText="Local sample directory records"
          icon={Users}
        />
        <MetricCard
          label="Free Users"
          value={String(counts.free)}
          helperText="Sample accounts on Free tier"
          icon={UserMinus}
        />
        <MetricCard
          label="Paid Users"
          value={String(counts.paid)}
          helperText="Starter, Pro, Agency & Custom sample tiers"
          icon={UserCheck}
        />
        <MetricCard
          label="Suspended Users"
          value={String(counts.suspended)}
          helperText="Marked suspended in sample state"
          icon={ShieldAlert}
        />
      </div>

      {/* Interactive Search, Filters & User Table */}
      <UserTable
        users={users}
        onChangeUserPlan={onChangeUserPlan}
        onToggleUserStatus={onToggleUserStatus}
      />
    </div>
  );
};
