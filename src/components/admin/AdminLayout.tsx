import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ActivityLogTable } from './ActivityLogTable';
import { AdminHeader } from './AdminHeader';
import { AdminOverviewPage } from './AdminOverviewPage';
import { AdminPaymentsPage } from './AdminPaymentsPage';
import { AdminSidebar } from './AdminSidebar';
import { AdminUsersPage } from './AdminUsersPage';
import { BannerEditor } from './BannerEditor';
import { GenerationHealthPanel } from './GenerationHealthPanel';
import { useAuth } from '../../context/AuthContext';
import {
  ADMIN_ROUTES,
  INITIAL_ADMIN_ACTIVITY_LOG,
  INITIAL_ADMIN_USERS,
  INITIAL_GENERATION_HEALTH,
  INITIAL_MAINTENANCE_BANNER,
  formatAdminTimestampNow,
  type AdminActivityActionType,
  type AdminActivityLogEntry,
  type AdminDashboardRoute,
  type AdminSession,
  type AdminDemoUser,
  type AdminUserStatus,
  type GenerationHealthSnapshot,
  type MaintenanceBannerConfig,
  type MavlyPlanTier,
  type WorkerStatusState,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface AdminLayoutProps {
  activeRoute: AdminDashboardRoute;
  session: AdminSession;
  onNavigate: (path: string) => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeRoute,
  session,
  onNavigate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { signOut } = useAuth();
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [users, setUsers] = useState<AdminDemoUser[]>(INITIAL_ADMIN_USERS);
  const [banner, setBanner] = useState<MaintenanceBannerConfig | null>(
    INITIAL_MAINTENANCE_BANNER
  );
  const [generationHealth, setGenerationHealth] =
    useState<GenerationHealthSnapshot>(INITIAL_GENERATION_HEALTH);
  const [activityLog, setActivityLog] = useState<AdminActivityLogEntry[]>(
    INITIAL_ADMIN_ACTIVITY_LOG
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0 });
  }, [activeRoute]);

  const appendActivityLog = (
    action: AdminActivityActionType,
    target: string,
    details: string,
    previousValue?: string,
    newValue?: string
  ) => {
    const { display, dateIso } = formatAdminTimestampNow();
    const entry: AdminActivityLogEntry = {
      id: `act_local_${Date.now()}`,
      timestamp: display,
      dateIso,
      adminName: session.name,
      action,
      target,
      details,
      previousValue,
      newValue,
      origin: 'Local demo action',
    };
    setActivityLog((prev) => [entry, ...prev]);
  };

  const handleChangeUserPlan = (userId: string, nextPlan: MavlyPlanTier) => {
    const targetUser = users.find((u) => u.id === userId);
    if (!targetUser || targetUser.plan === nextPlan) return;

    const prevPlan = targetUser.plan;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? {
              ...u,
              plan: nextPlan,
              billingCycle: nextPlan === 'Free' ? 'None' : u.billingCycle === 'None' ? 'Monthly' : u.billingCycle,
              billingCurrency: nextPlan === 'Free' ? '—' : u.billingCurrency === '—' ? 'USD' : u.billingCurrency,
              renewalLabel:
                nextPlan === 'Free'
                  ? 'Free tier (Demo update)'
                  : `Demo change to ${nextPlan} · Not billed`,
            }
          : u
      )
    );

    appendActivityLog(
      'Plan Change',
      `${targetUser.name} (${targetUser.email})`,
      `Demo plan change from ${prevPlan} to ${nextPlan}. Not applied to a real account.`,
      prevPlan,
      nextPlan
    );
  };

  const handleToggleUserStatus = (
    userId: string,
    nextStatus: AdminUserStatus
  ) => {
    const targetUser = users.find((u) => u.id === userId);
    if (!targetUser || targetUser.status === nextStatus) return;

    const prevStatus = targetUser.status;
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
    );

    appendActivityLog(
      nextStatus === 'Suspended'
        ? 'Account Suspension'
        : 'Account Reactivation',
      `${targetUser.name} (${targetUser.email})`,
      `Marked account ${nextStatus} in local demonstration table.`,
      prevStatus,
      nextStatus
    );
  };

  const handleCreateBanner = (
    next: Omit<MaintenanceBannerConfig, 'id' | 'lastEditedAt'>
  ) => {
    const { display } = formatAdminTimestampNow();
    const created: MaintenanceBannerConfig = {
      ...next,
      id: `banner_local_${Date.now()}`,
      lastEditedAt: display,
    };
    setBanner(created);
    appendActivityLog(
      'Banner Created',
      created.heading,
      `Created local ${created.type} banner targeting ${created.placement}.`,
      'None',
      `${created.type} · ${created.placement} · ${
        created.isPublishedLocally ? 'Published (Local)' : 'Draft'
      }`
    );
  };

  const handleSaveBanner = (next: MaintenanceBannerConfig) => {
    const { display } = formatAdminTimestampNow();
    const prevSummary = banner
      ? `${banner.heading} (${banner.type} · ${banner.placement})`
      : 'None';
    const updated: MaintenanceBannerConfig = {
      ...next,
      lastEditedAt: display,
    };
    setBanner(updated);
    appendActivityLog(
      'Banner Edited',
      updated.heading,
      `Updated local banner configuration for ${updated.placement}.`,
      prevSummary,
      `${updated.heading} (${updated.type} · ${updated.placement})`
    );
  };

  const handleTogglePublishBanner = (nextPublished: boolean) => {
    if (!banner) return;
    const { display } = formatAdminTimestampNow();
    const updated: MaintenanceBannerConfig = {
      ...banner,
      isPublishedLocally: nextPublished,
      isActive: nextPublished ? true : banner.isActive,
      lastEditedAt: display,
    };
    setBanner(updated);
    appendActivityLog(
      nextPublished ? 'Banner Published' : 'Banner Hidden',
      updated.heading,
      nextPublished
        ? 'Published maintenance announcement in local demo preview only.'
        : 'Hid maintenance announcement in local demo preview.',
      banner.isPublishedLocally ? 'Published (Local)' : 'Hidden / Draft',
      nextPublished ? 'Published (Local)' : 'Hidden'
    );
  };

  const handleRemoveBanner = () => {
    if (!banner) return;
    const removedHeading = banner.heading;
    setBanner(null);
    appendActivityLog(
      'Banner Removed',
      removedHeading,
      'Removed banner draft from local Platform Controls state.',
      `${removedHeading} (${banner.type})`,
      'Removed'
    );
  };

  const handleRefreshGenerationHealth = () => {
    const { display } = formatAdminTimestampNow();
    setGenerationHealth((prev) => ({
      ...prev,
      completedJobs: prev.completedJobs + 1,
      refreshedAt: `Local sample refreshed · ${display}`,
    }));
  };

  const handleSetSampleWorkerState = (status: WorkerStatusState) => {
    const { display } = formatAdminTimestampNow();
    setGenerationHealth((prev) => ({
      ...prev,
      workerStatus: status,
      lastHeartbeat:
        status === 'Online'
          ? `Simulated local heartbeat · ${display}`
          : status === 'Offline'
          ? 'Simulated offline worker state (Sample)'
          : 'No live heartbeat — Demo / Sample data',
    }));
  };

  const handleSignOut = async () => {
    await signOut();
    onNavigate(ADMIN_ROUTES.auth);
  };

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <AdminSidebar
        activeRoute={activeRoute}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNavigateRoute={(route) => onNavigate(route)}
      />

      <div
        ref={mainScrollRef}
        className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden overscroll-y-contain"
      >
        <AdminHeader
          activeRoute={activeRoute}
          session={session}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigateRoute={(route) => onNavigate(route)}
          onSignOut={handleSignOut}
        />

        <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 sm:px-7 sm:py-8">
          <motion.div
            key={activeRoute}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22, ease: easeMinimal }}
          >
            {activeRoute === ADMIN_ROUTES.overview && (
              <AdminOverviewPage />
            )}

            {activeRoute === ADMIN_ROUTES.users && (
              <AdminUsersPage
                users={users}
                onChangeUserPlan={handleChangeUserPlan}
                onToggleUserStatus={handleToggleUserStatus}
              />
            )}

            {activeRoute === ADMIN_ROUTES.payments && <AdminPaymentsPage />}

            {activeRoute === ADMIN_ROUTES.controls && (
              <BannerEditor
                banner={banner}
                onCreateBanner={handleCreateBanner}
                onSaveBanner={handleSaveBanner}
                onTogglePublish={handleTogglePublishBanner}
                onRemoveBanner={handleRemoveBanner}
              />
            )}

            {activeRoute === ADMIN_ROUTES.generationHealth && (
              <GenerationHealthPanel
                health={generationHealth}
                onRefreshSample={handleRefreshGenerationHealth}
                onSetSampleWorkerState={handleSetSampleWorkerState}
              />
            )}

            {activeRoute === ADMIN_ROUTES.activity && (
              <ActivityLogTable entries={activityLog} />
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};
