import React from 'react';
import { ChevronRight, LogOut, Menu } from 'lucide-react';
import {
  ADMIN_ROUTES,
  type AdminDashboardRoute,
  type AdminDemoSession,
} from './adminData';

const ROUTE_META: Record<
  AdminDashboardRoute,
  { title: string; breadcrumb: string }
> = {
  [ADMIN_ROUTES.overview]: { title: 'Overview', breadcrumb: 'Overview' },
  [ADMIN_ROUTES.users]: { title: 'Users', breadcrumb: 'Users' },
  [ADMIN_ROUTES.payments]: { title: 'Payments', breadcrumb: 'Payments' },
  [ADMIN_ROUTES.controls]: {
    title: 'Platform Controls',
    breadcrumb: 'Platform Controls',
  },
  [ADMIN_ROUTES.generationHealth]: {
    title: 'Generation Health',
    breadcrumb: 'Generation Health',
  },
  [ADMIN_ROUTES.activity]: {
    title: 'Activity Log',
    breadcrumb: 'Activity Log',
  },
};

interface AdminHeaderProps {
  activeRoute: AdminDashboardRoute;
  session: AdminDemoSession;
  onOpenMobileMenu: () => void;
  onNavigateRoute: (route: AdminDashboardRoute) => void;
  onSignOut: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  activeRoute,
  session,
  onOpenMobileMenu,
  onNavigateRoute,
  onSignOut,
}) => {
  const meta = ROUTE_META[activeRoute];

  return (
    <header className="sticky top-0 z-30 flex min-h-[64px] w-full shrink-0 items-center justify-between gap-4 border-b border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-4 py-2.5 sm:px-7">
      {/* Left: Mobile trigger + Breadcrumbs & Current Page Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open admin menu"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#181C19] transition-colors duration-150 hover:border-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] md:hidden"
        >
          <Menu className="h-4 w-4" strokeWidth={1.85} />
        </button>

        <div className="min-w-0">
          <nav
            aria-label="Admin breadcrumb"
            className="flex items-center gap-1 text-[11.5px] text-[#778078]"
          >
            <button
              type="button"
              onClick={() => onNavigateRoute(ADMIN_ROUTES.overview)}
              className="cursor-pointer font-medium transition-colors hover:text-[#181C19] focus:outline-none focus-visible:underline"
            >
              Mavly Admin
            </button>
            <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate font-medium text-[#424A43]">
              {meta.breadcrumb}
            </span>
          </nav>
          <h1 className="truncate text-[16px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#181C19]">
            {meta.title}
          </h1>
        </div>
      </div>

      {/* Right: Frontend Demo Mode indicator + Demo Admin Identity + Sign Out */}
      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
        <span className="hidden rounded-md border border-[#576A5A]/25 bg-[#DEE5DD]/45 px-2.5 py-1 text-[11.5px] font-medium text-[#576A5A] whitespace-nowrap sm:inline-block">
          Frontend Demo Mode
        </span>

        <div className="flex items-center gap-2.5 border-l border-[rgba(24,28,25,0.10)] pl-2.5 sm:pl-3.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#576A5A]/25 bg-[#DEE5DD]/55 text-[12px] font-semibold text-[#181C19]"
          >
            {session.initials}
          </span>
          <div className="hidden text-left lg:block">
            <p className="text-[13px] font-medium leading-[1.2] text-[#181C19] whitespace-nowrap">
              {session.name}
            </p>
            <p className="mt-0.5 text-[11px] leading-[1.2] text-[#778078] whitespace-nowrap">
              {session.roleLabel}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] px-3 text-[12.5px] font-medium text-[#424A43] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#576A5A] hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={1.85} />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
};
