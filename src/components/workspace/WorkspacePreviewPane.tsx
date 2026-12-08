import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronDown,
  ExternalLink,
  Monitor,
  Palette,
  RotateCw,
  Smartphone,
} from 'lucide-react';
import { IllustrativeWebsitePreview } from './IllustrativeWebsitePreview';
import {
  ILLUSTRATIVE_PREVIEW_URL,
  PREVIEW_PAGES,
  PROJECT_WORKSPACE_PREVIEW_ROUTE,
  WORKSPACE_PREVIEW_STORAGE_KEY,
  type ColorPalettePreset,
  type FontPreset,
  type LeftPanelView,
  type PreviewDevice,
  type PreviewPageId,
  type ThemePreset,
  type WorkspaceSiteSettings,
} from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;
const easeSegmented = [0.4, 0, 0.2, 1] as const;

interface WorkspacePreviewPaneProps {
  leftView: LeftPanelView;
  isLeftCollapsed: boolean;
  onOpenStylePanel: () => void;
  activePage: PreviewPageId;
  onSelectPage: (page: PreviewPageId) => void;
  device: PreviewDevice;
  onSelectDevice: (device: PreviewDevice) => void;
  theme: ThemePreset;
  palette: ColorPalettePreset;
  font: FontPreset;
  siteSettings: WorkspaceSiteSettings;
  refreshCount: number;
  onRefreshPreview: () => void;
}

