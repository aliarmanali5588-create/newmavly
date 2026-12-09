import React, { useEffect, useState } from 'react';
import {
  DEMO_USER_PROFILE,
  INITIAL_DEMO_WEBSITES,
  type AccountProfileState,
  type DashboardRoute,
  type DemoWebsiteProject,
} from './dashboardData';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardTopBar } from './DashboardTopBar';
import { DashboardHomePage } from './DashboardHomePage';
import { DashboardWebsitesPage } from './DashboardWebsitesPage';
import { DashboardCreditsPage } from './DashboardCreditsPage';
import { DashboardInvitePage } from './DashboardInvitePage';
import {
  SettingsLayout,
  type SettingsRoute,
} from './settings/SettingsLayout';
import { SettingsAccountPage } from './settings/SettingsAccountPage';
import { SettingsDomainsPage } from './settings/SettingsDomainsPage';
import { SettingsBillingPage } from './settings/SettingsBillingPage';
import { SettingsInvoicesPage } from './settings/SettingsInvoicesPage';
import {
  DashboardCommunityPage,
  DashboardDocsPage,
  DashboardPricingPage,
} from './DashboardSecondaryPages';
import { DashboardChatPage } from './chat/DashboardChatPage';
import { TemplatesGalleryPage } from './templates/TemplatesGalleryPage';
import { TemplatePreviewPage } from './templates/TemplatePreviewPage';

