import React from 'react';
import { ArrowLeft, Menu, Plus, X } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import {
  type AccountProfileState,
  type DashboardRoute,
} from './dashboardData';
import { getTemplateMetadataById } from '../../../templates/registry';

interface DashboardTopBarProps {
  activeRoute: DashboardRoute;
  userProfile: AccountProfileState;
  onOpenMobileMenu: () => void;
  onNavigateDashboard: (route: DashboardRoute) => void;
  onNavigateExternalRoute: (path: string) => void;
  phaseNotice: string | null;
  onDismissPhaseNotice: () => void;
}

const ROUTE_TITLES: Partial<Record<DashboardRoute, string>> = {
  '/dashboard': 'Home',
  '/dashboard/templates': 'Templates',
  '/dashboard/websites': 'All Websites',
  '/dashboard/chat': 'Chat',
  '/dashboard/credits': 'Credits',
  '/dashboard/pricing': 'Pricing',
  '/dashboard/settings/account': 'Account',
  '/dashboard/settings/domains': 'Domains',
  '/dashboard/settings/billing': 'Plans & Billing',
  '/dashboard/settings/invoices': 'Invoices',
  '/dashboard/invite': 'Invite Friends',
  '/dashboard/docs': 'Documentation',
  '/dashboard/community': 'Community',
};

export const DashboardTopBar: React.FC<DashboardTopBarProps> = ({
  activeRoute,
  userProfile,
  onOpenMobileMenu,
  onNavigateDashboard,
  onNavigateExternalRoute,
  phaseNotice,
  onDismissPhaseNotice,
}) => {
  const isTemplatesPreview =
    activeRoute.startsWith('/dashboard/templates/') &&
    activeRoute !== '/dashboard/templates';
  const templateId = isTemplatesPreview
    ? activeRoute.replace('/dashboard/templates/', '').split('/')[0]
    : null;
  const templateMeta = templateId ? getTemplateMetadataById(templateId) : null;
  const pageTitle = templateMeta
    ? templateMeta.name
    : isTemplatesPreview
      ? 'Template Preview'
      : (ROUTE_TITLES[activeRoute] ?? 'Home');
  const isSettingsRoute = activeRoute.startsWith('/dashboard/settings/');

  return (
    <header className="sticky top-0 z-20 w-full border-b border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Mobile Menu Trigger + Breadcrumb */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open dashboard navigation"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#181C19] transition-colors duration-150 hover:border-[#576A5A]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] md:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={1.85} />
          </button>

          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-2 text-[13.5px]"
          >
            <button
              type="button"
              onClick={() => onNavigateDashboard('/dashboard')}
              className="cursor-pointer rounded text-[#778078] transition-colors duration-150 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] whitespace-nowrap"
            >
              Dashboard
            </button>
            {isSettingsRoute && (
              <>
                <span aria-hidden="true" className="text-[#778078]/60">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateDashboard('/dashboard/settings/account')}
                  className="cursor-pointer rounded text-[#778078] transition-colors duration-150 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] whitespace-nowrap"
                >
                  Settings
                </button>
              </>
            )}
            {isTemplatesPreview && (
              <>
                <span aria-hidden="true" className="text-[#778078]/60">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateDashboard('/dashboard/templates')}
                  className="cursor-pointer rounded text-[#778078] transition-colors duration-150 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] whitespace-nowrap"
                >
                  Templates
                </button>
              </>
            )}
            <span aria-hidden="true" className="text-[#778078]/60">
              /
            </span>
            <span className="truncate font-medium text-[#181C19]">
              {pageTitle}
            </span>
          </nav>
        </div>

        {/* Right: Utility Actions */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigateExternalRoute('/')}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/35 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] sm:inline-flex whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Landing page</span>
          </button>

          {activeRoute !== '/dashboard' && (
            <MavlyButton
              variant="primary"
              size="sm"
              onClick={() => onNavigateDashboard('/dashboard')}
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
              <span>New Website</span>
            </MavlyButton>
          )}

          {userProfile.avatarDataUrl ? (
            <img
              src={userProfile.avatarDataUrl}
              alt={userProfile.name}
              title={`${userProfile.name} (${userProfile.roleLabel})`}
              className="h-8 w-8 rounded-full border border-[rgba(24,28,25,0.10)] object-cover md:hidden"
            />
          ) : (
            <span
              aria-label={userProfile.name}
              title={`${userProfile.name} (${userProfile.roleLabel})`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(24,28,25,0.10)] bg-[#DEE5DD]/70 text-[11.5px] font-semibold text-[#181C19] md:hidden"
            >
              {userProfile.initials}
            </span>
          )}
        </div>
      </div>

      {/* Restrained Phase-1 Informational Banner (for deferred profile actions) */}
      {phaseNotice && (
        <div className="border-t border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-5 py-2.5 sm:px-8">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 text-[12.5px] text-[#424A43]">
            <span>{phaseNotice}</span>
            <button
              type="button"
              onClick={onDismissPhaseNotice}
              aria-label="Dismiss notice"
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-[#778078] transition-colors hover:bg-[#DEE5DD]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