export const WorkspacePreviewPane: React.FC<WorkspacePreviewPaneProps> = ({
  leftView,
  isLeftCollapsed,
  onOpenStylePanel,
  activePage,
  onSelectPage,
  device,
  onSelectDevice,
  theme,
  palette,
  font,
  siteSettings,
  refreshCount,
  onRefreshPreview,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [pageDropdownOpen, setPageDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isStyleHighlighted = leftView === 'style' && !isLeftCollapsed;
  const activePageLabel =
    PREVIEW_PAGES.find((p) => p.id === activePage)?.label ?? 'Home';

  const persistPreviewSnapshot = useCallback(() => {
    try {
      const payload = {
        themeId: theme.id,
        paletteId: palette.id,
        fontId: font.id,
        siteSettings,
      };
      window.localStorage.setItem(
        WORKSPACE_PREVIEW_STORAGE_KEY,
        JSON.stringify(payload)
      );
    } catch {
      try {
        const compactPayload = {
          themeId: theme.id,
          paletteId: palette.id,
          fontId: font.id,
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
  }, [theme.id, palette.id, font.id, siteSettings]);

  useEffect(() => {
    persistPreviewSnapshot();
  }, [persistPreviewSnapshot]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPageDropdownOpen(false);
      }
    };
    const handleMouseDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setPageDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  const handlePageDropdownKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>
  ) => {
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

  const standalonePreviewHref = `${PROJECT_WORKSPACE_PREVIEW_ROUTE}?page=${encodeURIComponent(
    activePage
  )}`;

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#FAFAF8]">
      {/* Preview Toolbar — Strictly NO + Add New button */}
      <div className="flex min-h-[52px] shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-4 py-2">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* 1. Style Toggle Button */}
          <button
            type="button"
            onClick={onOpenStylePanel}
            aria-pressed={isStyleHighlighted}
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
              isStyleHighlighted
                ? 'border-[#576A5A] bg-[#DEE5DD]/55 text-[#181C19]'
                : 'border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#424A43] hover:border-[#576A5A]/45 hover:text-[#181C19]'
            }`}
          >
            <Palette
              className={`h-3.5 w-3.5 ${
                isStyleHighlighted ? 'text-[#576A5A]' : 'text-[#778078]'
              }`}
              strokeWidth={1.85}
            />
            <span>Style</span>
          </button>

          {/* 2. Refresh Preview Icon */}
          <button
            type="button"
            onClick={onRefreshPreview}
            aria-label="Refresh preview"
            title="Refresh illustrative preview"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#778078] transition-colors duration-150 hover:border-[#576A5A]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
          >
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: refreshCount * 360 }
              }
              transition={{ duration: 0.42, ease: easeMinimal }}
              className="inline-flex"
            >
              <RotateCw className="h-3.5 w-3.5" strokeWidth={1.85} />
            </motion.span>
          </button>

          {/* 3. Compact Page Selector Dropdown + Open in New Tab */}
          <div className="flex items-center gap-1.5">
            <div
              ref={dropdownRef}
              onKeyDown={handlePageDropdownKeyDown}
              className="relative"
            >
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={pageDropdownOpen}
                aria-label={`Select website page, current page ${activePageLabel}`}
                onClick={() => setPageDropdownOpen((prev) => !prev)}
                className={`inline-flex h-8 min-w-[116px] cursor-pointer items-center justify-between gap-2 rounded-lg border bg-[#FFFFFF] px-3 text-[12.5px] font-medium text-[#181C19] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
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
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.14, ease: easeSegmented }}
                    className="absolute left-0 top-full z-40 mt-1.5 w-[172px] rounded-lg border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-1 shadow-[0_10px_24px_-14px_rgba(24,28,25,0.16)]"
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

            {/* Open in New Tab Button — Immediately to the right of Page Selector */}
            <a
              href={standalonePreviewHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open preview in new tab"
              title="Open preview in new tab"
              onMouseDown={persistPreviewSnapshot}
              onClick={persistPreviewSnapshot}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#181C19] transition-colors duration-150 hover:border-[#576A5A] hover:text-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.85} />
            </a>
          </div>
        </div>

        {/* 4. Desktop / Mobile Device Switcher */}
        <div className="flex items-center gap-2.5">
          <span className="hidden rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-2 py-1 text-[11px] font-medium text-[#778078] xl:inline-block">
            Illustrative website preview
          </span>

          <div
            role="group"
            aria-label="Preview viewport size"
            className="inline-flex items-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-0.5"
          >
            {(
              [
                {
                  id: 'desktop',
                  label: 'Desktop preview',
                  title: 'Desktop view',
                  icon: Monitor,
                },
                {
                  id: 'mobile',
                  label: 'Mobile preview',
                  title: 'Mobile view',
                  icon: Smartphone,
                },
              ] as const
            ).map((option) => {
              const Icon = option.icon;
              const isSelected = device === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={option.label}
                  title={option.title}
                  onClick={() => onSelectDevice(option.id)}
                  className={`relative flex h-7 w-8 cursor-pointer items-center justify-center rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                    isSelected
                      ? 'text-[#576A5A]'
                      : 'text-[#778078] hover:text-[#181C19]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="workspace-device-indicator"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.24, ease: easeSegmented }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF]"
                    />
                  )}
                  <Icon
                    className="relative z-10 h-3.5 w-3.5"
                    strokeWidth={1.85}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scrollable Website Preview Stage */}
      <div className="flex-1 overflow-y-auto overscroll-y-contain p-4 sm:p-6">
        <motion.div
          animate={
            shouldReduceMotion
              ? { maxWidth: device === 'mobile' ? 390 : 1120 }
              : { maxWidth: device === 'mobile' ? 390 : 1120 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.28, ease: easeMinimal }
          }
          className="mx-auto w-full overflow-hidden rounded-2xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] shadow-[0_14px_38px_-22px_rgba(24,28,25,0.18)]"
        >
          {/* Browser Chrome Frame */}
          <div className="flex h-10 items-center justify-between gap-3 border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-3.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[rgba(24,28,25,0.14)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[rgba(24,28,25,0.14)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[rgba(24,28,25,0.14)]" />
            </div>

            <div className="flex min-w-0 flex-1 items-center justify-center">
              <div className="flex max-w-[360px] items-center gap-1.5 rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-2.5 py-1 text-[11px] text-[#424A43]">
                {siteSettings.faviconDataUrl && (
                  <img
                    src={siteSettings.faviconDataUrl}
                    alt=""
                    className="h-3.5 w-3.5 rounded-sm object-cover"
                  />
                )}
                <span className="truncate">
                  {ILLUSTRATIVE_PREVIEW_URL}
                  {activePage === 'home' ? '' : `/${activePage}`}
                </span>
              </div>
            </div>

            <span className="hidden shrink-0 text-[10.5px] font-medium text-[#778078] sm:inline">
              {device === 'mobile' ? '390px' : 'Desktop'}
            </span>
          </div>

          <IllustrativeWebsitePreview
            activePage={activePage}
            onNavigatePage={onSelectPage}
            theme={theme}
            palette={palette}
            font={font}
            siteSettings={siteSettings}
            isMobileDevice={device === 'mobile'}
            refreshVersion={refreshCount}
          />
        </motion.div>
      </div>
    </div>
  );
};
