import React, { useEffect } from 'react';
import { AdminAuthPage } from './AdminAuthPage';
import { AdminLayout } from './AdminLayout';
import {
  ADMIN_ROUTES,
  readAdminDemoSession,
  type AdminDashboardRoute,
} from './adminData';

const DASHBOARD_ROUTES_LIST: readonly AdminDashboardRoute[] = [
  ADMIN_ROUTES.overview,
  ADMIN_ROUTES.users,
  ADMIN_ROUTES.payments,
  ADMIN_ROUTES.controls,
  ADMIN_ROUTES.generationHealth,
  ADMIN_ROUTES.activity,
];

interface AdminRouterProps {
  normalizedPath: string;
  onNavigate: (path: string) => void;
  onReplacePath: (path: string) => void;
}

export const AdminRouter: React.FC<AdminRouterProps> = ({
  normalizedPath,
  onNavigate,
  onReplacePath,
}) => {
  const session = readAdminDemoSession();
  const isAuthRoute = normalizedPath === ADMIN_ROUTES.auth;

  useEffect(() => {
    if (!isAuthRoute && !session) {
      onReplacePath(ADMIN_ROUTES.auth);
    } else if (normalizedPath === '/adminsh') {
      onReplacePath(session ? ADMIN_ROUTES.overview : ADMIN_ROUTES.auth);
    }
  }, [isAuthRoute, normalizedPath, session, onReplacePath]);

  if (isAuthRoute) {
    return <AdminAuthPage onNavigate={onNavigate} />;
  }

  if (!session) {
    return (
      <AdminAuthPage onNavigate={onNavigate} redirectedFromGuard={true} />
    );
  }

  const resolvedRoute: AdminDashboardRoute = (
    DASHBOARD_ROUTES_LIST as readonly string[]
  ).includes(normalizedPath)
    ? (normalizedPath as AdminDashboardRoute)
    : ADMIN_ROUTES.overview;

  return (
    <AdminLayout
      activeRoute={resolvedRoute}
      session={session}
      onNavigate={onNavigate}
    />
  );
};
