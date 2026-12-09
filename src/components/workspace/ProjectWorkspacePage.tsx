import React, { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Eye, MessageSquare } from 'lucide-react';
import { WorkspaceComposer } from './WorkspaceComposer';
import { WorkspaceConversation } from './WorkspaceConversation';
import { WorkspaceDashboardPane } from './WorkspaceDashboardPane';
import { WorkspaceHeader } from './WorkspaceHeader';
import { WorkspacePreviewPane } from './WorkspacePreviewPane';
import { WorkspaceStylePanel } from './WorkspaceStylePanel';
import {
  COLOR_PALETTE_PRESETS,
  FONT_PRESETS,
  INITIAL_SITE_SETTINGS,
  INITIAL_WORKSPACE_MESSAGES,
  PROJECT_WORKSPACE_PREVIEW_ROUTE,
  THEME_PRESETS,
  WORKSPACE_PREVIEW_STORAGE_KEY,
  type ColorPalettePreset,
  type FontPreset,
  type LeftPanelView,
  type PreviewDevice,
  type PreviewPageId,
  type StyleSubScreen,
  type ThemePreset,
  type WorkspaceDashboardTab,
  type WorkspaceDomainDraft,
  type WorkspaceMessage,
  type WorkspaceMode,
  type WorkspaceSiteSettings,
} from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;
const easeCrossfade = [0.4, 0, 0.2, 1] as const;

interface ProjectWorkspacePageProps {
  onNavigate: (path: string) => void;
}

