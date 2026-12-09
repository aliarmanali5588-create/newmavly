import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BookOpen,
  ChevronUp,
  CreditCard,
  Folder,
  Globe,
  House,
  Layers,
  LayoutTemplate,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Users,
  X,
} from 'lucide-react';
import mainLogoUrl from '../../../Mainlogo.png';
import {
  DEMO_CREDITS_SAMPLE,
  type AccountProfileState,
  type DashboardRoute,
  type DemoWebsiteProject,
} from './dashboardData';
import { ProfileDropdown } from './ProfileDropdown';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface DashboardSidebarProps {
  activeRoute: DashboardRoute;
  userProfile: AccountProfileState;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  websites: DemoWebsiteProject[];
  highlightedWebsiteId: string | null;
  onNavigateDashboard: (
    route: DashboardRoute,
    highlightId?: string | null
  ) => void;
  onNavigateExternalRoute: (path: string) => void;
  onShowPhaseNotice: (message: string) => void;
}

const PRIMARY_NAV = [
  { id: 'home', label: 'Home', icon: House, route: '/dashboard' as DashboardRoute },
  { id: 'templates', label: 'Templates', icon: LayoutTemplate, route: '/dashboard/templates' as DashboardRoute },
  {
    id: 'websites',
    label: 'All Websites',
    icon: Folder,
    route: '/dashboard/websites' as DashboardRoute,
  },
  {
    id: 'chat',
    label: 'Chat',
    icon: MessageSquare,
    route: '/dashboard/chat' as DashboardRoute,
  },
] as const;

