import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Eye,
  Folder,
  Globe,
  LayoutGrid,
  Menu,
  Monitor,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  RotateCw,
  Share2,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from 'lucide-react';
import mainLogoUrl from '../../../Mainlogo.png';
import { MavlyButton } from '../MavlyButton';
import {
  ILLUSTRATIVE_PREVIEW_URL,
  PREVIEW_PAGES,
  type PreviewDevice,
  type PreviewPageId,
  type WorkspaceMode,
} from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;
const easeSegmented = [0.4, 0, 0.2, 1] as const;

export interface WorkspaceHeaderProps {
  mode: WorkspaceMode;
  onChangeMode: (next: WorkspaceMode) => void;
  onOpenDomains?: () => void;
  isLeftCollapsed: boolean;
  onToggleLeftPanel: () => void;
  projectTitle: string;
  onNavigateExternal: (path: string) => void;
  onResetWorkspace: () => void;

  // Unified Preview Controls
  onOpenStylePanel: () => void;
  isStyleOpen: boolean;
  onRefreshPreview: () => void;
  refreshCount: number;
  activePage: PreviewPageId;
  onSelectPage: (page: PreviewPageId) => void;
  standalonePreviewHref: string;
  onPersistSnapshot?: () => void;
  device: PreviewDevice;
  onSelectDevice: (device: PreviewDevice) => void;
}

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({
  mode,
  onChangeMode,
  onOpenDomains,
  isLeftCollapsed,
  onToggleLeftPanel,
  projectTitle,
  onNavigateExternal,
  onResetWorkspace,
  onOpenStylePanel,
  isStyleOpen,
  onRefreshPreview,
  activePage,
  onSelectPage,
  standalonePreviewHref,
  onPersistSnapshot,
  device,
  onSelectDevice,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);
  const [pageDropdownOpen, setPageDropdownOpen] = useState(false);
  const [isReloading, setIsReloading] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const shareRef = useRef<HTMLDivElement>(null);
  const publishRef = useRef<HTMLDivElement>(null);
  const pageDropdownRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const reloadTimerRef = useRef<number | null>(null);

  const activePageLabel =
    PREVIEW_PAGES.find((p) => p.id === activePage)?.label ?? 'Home';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setShareOpen(false);
        setPublishOpen(false);
        setPageDropdownOpen(false);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setMenuOpen(false);
      }
      if (shareRef.current && !shareRef.current.contains(target)) {
        setShareOpen(false);
      }
      if (publishRef.current && !publishRef.current.contains(target)) {
        setPublishOpen(false);
      }
      if (pageDropdownRef.current && !pageDropdownRef.current.contains(target)) {
        setPageDropdownOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (reloadTimerRef.current !== null) {
        window.clearTimeout(reloadTimerRef.current);
      }
    };
  }, []);

  const handleCopyPreviewLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(ILLUSTRATIVE_PREVIEW_URL);
      }
    } catch {
      // Clipboard fallback
    }
    setCopiedShareUrl(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedShareUrl(false);
      copyTimerRef.current = null;
    }, 2200);
  };

  const handleReloadClick = () => {
    if (isReloading) return;
    setIsReloading(true);
    onRefreshPreview();
    if (reloadTimerRef.current !== null) {
      window.clearTimeout(reloadTimerRef.current);
    }
    reloadTimerRef.current = window.setTimeout(() => {
      setIsReloading(false);
      reloadTimerRef.current = null;
    }, 450);
  };

  const handleCycleDevice = () => {
    if (device === 'desktop') {
      onSelectDevice('tablet');
    } else if (device === 'tablet') {
      onSelectDevice('mobile');
    } else {
      onSelectDevice('desktop');
    }
  };

  const getDeviceTooltip = (current: PreviewDevice): string => {
    if (current === 'desktop') return 'Switch to Tablet';
    if (current === 'tablet') return 'Switch to Mobile';
    return 'Switch to Desktop';
  };

  const handlePageDropdownKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!pageDropdownOpen) return;
    const currentIdx = PREVIEW_PAGES.findIndex((p) => p.id === activePage);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = PREVIEW_PAGES[(currentIdx + 1) % PREVIEW_PAGES.length];
      onSelectPage(next.id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev =
        PREVIEW_PAGES[
          (currentIdx - 1 + PREVIEW_PAGES.length) % PREVIEW_PAGES.length
        ];
      onSelectPage(prev.id);
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSelectPage(PREVIEW_PAGES[0].id);
    } else if (e.key === 'End') {
      e.preventDefault();
      onSelectPage(PREVIEW_PAGES[PREVIEW_PAGES.length - 1].id);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setPageDropdownOpen(false);
    }
  };

  return (
    <header className="relative z-30 flex h-[60px] w-full shrink-0 items-center justify-between gap-2 border-b border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-3 sm:px-5">
      {/* LEFT AREA: Workspace Menu + Mavly Wordmark + Project Title */}
      <div className="flex min-w-0 items-center gap-2 shrink-0 sm:gap-2.5">
        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label="Open workspace menu"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setShareOpen(false);
              setPublishOpen(false);
              setPageDropdownOpen(false);
            }}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#181C19] transition-colors duration-150 hover:border-[#576A5A]/50 hover:bg-[#FAFAF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
          >
            <Menu className="h-4 w-4" strokeWidth={1.85} />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                role="menu"
                aria-label="Workspace menu"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16, ease: easeMinimal }}
                className="absolute left-0 top-full z-50 mt-2 w-[248px] rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-1.5 shadow-[0_14px_34px_-16px_rgba(24,28,25,0.18)]"
              >
                <div className="border-b border-[rgba(24,28,25,0.08)] px-2.5 py-2">
                  <p className="truncate text-[13px] font-semibold text-[#181C19]">
                    {projectTitle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#778078]">
                    Frontend workspace preview
                  </p>
                </div>

                <div className="py-1">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigateExternal('/dashboard');
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#424A43] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:bg-[#DEE5DD]/55"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#778078]" strokeWidth={1.8} />
                    <span>Back to Dashboard</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigateExternal('/dashboard/websites');
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#424A43] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:bg-[#DEE5DD]/55"
                  >
                    <Folder className="h-4 w-4 text-[#778078]" strokeWidth={1.8} />
                    <span>All Websites</span>
                  </button>

                  <div className="my-1 border-t border-[rgba(24,28,25,0.08)]" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onResetWorkspace();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#424A43] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:bg-[#DEE5DD]/55"
                  >
                    <RotateCcw className="h-4 w-4 text-[#778078]" strokeWidth={1.8} />
                    <span>Reset workspace preview</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <a
          href="/dashboard"
          onClick={(e) => {
            e.preventDefault();
            onNavigateExternal('/dashboard');
          }}
          aria-label="Mavly Dashboard"
          className="inline-flex shrink-0 items-center rounded-md px-1 py-1 transition-opacity duration-150 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
        >
          <img
            src={mainLogoUrl}
            alt="Mavly"
            className="mavly-logo-img h-[22px] w-auto sm:h-[24px]"
            decoding="async"
          />
        </a>

        {mode === 'dashboard' && (
          <button
            type="button"
            onClick={onToggleLeftPanel}
            aria-label={
              isLeftCollapsed
                ? 'Expand conversation panel'
                : 'Collapse conversation panel'
            }
            title={isLeftCollapsed ? 'Expand left panel' : 'Collapse left panel'}
            className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#778078] transition-colors duration-150 hover:border-[#576A5A]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] lg:inline-flex"
          >
            {isLeftCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
            ) : (
              <PanelLeftClose className="h-4 w-4" strokeWidth={1.8} />
            )}
          </button>
        )}

        <span className="hidden max-w-[130px] truncate text-[13px] font-medium text-[#424A43] xl:inline 2xl:max-w-[170px]">
          {projectTitle}
        </span>
      </div>

      {/* CENTER AREA: Preview / Dashboard Mode Switcher + Unified Preview Toolbar */}
      <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
        {/* Preview / Dashboard Mode Switcher */}
        <div
          role="tablist"
          aria-label="Workspace mode"
          className="relative inline-flex items-center rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-1 shrink-0"
        >
          {(
            [
              { id: 'preview', label: 'Preview', icon: Eye },
              { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = mode === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeMode(tab.id)}
                className={`relative inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] sm:px-3 sm:text-[13px] ${
                  isActive ? 'text-[#181C19]' : 'text-[#778078] hover:text-[#181C19]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="workspace-header-mode-indicator"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: easeSegmented }
                    }
                    aria-hidden="true"
                    className="absolute inset-0 z-0 rounded-lg border border-[rgba(24,28,25,0.09)] bg-[#FFFFFF]"
                  />
                )}
                <Icon
                  className={`relative z-10 h-3.5 w-3.5 transition-colors duration-200 ${
                    isActive ? 'text-[#576A5A]' : 'text-[#778078]'
                  }`}
                  strokeWidth={1.85}
                />
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Subtle Hairline Vertical Divider */}
        <span
          aria-hidden="true"
          className="hidden h-5 w-px bg-[rgba(24,28,25,0.12)] sm:inline-block shrink-0"
        />

        {/* Compact Unified Preview Toolbar */}
        <div className="flex items-center gap-1 shrink-0 sm:gap-1.5">
          {/* 1. Style Button */}
          <button
            type="button"
            onClick={onOpenStylePanel}
            aria-pressed={isStyleOpen}
            title="Style & Theme Editor"
            aria-label="Open Style editor"
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[12.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
              isStyleOpen
                ? 'border-[#576A5A] bg-[#DEE5DD]/55 text-[#181C19]'
                : 'border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#424A43] hover:border-[#576A5A]/45 hover:text-[#181C19]'
            }`}
          >
            <Palette
              className={`h-3.5 w-3.5 ${
                isStyleOpen ? 'text-[#576A5A]' : 'text-[#778078]'
              }`}
              strokeWidth={1.85}
            />
            <span className="hidden sm:inline">Style</span>
          </button>

          {/* 2. Reload Button with subtle spin feedback */}
          <button
            type="button"
            disabled={isReloading}
            onClick={handleReloadClick}
            title="Reload preview"
            aria-label="Reload preview"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#778078] transition-colors duration-150 hover:border-[#576A5A]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] disabled:opacity-60"
          >
            <RotateCw
              className={`h-3.5 w-3.5 ${
                isReloading ? 'animate-spin text-[#576A5A]' : ''
              }`}
              strokeWidth={1.85}
            />
          </button>

          {/* 3. Website Page Selector Dropdown */}
          <div
            ref={pageDropdownRef}
            onKeyDown={handlePageDropdownKeyDown}
            className="relative"
          >
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={pageDropdownOpen}
              aria-label={`Select website page, current page ${activePageLabel}`}
              title={`Page: ${activePageLabel}`}
              onClick={() => setPageDropdownOpen((prev) => !prev)}
              className={`inline-flex h-8 min-w-[80px] max-w-[124px] cursor-pointer items-center justify-between gap-1.5 rounded-lg border bg-[#FFFFFF] px-2.5 text-[12.5px] font-medium text-[#181C19] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] sm:min-w-[96px] ${
                pageDropdownOpen
                  ? 'border-[#576A5A] bg-[#FAFAF8]'
                  : 'border-[rgba(24,28,25,0.10)] hover:border-[#576A5A]/50 hover:bg-[#FAFAF8]'
              }`}
            >
              <span className="truncate">{activePageLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[#778078] transition-transform duration-150 ${
                  pageDropdownOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.85}
              />
            </button>

            <AnimatePresence>
              {pageDropdownOpen && (
                <motion.div
                  role="listbox"
                  aria-label="Website pages"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: easeSegmented }}
                  className="absolute left-0 top-full z-40 mt-1.5 w-[164px] rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-1 shadow-[0_10px_24px_-14px_rgba(24,28,25,0.16)]"
                >
                  <p className="px-2 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#778078]">
                    WEBSITE PAGES
                  </p>
                  {PREVIEW_PAGES.map((page) => {
                    const selected = page.id === activePage;
                    return (
                      <button
                        key={page.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onSelectPage(page.id);
                          setPageDropdownOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-left text-[12.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:bg-[#DEE5DD]/50 ${
                          selected
                            ? 'bg-[#DEE5DD]/45 text-[#181C19]'
                            : 'text-[#424A43] hover:bg-[#FAFAF8] hover:text-[#181C19]'
                        }`}
                      >
                        <span>{page.label}</span>
                        {selected && (
                          <Check
                            className="h-3.5 w-3.5 text-[#576A5A]"
                            strokeWidth={2.2}
                          />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Open in New Tab Button */}
          <a
            href={standalonePreviewHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open preview in new tab"
            title="Open preview in new tab"
            onMouseDown={onPersistSnapshot}
            onClick={onPersistSnapshot}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#424A43] transition-colors duration-150 hover:border-[#576A5A] hover:text-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
          >
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.85} />
          </a>

          {/* 5. Single Responsive Device Switch (Cycles Desktop -> Tablet -> Mobile -> Desktop) */}
          <button
            type="button"
            onClick={handleCycleDevice}
            title={getDeviceTooltip(device)}
            aria-label={`Current preview device: ${device}. ${getDeviceTooltip(device)}`}
            className="relative flex h-8 w-8 cursor-pointer shrink-0 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#424A43] transition-colors duration-150 hover:border-[#576A5A]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={device}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.14, ease: easeMinimal }}
                className="inline-flex items-center justify-center text-[#576A5A]"
              >
                {device === 'desktop' && (
                  <Monitor className="h-3.5 w-3.5" strokeWidth={1.85} />
                )}
                {device === 'tablet' && (
                  <Tablet className="h-3.5 w-3.5" strokeWidth={1.85} />
                )}
                {device === 'mobile' && (
                  <Smartphone className="h-3.5 w-3.5" strokeWidth={1.85} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* RIGHT AREA: Upgrade Plan, Share, Publish */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => onNavigateExternal('/dashboard/pricing')}
          className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-[#576A5A]/35 bg-[#FFFFFF] px-3 py-1.5 text-[12.5px] font-medium text-[#576A5A] transition-colors duration-150 hover:border-[#576A5A] hover:bg-[#DEE5DD]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] xl:inline-flex whitespace-nowrap"
        >
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.85} />
          <span>Upgrade Plan</span>
        </button>

        {/* Share Popover */}
        <div ref={shareRef} className="relative">
          <MavlyButton
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setShareOpen((prev) => !prev);
              setPublishOpen(false);
              setMenuOpen(false);
              setPageDropdownOpen(false);
            }}
            aria-expanded={shareOpen}
          >
            <Share2 className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span className="hidden md:inline">Share</span>
          </MavlyButton>

          <AnimatePresence>
            {shareOpen && (
              <motion.div
                role="dialog"
                aria-label="Share project"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16, ease: easeMinimal }}
                className="absolute right-0 top-full z-50 mt-2 w-[310px] max-w-[calc(100vw-24px)] rounded-2xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-4 shadow-[0_16px_38px_-18px_rgba(24,28,25,0.20)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-[14.5px] font-semibold text-[#181C19]">
                      Share Project
                    </h2>
                    <p className="mt-0.5 text-[12px] leading-[1.45] text-[#778078]">
                      Illustrative preview URL. Live publishing and sharing
                      permissions are not connected yet.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShareOpen(false)}
                    aria-label="Close share dialog"
                    className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#778078] hover:bg-[#DEE5DD]/40 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-3.5">
                  <label htmlFor="workspace-share-url" className="sr-only">
                    Illustrative preview link
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="workspace-share-url"
                      type="text"
                      readOnly
                      value={ILLUSTRATIVE_PREVIEW_URL}
                      onFocus={(e) => e.currentTarget.select()}
                      className="h-9 min-w-0 flex-1 rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] px-2.5 text-[12.5px] text-[#181C19] focus:border-[#576A5A] focus:outline-none"
                    />
                    <MavlyButton
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={handleCopyPreviewLink}
                    >
                      {copiedShareUrl ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.85} />
                          <span>Copy</span>
                        </>
                      )}
                    </MavlyButton>
                  </div>
                  {copiedShareUrl && (
                    <p
                      role="status"
                      className="mt-2 text-[11.5px] font-medium text-[#576A5A]"
                    >
                      Illustrative preview link copied to clipboard.
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Publish Preview Popover */}
        <div ref={publishRef} className="relative">
          <MavlyButton
            type="button"
            variant="primary"
            size="sm"
            onClick={() => {
              setPublishOpen((prev) => !prev);
              setShareOpen(false);
              setMenuOpen(false);
              setPageDropdownOpen(false);
            }}
            aria-expanded={publishOpen}
          >
            <Globe className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Publish</span>
          </MavlyButton>

          <AnimatePresence>
            {publishOpen && (
              <motion.div
                role="dialog"
                aria-label="Publishing preview"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.16, ease: easeMinimal }}
                className="absolute right-0 top-full z-50 mt-2 w-[320px] max-w-[calc(100vw-24px)] rounded-2xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-4 shadow-[0_16px_38px_-18px_rgba(24,28,25,0.20)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DEE5DD]/70 text-[#576A5A]">
                      <Globe className="h-3.5 w-3.5" strokeWidth={1.85} />
                    </span>
                    <h2 className="text-[14.5px] font-semibold text-[#181C19]">
                      Publishing Preview
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPublishOpen(false)}
                    aria-label="Close publish dialog"
                    className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#778078] hover:bg-[#DEE5DD]/40 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-3 text-[12.5px] leading-[1.55] text-[#424A43]">
                  Website publishing integration will be connected in a later
                  implementation. No live deployment or DNS routing has been
                  triggered.
                </p>

                <div className="mt-3 rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-3 py-2.5 text-[12px]">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.05em] text-[#778078]">
                    Target Address (Preview)
                  </span>
                  <span className="mt-0.5 block truncate font-medium text-[#181C19]">
                    {ILLUSTRATIVE_PREVIEW_URL}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPublishOpen(false);
                      if (onOpenDomains) {
                        onOpenDomains();
                      } else {
                        onChangeMode('dashboard');
                      }
                    }}
                    className="cursor-pointer text-[12px] font-medium text-[#576A5A] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                  >
                    Open Domains →
                  </button>
                  <MavlyButton
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setPublishOpen(false)}
                  >
                    Close
                  </MavlyButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
