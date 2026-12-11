import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ChartNoAxesColumn,
  Code2,
  Database,
  Globe,
  Plug,
  Settings,
} from 'lucide-react';
import { AnalyticsPanel } from './panels/AnalyticsPanel';
import { CodePanel } from './panels/CodePanel';
import { ConnectorsPanel } from './panels/ConnectorsPanel';
import { DatabasePanel } from './panels/DatabasePanel';
import { DomainsPanel } from './panels/DomainsPanel';
import { SiteSettingsPanel } from './panels/SiteSettingsPanel';
import type { TotalumProjectSummary } from '../../services/totalumApi';
import type { WorkspaceDashboardTab } from './workspaceData';

const easeSlide = [0.4, 0, 0.2, 1] as const;

interface WorkspaceDashboardPaneProps {
  activeTab: WorkspaceDashboardTab;
  onSelectTab: (tab: WorkspaceDashboardTab) => void;
  accessToken: string | null;
  projectId: string | null;
  project: TotalumProjectSummary | null;
  productionUrl: string | null;
  onRefreshProject: () => void;
  codeRefreshSignal: number;
  agentRunning: boolean;
}

const DASHBOARD_NAV_ITEMS: readonly {
  id: WorkspaceDashboardTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'database', label: 'Database', icon: Database },
  { id: 'domains', label: 'Domains', icon: Globe },
  { id: 'analytics', label: 'Analytics', icon: ChartNoAxesColumn },
  { id: 'code', label: 'Code', icon: Code2 },
  { id: 'connectors', label: 'Connectors', icon: Plug },
  { id: 'settings', label: 'Site Settings', icon: Settings },
];

export const WorkspaceDashboardPane: React.FC<WorkspaceDashboardPaneProps> = ({
  activeTab,
  onSelectTab,
  accessToken,
  projectId,
  project,
  productionUrl,
  onRefreshProject,
  codeRefreshSignal,
  agentRunning,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[var(--color-background)] md:flex-row">
      {/* Project Dashboard Internal Navigation Column — Exact 6 items */}
      <aside
        aria-label="Project dashboard sections"
        className="shrink-0 border-b border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 sm:p-3 md:w-[228px] md:border-b-0 md:border-r md:p-4"
      >
        <p className="hidden px-2.5 pb-2.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-text-muted)] md:block">
          Project Dashboard
        </p>

        <div className="hidden border-t border-[var(--color-divider)] md:mb-2.5 md:block" />

        <nav className="flex gap-1.5 overflow-x-auto overscroll-x-contain pb-0.5 md:flex-col md:overflow-visible md:pb-0">
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className={`relative flex h-9 shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3 text-left text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                  isActive
                    ? 'text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="workspace-dash-nav-indicator"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.24, ease: easeSlide }
                    }
                    aria-hidden="true"
                    className="absolute inset-0 z-0 rounded-xl border border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)]"
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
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
      <div className="min-w-0 flex-1 overflow-y-auto overscroll-y-contain p-4 sm:p-8">
        <motion.div
          key={activeTab}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: easeSlide }}
        >
          {activeTab === 'database' && (
            <DatabasePanel accessToken={accessToken} projectId={projectId} />
          )}
          {activeTab === 'domains' && (
            <DomainsPanel
              accessToken={accessToken}
              projectId={projectId}
              productionUrl={productionUrl}
              onRefreshProject={onRefreshProject}
            />
          )}
          {activeTab === 'analytics' && (
            <AnalyticsPanel
              accessToken={accessToken}
              projectId={projectId}
              onManageDomains={() => onSelectTab('domains')}
            />
          )}
          {activeTab === 'code' && (
            <CodePanel
              accessToken={accessToken}
              projectId={projectId}
              refreshSignal={codeRefreshSignal}
              agentRunning={agentRunning}
            />
          )}
          {activeTab === 'connectors' && (
            <ConnectorsPanel projectId={projectId} />
          )}
          {activeTab === 'settings' && (
            <SiteSettingsPanel
              accessToken={accessToken}
              projectId={projectId}
              project={project}
              onRefreshProject={onRefreshProject}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
};
