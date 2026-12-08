import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BarChart3, Globe, Settings } from 'lucide-react';
import { WorkspaceAnalyticsView } from './WorkspaceAnalyticsView';
import { WorkspaceDomainsView } from './WorkspaceDomainsView';
import { WorkspaceSiteSettingsView } from './WorkspaceSiteSettingsView';
import type {
  WorkspaceDashboardTab,
  WorkspaceDomainDraft,
  WorkspaceSiteSettings,
} from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface WorkspaceDashboardPaneProps {
  activeTab: WorkspaceDashboardTab;
  onSelectTab: (tab: WorkspaceDashboardTab) => void;
  domains: WorkspaceDomainDraft[];
  onAddDomainDraft: (domain: string, target: 'project' | 'account') => void;
  onRemoveDomainDraft: (id: string) => void;
  siteSettings: WorkspaceSiteSettings;
  onSaveSettings: (next: WorkspaceSiteSettings) => void;
}

const DASHBOARD_NAV_ITEMS: readonly {
  id: WorkspaceDashboardTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'domains', label: 'Domains', icon: Globe },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Site Settings', icon: Settings },
];

export const WorkspaceDashboardPane: React.FC<WorkspaceDashboardPaneProps> = ({
  activeTab,
  onSelectTab,
  domains,
  onAddDomainDraft,
  onRemoveDomainDraft,
  siteSettings,
  onSaveSettings,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#FAFAF8] md:flex-row">
      {/* Separate Internal Navigation Column — Exact 3 items */}
      <aside
        aria-label="Project dashboard sections"
        className="shrink-0 border-b border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-3 md:w-[228px] md:border-b-0 md:border-r md:p-4"
      >
        <p className="hidden px-2.5 pb-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078] md:block">
          Project Dashboard
        </p>

        <nav className="flex gap-1.5 overflow-x-auto md:flex-col md:overflow-visible">
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                  isActive
                    ? 'text-[#181C19]'
                    : 'text-[#778078] hover:text-[#181C19]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="workspace-dash-nav-indicator"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.2, ease: easeMinimal }
                    }
                    aria-hidden="true"
                    className="absolute inset-0 z-0 rounded-xl border border-[#576A5A]/25 bg-[#DEE5DD]/55"
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 ${
                    isActive ? 'text-[#576A5A]' : 'text-[#778078]'
                  }`}
                  strokeWidth={1.85}
                />
                <span className="relative z-10 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Scrollable Dashboard Content Area */}
      <div className="flex-1 overflow-y-auto overscroll-y-contain p-5 sm:p-8">
        <motion.div
          key={activeTab}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: easeMinimal }}
        >
          {activeTab === 'domains' && (
            <WorkspaceDomainsView
              domains={domains}
              onAddDomainDraft={onAddDomainDraft}
              onRemoveDomainDraft={onRemoveDomainDraft}
            />
          )}
          {activeTab === 'analytics' && (
            <WorkspaceAnalyticsView
              onManageDomains={() => onSelectTab('domains')}
            />
          )}
          {activeTab === 'settings' && (
            <WorkspaceSiteSettingsView
              siteSettings={siteSettings}
              onSaveSettings={onSaveSettings}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
};
