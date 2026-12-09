import React, { Suspense, useMemo, useState } from 'react';
import { ArrowLeft, Check, Monitor, Smartphone, Sparkles, X } from 'lucide-react';
import { getTemplateById } from '../../../../templates/registry';
import type { LazyTemplateEntry } from '../../../../templates/types';

interface TemplatePreviewPageProps {
  templateId: string;
  activeSubPage?: string;
  onSubPageChange?: (page: string) => void;
  onBack: () => void;
}

export const TemplatePreviewPage: React.FC<TemplatePreviewPageProps> = ({
  templateId,
  activeSubPage = 'home',
  onSubPageChange,
  onBack,
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [internalPage, setInternalPage] = useState<string>(activeSubPage);
  const [useNoticeOpen, setUseNoticeOpen] = useState(false);

  const currentPage = onSubPageChange ? activeSubPage : internalPage;

  const handlePageChange = (nextPage: string) => {
    const normalized = nextPage.trim().toLowerCase() || 'home';
    setInternalPage(normalized);
    onSubPageChange?.(normalized);
  };

  const template: LazyTemplateEntry | undefined = useMemo(
    () => getTemplateById(templateId),
    [templateId]
  );

  const LazyTemplateComponent = useMemo(() => {
    if (!template) return null;
    return React.lazy(template.loadTemplate);
  }, [template]);

  if (!template || !LazyTemplateComponent) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center bg-[var(--color-background)] p-8 text-center">
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Template not found</h2>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          The requested template ID does not exist in the registry.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-2.5 text-xs font-medium text-[var(--color-accent-contrast)] transition-colors hover:bg-[var(--color-accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Templates</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-dvh min-h-0 w-full flex-col bg-[var(--color-background)]">
      {/* Minimal Compact Mavly Preview Toolbar */}
      <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-3 sm:gap-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-background)] px-2.5 text-[12.5px] font-medium text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-accent-tint-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:px-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Back to Templates</span>
            <span className="md:hidden">Back</span>
          </button>

          <div className="hidden h-4 w-[1px] shrink-0 bg-[var(--color-border-strong)] min-[360px]:block" />

          <div className="flex min-w-0 items-center gap-2">
            <h1 className="truncate text-[13px] font-semibold text-[var(--color-text-primary)] sm:text-[14px]">
              {template.name}
            </h1>
            <span className="hidden shrink-0 text-[12px] text-[var(--color-text-muted)] sm:inline">
              · {template.category}
            </span>
          </div>
        </div>

        {/* Desktop / Mobile Switcher + Use Template */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <div className="flex items-center gap-0.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-background)] p-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setDeviceMode('desktop')}
              aria-pressed={deviceMode === 'desktop'}
              className={`flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-[12px] font-medium transition-colors duration-150 sm:px-2.5 ${
                deviceMode === 'desktop'
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceMode('mobile')}
              aria-pressed={deviceMode === 'mobile'}
              className={`flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-[12px] font-medium transition-colors duration-150 sm:px-2.5 ${
                deviceMode === 'mobile'
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setUseNoticeOpen((prev) => !prev)}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 text-[12px] font-medium text-[var(--color-accent-contrast)] transition-colors duration-150 hover:bg-[var(--color-accent-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Use Template</span>
            <span className="sm:hidden">Use</span>
          </button>
        </div>
      </header>

      {/* Non-blocking Local Readiness Banner */}
      {useNoticeOpen && (
        <div
          role="status"
          className="border-b border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] px-4 py-2 sm:px-6"
        >
          <div className="flex items-center justify-between gap-4 text-[12.5px] text-[var(--color-text-primary)]">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              <span>
                <strong>{template.name}</strong> ({template.category}) is ready in the template registry. Project generation integration will be enabled in the next phase.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setUseNoticeOpen(false)}
              aria-label="Dismiss notice"
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Full-Viewport Live Website Preview (Desktop edge-to-edge, Mobile edge-to-edge on small screens, centered frame on sm+) */}
      <div
        className={`flex flex-1 min-h-0 justify-center overflow-hidden ${
          deviceMode === 'mobile'
            ? 'items-center bg-[var(--color-surface-muted)] p-0 sm:p-6'
            : 'items-stretch bg-white p-0'
        }`}
      >
        <div
          className={`w-full overflow-hidden bg-white text-[#181C19] transition-[max-width,border-radius] duration-300 ${
            deviceMode === 'mobile'
              ? 'mx-auto h-full max-w-[390px] sm:h-[780px] sm:max-h-full sm:rounded-[34px] sm:border-[10px] sm:border-[#181C19] sm:ring-1 sm:ring-[var(--color-border-strong)] sm:shadow-xl'
              : 'h-full max-w-full'
          }`}
        >
          <div className="h-full w-full overflow-y-auto overscroll-y-contain">
            <Suspense
              fallback={
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center bg-[#F6F4EF] p-8 text-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#38483D]/25 border-t-[#38483D]" />
                  <p className="mt-3 text-[13px] font-medium text-[#20231F]">
                    Loading {template.name} &amp; 3D Scene...
                  </p>
                </div>
              }
            >
              <LazyTemplateComponent
                viewportMode={deviceMode}
                activePage={currentPage}
                onPageChange={handlePageChange}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};
