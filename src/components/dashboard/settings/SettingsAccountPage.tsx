import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Camera, Check, Trash2 } from 'lucide-react';
import { MavlyButton } from '../../MavlyButton';
import type { AccountProfileState } from '../dashboardData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface SettingsAccountPageProps {
  profile: AccountProfileState;
  onUpdateProfile: (next: Partial<AccountProfileState>) => void;
}

function computeInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'M';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const SettingsAccountPage: React.FC<SettingsAccountPageProps> = ({
  profile,
  onUpdateProfile,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [draftName, setDraftName] = useState(profile.name);
  const [draftAvatarUrl, setDraftAvatarUrl] = useState<string | null>(
    profile.avatarDataUrl
  );
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // Local UI preferences (frontend-only demonstration)
  const [showShortcutHints, setShowShortcutHints] = useState(true);
  const [compactSidebarDefault, setCompactSidebarDefault] = useState(false);

  useEffect(() => {
    setDraftName(profile.name);
    setDraftAvatarUrl(profile.avatarDataUrl);
  }, [profile.name, profile.avatarDataUrl]);

  const hasUnsavedChanges =
    draftName.trim() !== profile.name ||
    draftAvatarUrl !== profile.avatarDataUrl;

  const previewInitials = computeInitials(draftName || profile.name);

  const handleSelectPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose a PNG, JPG, WebP, or AVIF image file.');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setPhotoError('Please choose an image smaller than 4 MB for local preview.');
      return;
    }

    setPhotoError(null);
    setSavedNotice(false);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);

    // Allow selecting the same file again if removed later
    e.target.value = '';
  };

  const handleRemovePhoto = () => {
    setDraftAvatarUrl(null);
    setPhotoError(null);
    setSavedNotice(false);
  };

  const handleSavePreview = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = draftName.trim() || profile.name;
    setDraftName(cleanedName);
    onUpdateProfile({
      name: cleanedName,
      initials: computeInitials(cleanedName),
      avatarDataUrl: draftAvatarUrl,
    });
    setSavedNotice(true);
  };

  const handleResetDraft = () => {
    setDraftName(profile.name);
    setDraftAvatarUrl(profile.avatarDataUrl);
    setPhotoError(null);
    setSavedNotice(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[25px]">
          Account Settings
        </h1>
        <p className="mt-1.5 text-[14.5px] text-[var(--color-text-secondary)]">
          Manage your personal information and profile preferences.
        </p>
      </div>

      {/* Profile Details Card */}
      <motion.section
        aria-labelledby="profile-details-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: easeMinimal }}
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-divider)] pb-4">
          <div>
            <h2
              id="profile-details-heading"
              className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
            >
              Profile Details
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
              Changes remain local to your browser session in this frontend preview.
            </p>
          </div>

          {hasUnsavedChanges ? (
            <span className="rounded-md bg-[var(--color-accent-tint)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-accent)]">
              Unsaved local preview
            </span>
          ) : savedNotice ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-[var(--color-accent-tint)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-accent)]">
              <Check className="h-3 w-3" strokeWidth={2.2} />
              <span>Preview updated</span>
            </span>
          ) : null}
        </div>

        <form onSubmit={handleSavePreview} className="mt-6 space-y-6">
          {/* Avatar Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {draftAvatarUrl ? (
                <img
                  src={draftAvatarUrl}
                  alt={draftName || profile.name}
                  className="h-16 w-16 shrink-0 rounded-full border border-[var(--color-border-strong)] object-cover"
                />
              ) : (
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-accent-tint)] text-[18px] font-semibold text-[var(--color-text-primary)]">
                  {previewInitials}
                </span>
              )}

              <div>
                <p className="text-[14px] font-medium text-[var(--color-text-primary)]">
                  Profile Photo
                </p>
                <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
                  Local image preview only · No file is uploaded to a server.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleSelectPhoto}
                className="sr-only"
                aria-label="Choose profile photo"
              />
              <MavlyButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>Change Photo</span>
              </MavlyButton>

              <button
                type="button"
                disabled={!draftAvatarUrl}
                onClick={handleRemovePhoto}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--color-text-muted)] transition-colors duration-150 hover:border-[var(--color-accent)]/45 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Remove Photo</span>
              </button>
            </div>
          </div>

          {photoError && (
            <p role="alert" className="text-[12.5px] font-medium text-[var(--color-accent)]">
              {photoError}
            </p>
          )}

          {/* Form Inputs */}
          <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-divider)] pt-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="account-full-name"
                className="block text-[13px] font-medium text-[var(--color-text-primary)]"
              >
                Full Name
              </label>
              <input
                id="account-full-name"
                type="text"
                value={draftName}
                onChange={(e) => {
                  setDraftName(e.target.value);
                  setSavedNotice(false);
                }}
                placeholder="Enter your name"
                className="mt-2 h-11 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 text-[14px] text-[var(--color-text-primary)] transition-colors duration-150 focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="account-email-address"
                className="block text-[13px] font-medium text-[var(--color-text-primary)]"
              >
                Email Address
              </label>
              <input
                id="account-email-address"
                type="email"
                readOnly
                value={profile.email}
                className="mt-2 h-11 w-full cursor-default rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-[14px] text-[var(--color-text-muted)] focus:outline-none"
              />
              <p className="mt-1.5 text-[11.5px] text-[var(--color-text-muted)]">
                Read-only sample address in this frontend preview.
              </p>
            </div>
          </div>

          {/* Local Save / Reset Actions */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--color-divider)] pt-5">
            {hasUnsavedChanges && (
              <MavlyButton
                type="button"
                variant="subtle"
                size="sm"
                onClick={handleResetDraft}
              >
                Reset
              </MavlyButton>
            )}
            <MavlyButton
              type="submit"
              variant="primary"
              size="sm"
              disabled={!hasUnsavedChanges}
            >
              Save Preview
            </MavlyButton>
          </div>
        </form>
      </motion.section>

      {/* Account Preferences Card (Only supported local UI preferences) */}
      <motion.section
        aria-labelledby="account-preferences-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, delay: 0.05, ease: easeMinimal }}
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-7"
      >
        <div className="border-b border-[var(--color-divider)] pb-4">
          <h2
            id="account-preferences-heading"
            className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
          >
            Account Preferences
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
            Supported interface preferences stored locally for this preview.
          </p>
        </div>

        <div className="divide-y divide-[var(--color-divider)]">
          <div className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-[14px] font-medium text-[var(--color-text-primary)]">
                Composer keyboard hints
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                Show ⌘ Enter submission shortcut cues inside the prompt composer.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showShortcutHints}
              onClick={() => setShowShortcutHints((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                showShortcutHints
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]'
                  : 'border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full transition-transform duration-150 ${
                  showShortcutHints
                    ? 'translate-x-5 bg-[var(--color-accent-contrast)]'
                    : 'translate-x-1 bg-[var(--color-text-muted)]'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 pt-4">
            <div>
              <p className="text-[14px] font-medium text-[var(--color-text-primary)]">
                Prefer compact navigation on launch
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                Preview preference for starting with a collapsed dashboard sidebar.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={compactSidebarDefault}
              onClick={() => setCompactSidebarDefault((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                compactSidebarDefault
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]'
                  : 'border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full transition-transform duration-150 ${
                  compactSidebarDefault
                    ? 'translate-x-5 bg-[var(--color-accent-contrast)]'
                    : 'translate-x-1 bg-[var(--color-text-muted)]'
                }`}
              />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