interface DashboardLayoutProps {
  activeRoute: DashboardRoute;
  onNavigate: (path: string) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  activeRoute,
  onNavigate,
}) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userProfile, setUserProfile] =
    useState<AccountProfileState>(DEMO_USER_PROFILE);
  const [websites, setWebsites] = useState<DemoWebsiteProject[]>(
    INITIAL_DEMO_WEBSITES
  );
  const [highlightedWebsiteId, setHighlightedWebsiteId] = useState<
    string | null
  >(null);
  const [phaseNotice, setPhaseNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigateDashboard = (
    route: DashboardRoute,
    highlightId: string | null = null
  ) => {
    setHighlightedWebsiteId(highlightId);
    setPhaseNotice(null);
    onNavigate(route);
  };

  const handleUpdateProfile = (next: Partial<AccountProfileState>) => {
    setUserProfile((prev) => ({ ...prev, ...next }));
  };

  const handleRenameWebsite = (id: string, nextName: string) => {
    const trimmed = nextName.trim();
    if (!trimmed) return;
    setWebsites((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, name: trimmed, updatedLabel: 'Sample project · Renamed' }
          : item
      )
    );
  };

  const handleDuplicateWebsite = (id: string) => {
    setWebsites((prev) => {
      const idx = prev.findIndex((item) => item.id === id);
      if (idx === -1) return prev;
      const source = prev[idx];
      const copy: DemoWebsiteProject = {
        ...source,
        id: `${source.id}-copy-${Date.now()}`,
        name: `${source.name} (Copy)`,
        updatedLabel: 'Sample project · Duplicated',
      };
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return next;
    });
  };

  const handleArchiveWebsite = (id: string) => {
    setWebsites((prev) => prev.filter((item) => item.id !== id));
    if (highlightedWebsiteId === id) {
      setHighlightedWebsiteId(null);
    }
  };

  const handleRestoreDemoWebsites = () => {
    setWebsites(INITIAL_DEMO_WEBSITES);
    setHighlightedWebsiteId(null);
  };

  const isSettingsRoute = activeRoute.startsWith('/dashboard/settings/');
  const isTemplatePreviewRoute =
    activeRoute.startsWith('/dashboard/templates/') &&
    activeRoute !== '/dashboard/templates';

  if (isTemplatePreviewRoute) {
    const rawRest = activeRoute
      .slice('/dashboard/templates/'.length)
      .replace(/^\/+|\/+$/g, '');
    const [templateId, ...restSegments] = rawRest.split('/');
    const subPage = restSegments.length > 0 ? restSegments.join('/') : 'home';

    return (
      <TemplatePreviewPage
        templateId={templateId}
        activeSubPage={subPage}
        onSubPageChange={(nextPage) => {
          const normalized = nextPage.trim().toLowerCase();
          const targetRoute =
            !normalized || normalized === 'home'
              ? `/dashboard/templates/${templateId}`
              : `/dashboard/templates/${templateId}/${normalized}`;
          handleNavigateDashboard(targetRoute as DashboardRoute, null);
        }}
        onBack={() => handleNavigateDashboard('/dashboard/templates', null)}
      />
    );
  }

  return (
    <div className="flex min-h-[100dvh] w-full bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <DashboardSidebar
        activeRoute={activeRoute}
        userProfile={userProfile}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        websites={websites}
        highlightedWebsiteId={highlightedWebsiteId}
        onNavigateDashboard={handleNavigateDashboard}
        onNavigateExternalRoute={onNavigate}
        onShowPhaseNotice={(msg) => setPhaseNotice(msg)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopBar
          activeRoute={activeRoute}
          userProfile={userProfile}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigateDashboard={(route) => handleNavigateDashboard(route, null)}
          onNavigateExternalRoute={onNavigate}
          phaseNotice={phaseNotice}
          onDismissPhaseNotice={() => setPhaseNotice(null)}
        />

        <main
          className={
            activeRoute === '/dashboard/chat'
              ? 'flex h-[calc(100dvh-64px)] min-h-0 flex-col overflow-hidden'
              : 'flex flex-1 flex-col'
          }
        >
          {activeRoute === '/dashboard' && (
            <DashboardHomePage
              onOpenWorkspace={() => onNavigate('/projectworkspace')}
              onNavigateToTemplates={() =>
                handleNavigateDashboard('/dashboard/templates', null)
              }
              onSelectTemplate={(id) =>
                handleNavigateDashboard(
                  `/dashboard/templates/${id}` as DashboardRoute,
                  null
                )
              }
            />
          )}

          {activeRoute === '/dashboard/templates' && (
            <TemplatesGalleryPage
              onSelectTemplate={(id) =>
                handleNavigateDashboard(
                  `/dashboard/templates/${id}` as DashboardRoute,
                  null
                )
              }
            />
          )}

          {activeRoute === '/dashboard/websites' && (
            <DashboardWebsitesPage
              websites={websites}
              highlightedWebsiteId={highlightedWebsiteId}
              onClearHighlight={() => setHighlightedWebsiteId(null)}
              onRenameWebsite={handleRenameWebsite}
              onDuplicateWebsite={handleDuplicateWebsite}
              onArchiveWebsite={handleArchiveWebsite}
              onRestoreSamples={handleRestoreDemoWebsites}
              onNavigateHome={() => handleNavigateDashboard('/dashboard', null)}
              onOpenWebsite={() => onNavigate('/projectworkspace')}
            />
          )}

          {activeRoute === '/dashboard/chat' && <DashboardChatPage />}

          {activeRoute === '/dashboard/credits' && (
            <DashboardCreditsPage
              onExplorePlans={() =>
                handleNavigateDashboard('/dashboard/pricing', null)
              }
            />
          )}

          {activeRoute === '/dashboard/pricing' && (
            <DashboardPricingPage
              onNavigateToLogin={() => onNavigate('/login')}
            />
          )}

          {isSettingsRoute && (
            <SettingsLayout
              activeRoute={activeRoute as SettingsRoute}
              onNavigateSettings={(route) =>
                handleNavigateDashboard(route, null)
              }
            >
              {activeRoute === '/dashboard/settings/account' && (
                <SettingsAccountPage
                  profile={userProfile}
                  onUpdateProfile={handleUpdateProfile}
                />
              )}

              {activeRoute === '/dashboard/settings/domains' && (
                <SettingsDomainsPage />
              )}

              {activeRoute === '/dashboard/settings/billing' && (
                <SettingsBillingPage
                  onExplorePlans={() =>
                    handleNavigateDashboard('/dashboard/pricing', null)
                  }
                />
              )}

              {activeRoute === '/dashboard/settings/invoices' && (
                <SettingsInvoicesPage />
              )}
            </SettingsLayout>
          )}

          {activeRoute === '/dashboard/invite' && <DashboardInvitePage />}

          {activeRoute === '/dashboard/docs' && (
            <DashboardDocsPage
              onNavigateHome={() => handleNavigateDashboard('/dashboard', null)}
            />
          )}

          {activeRoute === '/dashboard/community' && <DashboardCommunityPage />}
        </main>
      </div>
    </div>
  );
};
