import React, { useEffect, useRef, useState } from 'react';
import { Check, Image as ImageIcon, Trash2, Upload } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import type { WorkspaceSiteSettings } from './workspaceData';

interface WorkspaceSiteSettingsViewProps {
  siteSettings: WorkspaceSiteSettings;
  onSaveSettings: (next: WorkspaceSiteSettings) => void;
}

export const WorkspaceSiteSettingsView: React.FC<
  WorkspaceSiteSettingsViewProps
> = ({ siteSettings, onSaveSettings }) => {
  const [draft, setDraft] = useState<WorkspaceSiteSettings>(siteSettings);
  const [savedNotice, setSavedNotice] = useState(false);

  const faviconInputRef = useRef<HTMLInputElement>(null);
  const socialInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setDraft(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const hasUnsavedChanges =
    draft.siteTitle !== siteSettings.siteTitle ||
    draft.siteDescription !== siteSettings.siteDescription ||
    draft.showAttribution !== siteSettings.showAttribution ||
    draft.faviconDataUrl !== siteSettings.faviconDataUrl ||
    draft.socialImageDataUrl !== siteSettings.socialImageDataUrl;

  const handleImageSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'faviconDataUrl' | 'socialImageDataUrl'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, [field]: reader.result as string }));
        setSavedNotice(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(draft);
    setSavedNotice(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setSavedNotice(false);
      timerRef.current = null;
    }, 2400);
  };

  return (
    <div className="mx-auto max-w-[820px] space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Site Settings
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Configure metadata, attribution, and brand preview assets for this
            project.
          </p>
        </div>

        <span
          className={`rounded-lg border px-2.5 py-1 text-[11.5px] font-medium ${
            hasUnsavedChanges
              ? 'border-[var(--color-accent)]/45 bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]'
              : 'border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]'
          }`}
        >
          {hasUnsavedChanges
            ? 'Unsaved local changes'
            : 'Synced with local preview'}
        </span>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* General Identity Section */}
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6 space-y-5">
          <div>
            <label
              htmlFor="workspace-site-title"
              className="block text-[13px] font-semibold text-[var(--color-text-primary)]"
            >
              Site Title
            </label>
            <input
              id="workspace-site-title"
              type="text"
              value={draft.siteTitle}
              onChange={(e) => {
                setDraft((prev) => ({ ...prev, siteTitle: e.target.value }));
                setSavedNotice(false);
              }}
              placeholder="Your website title"
              className="mt-2 h-10 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-3.5 text-[13.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface-elevated)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="workspace-site-description"
              className="block text-[13px] font-semibold text-[var(--color-text-primary)]"
            >
              Site Description
            </label>
            <textarea
              id="workspace-site-description"
              rows={3}
              value={draft.siteDescription}
              onChange={(e) => {
                setDraft((prev) => ({
                  ...prev,
                  siteDescription: e.target.value,
                }));
                setSavedNotice(false);
              }}
              placeholder="Describe what your business offers..."
              className="mt-2 w-full resize-y rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5 text-[13.5px] leading-[1.55] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface-elevated)] focus:outline-none"
            />
          </div>

          {/* Display Mavly Attribution Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap sm:gap-4 border-t border-[var(--color-divider)] pt-5">
            <div>
              <span className="block text-[13.5px] font-semibold text-[var(--color-text-primary)]">
                Display Mavly attribution
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[var(--color-text-muted)]">
                Control whether Mavly attribution is displayed on the published
                website.
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={draft.showAttribution}
              aria-label="Display Mavly attribution"
              onClick={() => {
                setDraft((prev) => ({
                  ...prev,
                  showAttribution: !prev.showAttribution,
                }));
                setSavedNotice(false);
              }}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                draft.showAttribution
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]'
                  : 'border-[var(--color-border-strong)] bg-[var(--color-surface-muted)]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full transition-transform duration-150 ${
                  draft.showAttribution
                    ? 'translate-x-[22px] bg-[var(--color-accent-contrast)]'
                    : 'translate-x-1 bg-[#FAFAF8]'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Media Assets: Favicon & Social Image */}
        <section className="grid gap-5 md:grid-cols-2">
          {/* Favicon Upload */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6">
            <h2 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
              Favicon
            </h2>
            <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
              Browser tab icon preview (local preview only).
            </p>

            <input
              ref={faviconInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageSelect(e, 'faviconDataUrl')}
              className="sr-only"
              aria-label="Upload favicon image"
            />

            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)]">
                {draft.faviconDataUrl ? (
                  <img
                    src={draft.faviconDataUrl}
                    alt="Favicon preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageIcon
                    className="h-6 w-6 text-[var(--color-text-muted)]"
                    strokeWidth={1.6}
                  />
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <MavlyButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => faviconInputRef.current?.click()}
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>{draft.faviconDataUrl ? 'Replace' : 'Upload'}</span>
                </MavlyButton>
                {draft.faviconDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft((prev) => ({ ...prev, faviconDataUrl: null }));
                      setSavedNotice(false);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 text-[12px] text-[var(--color-text-muted)] hover:border-[var(--color-danger)]/40 hover:text-[var(--color-danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Social Image Upload */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6">
            <h2 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
              Social Image
            </h2>
            <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
              OpenGraph share card preview (local preview only).
            </p>

            <input
              ref={socialInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageSelect(e, 'socialImageDataUrl')}
              className="sr-only"
              aria-label="Upload social share image"
            />

            <div className="mt-4 space-y-3">
              <div className="flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)]">
                {draft.socialImageDataUrl ? (
                  <img
                    src={draft.socialImageDataUrl}
                    alt="Social share preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-[var(--color-text-muted)]">
                    <ImageIcon className="h-5 w-5" strokeWidth={1.6} />
                    <span className="text-[11.5px]">1200 × 630 preview</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <MavlyButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => socialInputRef.current?.click()}
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {draft.socialImageDataUrl ? 'Replace Image' : 'Upload Image'}
                  </span>
                </MavlyButton>
                {draft.socialImageDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft((prev) => ({
                        ...prev,
                        socialImageDataUrl: null,
                      }));
                      setSavedNotice(false);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 text-[12px] text-[var(--color-text-muted)] hover:border-[var(--color-danger)]/40 hover:text-[var(--color-danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Save Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-4 sm:px-6">
          <p className="text-[12.5px] text-[var(--color-text-muted)]">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent)]">
                <Check className="h-4 w-4" />
                <span>Saved to local workspace preview.</span>
              </span>
            ) : (
              'Changes update the illustrative website preview locally.'
            )}
          </p>

          <div className="flex items-center gap-2.5">
            {hasUnsavedChanges && (
              <MavlyButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setDraft(siteSettings)}
              >
                Discard
              </MavlyButton>
            )}
            <MavlyButton type="submit" variant="primary" size="sm">
              Save Preview Settings
            </MavlyButton>
          </div>
        </div>
      </form>
    </div>
  );
};