export const ProjectWorkspacePage: React.FC<ProjectWorkspacePageProps> = ({
  onNavigate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktopLg, setIsDesktopLg] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktopLg(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const [mode, setMode] = useState<WorkspaceMode>('preview');
  const [dashboardTab, setDashboardTab] =
    useState<WorkspaceDashboardTab>('database');
  const [leftView, setLeftView] = useState<LeftPanelView>('conversation');
  const [styleSubScreen, setStyleSubScreen] =
    useState<StyleSubScreen>('overview');
  const [isLeftCollapsed, setIsLeftCollapsed] = useState(false);
  const [mobilePane, setMobilePane] = useState<'assistant' | 'workspace'>(
    'workspace'
  );

  const [messages, setMessages] = useState<WorkspaceMessage[]>(
    INITIAL_WORKSPACE_MESSAGES
  );
  const [selectedTheme, setSelectedTheme] = useState<ThemePreset>(
    THEME_PRESETS[0]
  );
  const [selectedPalette, setSelectedPalette] = useState<ColorPalettePreset>(
    COLOR_PALETTE_PRESETS[0]
  );
  const [selectedFont, setSelectedFont] = useState<FontPreset>(FONT_PRESETS[0]);
  const [activePreviewPage, setActivePreviewPage] =
    useState<PreviewPageId>('home');
  const [previewDevice, setPreviewDevice] = useState<PreviewDevice>('desktop');
  const [refreshCount, setRefreshCount] = useState(0);
  const [domainDrafts, setDomainDrafts] = useState<WorkspaceDomainDraft[]>([]);
  const [siteSettings, setSiteSettings] = useState<WorkspaceSiteSettings>(
    INITIAL_SITE_SETTINGS
  );

  const persistPreviewSnapshot = useCallback(() => {
    try {
      const payload = {
        themeId: selectedTheme.id,
        paletteId: selectedPalette.id,
        fontId: selectedFont.id,
        siteSettings,
      };
      window.localStorage.setItem(
        WORKSPACE_PREVIEW_STORAGE_KEY,
        JSON.stringify(payload)
      );
    } catch {
      try {
        const compactPayload = {
          themeId: selectedTheme.id,
          paletteId: selectedPalette.id,
          fontId: selectedFont.id,
          siteSettings: {
            ...siteSettings,
            faviconDataUrl: '',
            socialImageDataUrl: '',
          },
        };
        window.localStorage.setItem(
          WORKSPACE_PREVIEW_STORAGE_KEY,
          JSON.stringify(compactPayload)
        );
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  }, [selectedTheme.id, selectedPalette.id, selectedFont.id, siteSettings]);

  useEffect(() => {
    persistPreviewSnapshot();
  }, [persistPreviewSnapshot]);

  const standalonePreviewHref = `${PROJECT_WORKSPACE_PREVIEW_ROUTE}?page=${encodeURIComponent(
    activePreviewPage
  )}`;

  const handleToggleStylePanel = () => {
    if (leftView === 'style') {
      setLeftView('conversation');
      setStyleSubScreen('overview');
    } else {
      setLeftView('style');
      setStyleSubScreen('overview');
      setIsLeftCollapsed(false);
      setMobilePane('assistant');
    }
  };

  const handleCloseStylePanel = () => {
    setLeftView('conversation');
    setStyleSubScreen('overview');
  };

  const handleSendMessage = (content: string, attachmentName?: string) => {
    const userMsg: WorkspaceMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      attachmentName,
      timestamp: 'Just now',
    };

    const assistantMsg: WorkspaceMessage = {
      id: `assistant-${Date.now() + 1}`,
      role: 'assistant',
      content: `Noted "${content}". You can refine colors, typography, and theme framing in the Style panel while inspecting changes in the illustrative preview.`,
      timestamp: 'Preview note',
      isDemoResponse: true,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setLeftView('conversation');
  };

  const handleResetWorkspace = () => {
    setMode('preview');
    setDashboardTab('database');
    setLeftView('conversation');
    setStyleSubScreen('overview');
    setIsLeftCollapsed(false);
    setMessages(INITIAL_WORKSPACE_MESSAGES);
    setSelectedTheme(THEME_PRESETS[0]);
    setSelectedPalette(COLOR_PALETTE_PRESETS[0]);
    setSelectedFont(FONT_PRESETS[0]);
    setActivePreviewPage('home');
    setPreviewDevice('desktop');
    setRefreshCount((prev) => prev + 1);
    setDomainDrafts([]);
    setSiteSettings(INITIAL_SITE_SETTINGS);
  };

  const handleAddDomainDraft = (
    domain: string,
    target: 'project' | 'account'
  ) => {
    setDomainDrafts((prev) => [
      ...prev,
      {
        id: `dom-${Date.now()}`,
        domain,
        target,
        statusLabel: 'Preview only · Requires future hosting integration',
      },
    ]);
  };

  const handleRemoveDomainDraft = (id: string) => {
    setDomainDrafts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSelectPreviewPageFromConversation = (page: PreviewPageId) => {
    setActivePreviewPage(page);
    setMode('preview');
    setMobilePane('workspace');
  };

  const isLeftPanelVisible =
    mode === 'preview' ? leftView === 'style' : !isLeftCollapsed;

  const isStyleOpen =
    leftView === 'style' && (mode === 'preview' || !isLeftCollapsed);

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FAFAF8] text-[#181C19]">
      {/* Global Workspace Header with Unified Preview Controls */}
      <WorkspaceHeader
        mode={mode}
        onChangeMode={(nextMode) => {
          setMode(nextMode);
          setMobilePane('workspace');
        }}
        onOpenDomains={() => {
          setDashboardTab('domains');
          setMode('dashboard');
          setMobilePane('workspace');
        }}
        isLeftCollapsed={isLeftCollapsed}
        onToggleLeftPanel={() => setIsLeftCollapsed((prev) => !prev)}
        projectTitle={siteSettings.siteTitle}
        onNavigateExternal={onNavigate}
        onResetWorkspace={handleResetWorkspace}
        onOpenStylePanel={handleToggleStylePanel}
        isStyleOpen={isStyleOpen}
        onRefreshPreview={() => setRefreshCount((prev) => prev + 1)}
        refreshCount={refreshCount}
        activePage={activePreviewPage}
        onSelectPage={setActivePreviewPage}
        standalonePreviewHref={standalonePreviewHref}
        onPersistSnapshot={persistPreviewSnapshot}
        device={previewDevice}
        onSelectDevice={setPreviewDevice}
      />

      {/* Responsive Mobile Pane Switcher (< lg) */}
      <div className="flex shrink-0 items-center border-b border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-3 py-2 lg:hidden">
        <div
          role="tablist"
          aria-label="Mobile workspace view"
          className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'assistant'}
            onClick={() => setMobilePane('assistant')}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12.5px] font-medium transition-colors ${
              mobilePane === 'assistant'
                ? 'border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] text-[#181C19]'
                : 'text-[#778078]'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#576A5A]" />
            <span>{leftView === 'style' ? 'Style' : 'Assistant'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'workspace'}
            onClick={() => setMobilePane('workspace')}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12.5px] font-medium transition-colors ${
              mobilePane === 'workspace'
                ? 'border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] text-[#181C19]'
                : 'text-[#778078]'
            }`}
          >
            <Eye className="h-3.5 w-3.5 text-[#576A5A]" />
            <span>{mode === 'preview' ? 'Preview' : 'Dashboard'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left AI Conversation / Style Panel: Collapses in full-screen Preview mode, restores in Dashboard */}
        <motion.aside
          aria-label="Mavly AI assistant and style controls"
          initial={false}
          animate={
            isDesktopLg
              ? isLeftPanelVisible
                ? { width: 428, opacity: 1 }
                : { width: 0, opacity: 0 }
              : { width: '100%', opacity: 1 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.24, ease: easeMinimal }
          }
          className={`${
            mobilePane === 'assistant' ? 'flex w-full' : 'hidden'
          } min-h-0 shrink-0 flex-col overflow-hidden bg-[#FFFFFF] lg:flex ${
            !isLeftPanelVisible
              ? 'lg:pointer-events-none lg:border-r-0'
              : 'lg:border-r lg:border-[rgba(24,28,25,0.10)]'
          }`}
        >
          <div className="flex min-h-0 w-full flex-1 flex-col lg:w-[428px]">
            {leftView === 'conversation' ? (
              <WorkspaceConversation
                messages={messages}
                selectedPalette={selectedPalette}
                onSelectPalette={setSelectedPalette}
                activePreviewPage={activePreviewPage}
                onSelectPreviewPage={handleSelectPreviewPageFromConversation}
              />
            ) : (
              <WorkspaceStylePanel
                subScreen={styleSubScreen}
                onChangeSubScreen={setStyleSubScreen}
                onCloseStylePanel={handleCloseStylePanel}
                selectedTheme={selectedTheme}
                onSelectTheme={setSelectedTheme}
                selectedPalette={selectedPalette}
                onSelectPalette={setSelectedPalette}
                selectedFont={selectedFont}
                onSelectFont={setSelectedFont}
              />
            )}

            {/* Persistent Bottom AI Composer */}
            <WorkspaceComposer onSendMessage={handleSendMessage} />
          </div>
        </motion.aside>

        {/* Right Workspace: Preview Mode (Full-screen) <-> Dashboard Mode with preserved UI state and opacity crossfade */}
        <main
          className={`${
            mobilePane === 'workspace' ? 'flex' : 'hidden'
          } relative min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#FAFAF8] lg:flex`}
        >
          <motion.div
            initial={false}
            animate={{
              opacity: mode === 'preview' ? 1 : 0,
              visibility: mode === 'preview' ? 'visible' : 'hidden',
            }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.24, ease: easeCrossfade }
            }
            aria-hidden={mode !== 'preview'}
            className={`${
              mode === 'preview'
                ? 'relative z-10'
                : 'pointer-events-none absolute inset-0 z-0'
            } flex min-h-0 flex-1 flex-col`}
          >
            <WorkspacePreviewPane
              activePage={activePreviewPage}
              onSelectPage={setActivePreviewPage}
              device={previewDevice}
              theme={selectedTheme}
              palette={selectedPalette}
              font={selectedFont}
              siteSettings={siteSettings}
              refreshCount={refreshCount}
            />
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              opacity: mode === 'dashboard' ? 1 : 0,
              visibility: mode === 'dashboard' ? 'visible' : 'hidden',
            }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.24, ease: easeCrossfade }
            }
            aria-hidden={mode !== 'dashboard'}
            className={`${
              mode === 'dashboard'
                ? 'relative z-10'
                : 'pointer-events-none absolute inset-0 z-0'
            } flex min-h-0 flex-1 flex-col`}
          >
            <WorkspaceDashboardPane
              activeTab={dashboardTab}
              onSelectTab={setDashboardTab}
              domains={domainDrafts}
              onAddDomainDraft={handleAddDomainDraft}
              onRemoveDomainDraft={handleRemoveDomainDraft}
              siteSettings={siteSettings}
              onSaveSettings={setSiteSettings}
            />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
