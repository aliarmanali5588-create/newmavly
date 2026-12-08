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
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#181C19]">
            Site Settings
          </h1>
          <p className="mt-1 text-[14px] text-[#778078]">
            Configure metadata, attribution, and brand preview assets for this
            project.
          </p>
        </div>

        <span
          className={`rounded-lg border px-2.5 py-1 text-[11.5px] font-medium ${
            hasUnsavedChanges
              ? 'border-[#576A5A]/45 bg-[#DEE5DD]/55 text-[#181C19]'
              : 'border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] text-[#778078]'
          }`}
        >
          {hasUnsavedChanges
            ? 'Unsaved local changes'
            : 'Synced with local preview'}
        </span>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* General Identity Section */}
        <section className="rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-6 space-y-5">
          <div>
            <label
              htmlFor="workspace-site-title"
              className="block text-[13px] font-semibold text-[#181C19]"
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
              className="mt-2 h-10 w-full rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] px-3.5 text-[13.5px] text-[#181C19] placeholder:text-[#778078] focus:border-[#576A5A] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="workspace-site-description"
              className="block text-[13px] font-semibold text-[#181C19]"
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
              className="mt-2 w-full resize-y rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] px-3.5 py-2.5 text-[13.5px] leading-[1.55] text-[#181C19] placeholder:text-[#778078] focus:border-[#576A5A] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          {/* Display Mavly Attribution Switch */}
          <div className="flex items-center justify-between gap-4 border-t border-[rgba(24,28,25,0.08)] pt-5">
            <div>
              <span className="block text-[13.5px] font-semibold text-[#181C19]">
                Display Mavly attribution
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[#778078]">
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
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                draft.showAttribution
                  ? 'border-[#576A5A] bg-[#576A5A]'
                  : 'border-[rgba(24,28,25,0.16)] bg-[#DEE5DD]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-[#FFFFFF] transition-transform duration-150 ${
                  draft.showAttribution ? 'translate-x-[22px]' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Media Assets: Favicon & Social Image */}
        <section className="grid gap-5 md:grid-cols-2">
          {/* Favicon Upload */}
          <div className="rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-6">
            <h2 className="text-[14px] font-semibold text-[#181C19]">
              Favicon
            </h2>
            <p className="mt-0.5 text-[12px] text-[#778078]">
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
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8]">
                {draft.faviconDataUrl ? (
                  <img
                    src={draft.faviconDataUrl}
                    alt="Favicon preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageIcon
                    className="h-6 w-6 text-[#778078]"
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
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[rgba(24,28,25,0.10)] px-2.5 py-1.5 text-[12px] text-[#778078] hover:border-[#B91C1C]/40 hover:text-[#B91C1C]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Social Image Upload */}
          <div className="rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-6">
            <h2 className="text-[14px] font-semibold text-[#181C19]">
              Social Image
            </h2>
            <p className="mt-0.5 text-[12px] text-[#778078]">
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
              <div className="flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8]">
                {draft.socialImageDataUrl ? (
                  <img
                    src={draft.socialImageDataUrl}
                    alt="Social share preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-[#778078]">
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
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[rgba(24,28,25,0.10)] px-2.5 py-1.5 text-[12px] text-[#778078] hover:border-[#B91C1C]/40 hover:text-[#B91C1C]"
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
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-6 py-4">
          <p className="text-[12.5px] text-[#778078]">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-[#576A5A]">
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