const SECONDARY_NAV = [
  {
    id: 'pricing',
    label: 'Pricing',
    icon: CreditCard,
    route: '/dashboard/pricing' as DashboardRoute,
  },
  {
    id: 'docs',
    label: 'Documentation',
    icon: BookOpen,
    route: '/dashboard/docs' as DashboardRoute,
  },
  {
    id: 'community',
    label: 'Community',
    icon: Users,
    route: '/dashboard/community' as DashboardRoute,
  },
] as const;

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeRoute,
  userProfile,
  isCollapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  websites,
  highlightedWebsiteId,
  onNavigateDashboard,
  onNavigateExternalRoute,
  onShowPhaseNotice,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [profileOpen, setProfileOpen] = useState(false);
  const desktopProfileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileProfileTriggerRef = useRef<HTMLButtonElement>(null);

  const recentWebsites = websites.slice(0, 3);
  const creditsPercent = Math.round(
    (DEMO_CREDITS_SAMPLE.remaining / DEMO_CREDITS_SAMPLE.total) * 100
  );

  const renderSidebarContent = (
    collapsed: boolean,
    isMobileDrawer: boolean
  ) => (
    <div className="flex h-full w-full flex-col justify-between bg-[#FFFFFF]">
      {/* Top Section: Header + Primary Nav + Recent Websites */}
      <div className="flex min-h-0 flex-1 flex-col">
        {/* A. Sidebar Header */}
        <div
          className={`flex h-[64px] shrink-0 items-center border-b border-[rgba(24,28,25,0.08)] ${
            collapsed ? 'justify-center gap-1.5 px-2' : 'justify-between px-4'
          }`}
        >
          {collapsed ? (
            <div className="flex items-center gap-1">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateExternalRoute('/');
                }}
                aria-label="Mavly homepage"
                className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 hover:bg-[#DEE5DD]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <img
                  src="/dark.ico"
                  alt="Mavly"
                  className="h-5 w-5 object-contain"
                />
              </a>
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Expand sidebar"
                title="Expand sidebar"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
          ) : (
            <>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  if (isMobileDrawer) onCloseMobile();
                  onNavigateExternalRoute('/');
                }}
                aria-label="Mavly homepage"
                className="inline-flex items-center rounded-md py-1 transition-opacity duration-150 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <img
                  src={mainLogoUrl}
                  alt="Mavly"
                  className="mavly-logo-img h-[26px] w-auto"
                  decoding="async"
                />
              </a>

              {isMobileDrawer ? (
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation menu"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  aria-label="Collapse sidebar"
                  title="Collapse sidebar"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                >
                  <PanelLeftClose className="h-4 w-4" strokeWidth={1.8} />
                </button>
              )}
            </>
          )}
        </div>

        {/* Scrollable Nav Body */}
        <div
          className={`flex-1 py-4 ${
            collapsed
              ? 'overflow-visible px-2.5'
              : 'overflow-y-auto overscroll-y-contain px-3'
          }`}
        >
          {/* B. Primary Navigation */}
          <nav aria-label="Dashboard primary navigation" className="space-y-1">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeRoute === item.route ||
                (item.route === '/dashboard/templates' &&
                  activeRoute.startsWith('/dashboard/templates/'));

              return (
                <div key={item.id} className="group/nav relative">
                  <button
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      onNavigateDashboard(item.route, null);
                      if (isMobileDrawer) onCloseMobile();
                    }}
                    className={`relative flex w-full cursor-pointer items-center rounded-lg text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                      collapsed
                        ? 'h-10 justify-center px-0'
                        : 'h-10 gap-3 px-3'
                    } ${
                      isActive
                        ? 'bg-[#DEE5DD]/75 text-[#181C19]'
                        : 'text-[#778078] hover:bg-[#DEE5DD]/35 hover:text-[#181C19]'
                    }`}
                  >
                    {isActive && !collapsed && (
                      <motion.span
                        layoutId={
                          isMobileDrawer
                            ? 'dashboard-mobile-nav-indicator'
                            : 'dashboard-desktop-nav-indicator'
                        }
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.22, ease: easeMinimal }
                        }
                        aria-hidden="true"
                        className="absolute left-0 top-1/2 h-4 w-[2.5px] -translate-y-1/2 rounded-full bg-[#576A5A]"
                      />
                    )}

                    <Icon
                      className={`h-[17px] w-[17px] shrink-0 transition-colors duration-150 ${
                        isActive
                          ? 'text-[#576A5A]'
                          : 'text-[#778078] group-hover/nav:text-[#424A43]'
                      }`}
                      strokeWidth={1.85}
                    />

                    {!collapsed && (
                      <motion.span
                        initial={false}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.16, ease: easeMinimal }}
                        className="truncate whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </button>

                  {collapsed && (
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute left-full top-1/2 z-50 ml-2.5 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#181C19] px-2.5 py-1 text-[11.5px] font-medium text-[#FAFAF8] opacity-0 transition-opacity duration-150 group-hover/nav:opacity-100 group-focus-within/nav:opacity-100"
                    >
                      {item.label}
                    </span>
                  )}
                </div>
              );
            })}
          </nav>

          {/* C. Recent Websites */}
          {!collapsed ? (
            <div className="mt-6 border-t border-[rgba(24,28,25,0.08)] pt-4">
              <div className="mb-2 flex items-center justify-between px-2">
                <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#778078]">
                  Recent Websites
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateDashboard('/dashboard');
                    if (isMobileDrawer) onCloseMobile();
                  }}
                  aria-label="Start new website prompt"
                  title="Start new website"
                  className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>

              {recentWebsites.length === 0 ? (
                <p className="px-2 py-2 text-[12px] text-[#778078]">
                  No websites yet.
                </p>
              ) : (
                <div className="space-y-1">
                  {recentWebsites.map((project) => {
                    const isHighlighted =
                      activeRoute === '/dashboard/websites' &&
                      highlightedWebsiteId === project.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onNavigateDashboard('/dashboard/websites', project.id);
                          if (isMobileDrawer) onCloseMobile();
                        }}
                        className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                          isHighlighted
                            ? 'bg-[#DEE5DD]/65 font-medium text-[#181C19]'
                            : 'text-[#424A43] hover:bg-[#DEE5DD]/35 hover:text-[#181C19]'
                        }`}
                      >
                        <Globe
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isHighlighted ? 'text-[#576A5A]' : 'text-[#778078]'
                          }`}
                          strokeWidth={1.8}
                        />
                        <span className="truncate">{project.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="my-4 border-t border-[rgba(24,28,25,0.08)]" />
          )}
        </div>
      </div>

      {/* Bottom Section: Credits Widget + Secondary Nav + Profile Row */}
      <div className="shrink-0">
        {/* D. Credits Widget */}
        <div className={collapsed ? 'px-2.5 pb-2' : 'px-3 pb-3'}>
          {collapsed ? (
            <div className="group/credits relative flex justify-center">
              <button
                type="button"
                aria-current={activeRoute === '/dashboard/credits' ? 'page' : undefined}
                onClick={() => onNavigateDashboard('/dashboard/credits')}
                aria-label={`Credits: ${DEMO_CREDITS_SAMPLE.remaining} of ${DEMO_CREDITS_SAMPLE.total} sample balance`}
                className={`flex h-11 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                  activeRoute === '/dashboard/credits'
                    ? 'border-[#576A5A] bg-[#DEE5DD]/65 text-[#181C19]'
                    : 'border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] text-[#424A43] hover:border-[#576A5A]/45 hover:text-[#181C19]'
                }`}
              >
                <Layers className="h-3.5 w-3.5 text-[#576A5A]" strokeWidth={1.8} />
                <span className="text-[10px] font-semibold leading-none tabular-nums">
                  {DEMO_CREDITS_SAMPLE.remaining}
                </span>
              </button>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-full top-1/2 z-50 ml-2.5 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#181C19] px-2.5 py-1 text-[11.5px] font-medium text-[#FAFAF8] opacity-0 transition-opacity duration-150 group-hover/credits:opacity-100 group-focus-within/credits:opacity-100"
              >
                Credits: {DEMO_CREDITS_SAMPLE.remaining}/{DEMO_CREDITS_SAMPLE.total} (Sample)
              </span>
            </div>
          ) : (
            <div
              className={`rounded-xl border p-3 transition-colors duration-150 ${
                activeRoute === '/dashboard/credits'
                  ? 'border-[#576A5A] bg-[#DEE5DD]/35'
                  : 'border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] hover:border-[#576A5A]/45'
              }`}
            >
              <button
                type="button"
                aria-current={activeRoute === '/dashboard/credits' ? 'page' : undefined}
                onClick={() => {
                  onNavigateDashboard('/dashboard/credits');
                  if (isMobileDrawer) onCloseMobile();
                }}
                className="block w-full cursor-pointer rounded-md text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-[#181C19]">Credits</span>
                  <span className="text-[11px] font-medium text-[#778078]">
                    Sample
                  </span>
                </div>

                <div className="mt-1.5 flex items-baseline justify-between gap-2 tabular-nums">
                  <span className="text-[15px] font-semibold text-[#181C19]">
                    {DEMO_CREDITS_SAMPLE.remaining}{' '}
                    <span className="text-[12px] font-normal text-[#778078]">
                      / {DEMO_CREDITS_SAMPLE.total}
                    </span>
                  </span>
                  <span className="text-[11px] text-[#778078]">
                    {DEMO_CREDITS_SAMPLE.note}
                  </span>
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#DEE5DD]">
                  <div
                    className="h-full rounded-full bg-[#576A5A]"
                    style={{ width: `${creditsPercent}%` }}
                  />
                </div>
              </button>

              <div className="mt-2.5 flex items-center justify-between gap-2 pt-0.5">
                <span className="truncate text-[11.5px] text-[#424A43]">
                  {DEMO_CREDITS_SAMPLE.planName}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateDashboard('/dashboard/pricing');
                    if (isMobileDrawer) onCloseMobile();
                  }}
                  className="cursor-pointer rounded-md border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] px-2.5 py-1 text-[11.5px] font-medium text-[#181C19] transition-colors duration-150 hover:border-[#576A5A] hover:text-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 whitespace-nowrap shrink-0"
                >
                  Upgrade
                </button>
              </div>
            </div>
          )}
        </div>

        {/* E. Secondary Navigation */}
        <nav
          aria-label="Dashboard resources navigation"
          className={`space-y-0.5 border-t border-[rgba(24,28,25,0.08)] py-2.5 ${
            collapsed ? 'px-2.5' : 'px-3'
          }`}
        >
          {SECONDARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.route;

            return (
              <div key={item.id} className="group/sec relative">
                <button
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    onNavigateDashboard(item.route);
                    if (isMobileDrawer) onCloseMobile();
                  }}
                  className={`relative flex w-full cursor-pointer items-center rounded-lg text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                    collapsed ? 'h-9 justify-center px-0' : 'h-9 gap-3 px-3'
                  } ${
                    isActive
                      ? 'bg-[#DEE5DD]/75 text-[#181C19]'
                      : 'text-[#778078] hover:bg-[#DEE5DD]/35 hover:text-[#181C19]'
                  }`}
                >
                  {isActive && !collapsed && (
                    <motion.span
                      layoutId={
                        isMobileDrawer
                          ? 'dashboard-mobile-nav-indicator'
                          : 'dashboard-desktop-nav-indicator'
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.22, ease: easeMinimal }
                      }
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-4 w-[2.5px] -translate-y-1/2 rounded-full bg-[#576A5A]"
                    />
                  )}
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#576A5A]' : 'text-[#778078]'
                    }`}
                    strokeWidth={1.8}
                  />
                  {!collapsed && (
                    <span className="truncate whitespace-nowrap">
                      {item.label}
                    </span>
                  )}
                </button>

                {collapsed && (
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute left-full top-1/2 z-50 ml-2.5 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#181C19] px-2.5 py-1 text-[11.5px] font-medium text-[#FAFAF8] opacity-0 transition-opacity duration-150 group-hover/sec:opacity-100 group-focus-within/sec:opacity-100"
                  >
                    {item.label}
                  </span>
                )}
              </div>
            );
          })}
        </nav>

        {/* F. Bottom Profile Area */}
        <div className="relative border-t border-[rgba(24,28,25,0.08)] p-2.5">
          <ProfileDropdown
            isOpen={profileOpen}
            onClose={() => setProfileOpen(false)}
            activeRoute={activeRoute}
            userProfile={userProfile}
            onNavigateDashboard={(route) => {
              onNavigateDashboard(route);
              if (isMobileDrawer) onCloseMobile();
            }}
            onNavigateExternalRoute={(path) => {
              if (isMobileDrawer) onCloseMobile();
              onNavigateExternalRoute(path);
            }}
            onShowPhaseNotice={onShowPhaseNotice}
            triggerRef={
              isMobileDrawer ? mobileProfileTriggerRef : desktopProfileTriggerRef
            }
          />

          <button
            ref={
              isMobileDrawer ? mobileProfileTriggerRef : desktopProfileTriggerRef
            }
            type="button"
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            onClick={() => setProfileOpen((prev) => !prev)}
            className={`flex w-full cursor-pointer items-center rounded-lg transition-colors duration-150 hover:bg-[#DEE5DD]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
              collapsed ? 'justify-center p-1.5' : 'justify-between gap-2.5 p-2'
            } ${
              profileOpen ||
              activeRoute.startsWith('/dashboard/settings/') ||
              activeRoute === '/dashboard/invite'
                ? 'bg-[#DEE5DD]/55'
                : ''
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {userProfile.avatarDataUrl ? (
                <img
                  src={userProfile.avatarDataUrl}
                  alt={userProfile.name}
                  className="h-8 w-8 shrink-0 rounded-full border border-[rgba(24,28,25,0.10)] object-cover"
                />
              ) : (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DEE5DD] text-[12px] font-semibold text-[#181C19]">
                  {userProfile.initials}
                </span>
              )}

              {!collapsed && (
                <div className="min-w-0 text-left">
                  <p className="truncate text-[13px] font-medium text-[#181C19]">
                    {userProfile.name}
                  </p>
                  <p className="truncate text-[11px] text-[#778078]">
                    {userProfile.roleLabel}
                  </p>
                </div>
              )}
            </div>

            {!collapsed && (
              <ChevronUp
                className={`h-4 w-4 shrink-0 text-[#778078] transition-transform duration-150 ${
                  profileOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.8}
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Collapsible Sidebar */}
      <motion.aside
        aria-label="Dashboard sidebar"
        initial={false}
        animate={{ width: isCollapsed ? 76 : 248 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.24, ease: easeMinimal }
        }
        className="relative z-30 hidden h-screen shrink-0 border-r border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] md:sticky md:top-0 md:flex"
      >
        {renderSidebarContent(isCollapsed, false)}
      </motion.aside>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: easeMinimal }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-[#181C19]/25"
            />

            <motion.aside
              aria-label="Mobile dashboard navigation"
              initial={shouldReduceMotion ? false : { x: -264 }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: -264 }}
              transition={{ duration: 0.24, ease: easeMinimal }}
              className="relative z-10 flex h-full w-[264px] max-w-[82vw] flex-col border-r border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]"
            >
              {renderSidebarContent(false, true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
