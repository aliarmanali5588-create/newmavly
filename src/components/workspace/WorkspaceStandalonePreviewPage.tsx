import React, { useMemo, useState } from 'react';
import { IllustrativeWebsitePreview } from './IllustrativeWebsitePreview';
import {
  COLOR_PALETTE_PRESETS,
  FONT_PRESETS,
  INITIAL_SITE_SETTINGS,
  PREVIEW_PAGES,
  THEME_PRESETS,
  WORKSPACE_PREVIEW_STORAGE_KEY,
  type ColorPalettePreset,
  type FontPreset,
  type PreviewPageId,
  type ThemePreset,
  type WorkspaceSiteSettings,
} from './workspaceData';

interface SavedPreviewSnapshot {
  themeId?: string;
  paletteId?: string;
  fontId?: string;
  siteSettings?: WorkspaceSiteSettings;
}

function isPreviewPageId(value: string | null): value is PreviewPageId {
  return PREVIEW_PAGES.some((p) => p.id === value);
}

export const WorkspaceStandalonePreviewPage: React.FC = () => {
  const initialPage = useMemo<PreviewPageId>(() => {
    if (typeof window === 'undefined') return 'home';
    const params = new URLSearchParams(window.location.search);
    const paramPage = params.get('page');
    return isPreviewPageId(paramPage) ? paramPage : 'home';
  }, []);

  const snapshot = useMemo<SavedPreviewSnapshot>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(WORKSPACE_PREVIEW_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedPreviewSnapshot) : {};
    } catch {
      return {};
    }
  }, []);

  const [activePage, setActivePage] = useState<PreviewPageId>(initialPage);

  const selectedTheme: ThemePreset =
    THEME_PRESETS.find((t) => t.id === snapshot.themeId) ?? THEME_PRESETS[0];
  const selectedPalette: ColorPalettePreset =
    COLOR_PALETTE_PRESETS.find((p) => p.id === snapshot.paletteId) ??
    COLOR_PALETTE_PRESETS[0];
  const selectedFont: FontPreset =
    FONT_PRESETS.find((f) => f.id === snapshot.fontId) ?? FONT_PRESETS[0];
  const siteSettings: WorkspaceSiteSettings =
    snapshot.siteSettings ?? INITIAL_SITE_SETTINGS;

  const handleNavigatePage = (nextPage: PreviewPageId) => {
    setActivePage(nextPage);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('page', nextPage);
      window.history.replaceState({}, '', url.toString());
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FAFAF8]">
      {/* Subtle honest preview notice bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-4 py-2 text-[11.5px] text-[#778078] sm:px-6">
        <span className="truncate font-medium text-[#424A43]">
          Illustrative website preview ·{' '}
          <span className="capitalize text-[#181C19]">{activePage}</span>
        </span>
        <span className="shrink-0">Not published live</span>
      </div>

      <IllustrativeWebsitePreview
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        theme={selectedTheme}
        palette={selectedPalette}
        font={selectedFont}
        siteSettings={siteSettings}
        isMobileDevice={false}
        refreshVersion={0}
      />
    </div>
  );
};
