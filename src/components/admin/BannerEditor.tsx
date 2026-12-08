import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  Check,
  Eye,
  EyeOff,
  Info,
  Megaphone,
  Plus,
  Trash2,
  Wrench,
} from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import { ConfirmationDialog } from './ConfirmationDialog';
import type {
  BannerPlacement,
  BannerType,
  MaintenanceBannerConfig,
} from './adminData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const BANNER_TYPES: readonly BannerType[] = [
  'Informational',
  'Warning',
  'Maintenance',
];

const BANNER_PLACEMENTS: readonly BannerPlacement[] = [
  'Public Homepage',
  'User Dashboard',
  'Both',
];

interface BannerEditorProps {
  banner: MaintenanceBannerConfig | null;
  onCreateBanner: (next: Omit<MaintenanceBannerConfig, 'id' | 'lastEditedAt'>) => void;
  onSaveBanner: (next: MaintenanceBannerConfig) => void;
  onTogglePublish: (nextPublished: boolean) => void;
  onRemoveBanner: () => void;
}

const DEFAULT_DRAFT: Omit<MaintenanceBannerConfig, 'id' | 'lastEditedAt'> = {
  heading: 'Scheduled Platform Notice',
  message:
    'Share concise updates with builders while keeping all workspace features available.',
  type: 'Informational',
  placement: 'Both',
  startDate: '',
  endDate: '',
  isActive: true,
  isPublishedLocally: false,
};

export const BannerEditor: React.FC<BannerEditorProps> = ({
  banner,
  onCreateBanner,
  onSaveBanner,
  onTogglePublish,
  onRemoveBanner,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isCreating, setIsCreating] = useState(false);
  const [confirmRemoveOpen, setConfirmRemoveOpen] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const [heading, setHeading] = useState(banner?.heading ?? DEFAULT_DRAFT.heading);
  const [message, setMessage] = useState(banner?.message ?? DEFAULT_DRAFT.message);
  const [type, setType] = useState<BannerType>(banner?.type ?? DEFAULT_DRAFT.type);
  const [placement, setPlacement] = useState<BannerPlacement>(
    banner?.placement ?? DEFAULT_DRAFT.placement
  );
  const [startDate, setStartDate] = useState(banner?.startDate ?? '');
  const [endDate, setEndDate] = useState(banner?.endDate ?? '');
  const [isActive, setIsActive] = useState(banner?.isActive ?? false);

  useEffect(() => {
    if (!banner) return;
    setHeading(banner.heading);
    setMessage(banner.message);
    setType(banner.type);
    setPlacement(banner.placement);
    setStartDate(banner.startDate);
    setEndDate(banner.endDate);
    setIsActive(banner.isActive);
    setIsCreating(false);
  }, [banner]);

  const showEditor = banner !== null || isCreating;

  const previewToneClasses =
    type === 'Warning'
      ? {
          container: 'border-[#D97706]/30 bg-[#FEF7EC] text-[#181C19]',
          iconWrap: 'border-[#D97706]/25 bg-[#FFFFFF] text-[#B45309]',
          badge: 'text-[#B45309]',
        }
      : type === 'Maintenance'
      ? {
          container: 'border-[#181C19]/20 bg-[#F2F4F1] text-[#181C19]',
          iconWrap: 'border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] text-[#181C19]',
          badge: 'text-[#424A43]',
        }
      : {
          container: 'border-[#576A5A]/30 bg-[#DEE5DD]/55 text-[#181C19]',
          iconWrap: 'border-[#576A5A]/25 bg-[#FFFFFF] text-[#576A5A]',
          badge: 'text-[#576A5A]',
        };

  const PreviewIcon =
    type === 'Warning' ? AlertTriangle : type === 'Maintenance' ? Wrench : Info;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanHeading = heading.trim() || 'Platform Announcement';
    const cleanMessage = message.trim() || 'Announcement details.';

    if (!banner) {
      onCreateBanner({
        heading: cleanHeading,
        message: cleanMessage,
        type,
        placement,
        startDate,
        endDate,
        isActive,
        isPublishedLocally: isActive,
      });
      setIsCreating(false);
      setStatusFeedback(
        'Demo banner created locally. No production banner has been deployed.'
      );
      return;
    }

    onSaveBanner({
      ...banner,
      heading: cleanHeading,
      message: cleanMessage,
      type,
      placement,
      startDate,
      endDate,
      isActive,
    });
    setStatusFeedback(
      'Demo changes saved locally. Frontend prototype does not publish to production.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Introduction */}
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#181C19] sm:text-[24px]">
          Platform Controls
        </h2>
        <p className="mt-1 text-[13.5px] text-[#424A43]">
          Manage platform announcements and maintenance notifications.
        </p>
      </div>

      {/* Explicit Prototype & Scope Distinction Notice */}
      <div className="rounded-xl border border-[#576A5A]/25 bg-[#DEE5DD]/35 px-4 py-3 text-[12.5px] leading-[1.5] text-[#424A43]">
        <span className="font-semibold text-[#181C19]">
          Announcement Banner Prototype Only:
        </span>{' '}
        This controls illustrative notice banners only and does{' '}
        <span className="font-medium text-[#181C19]">not</span> disable Mavly
        services, enable platform maintenance downtime, or publish banners to
        production.
      </div>

      <AnimatePresence>
        {statusFeedback && (
          <motion.div
            role="status"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#576A5A]/30 bg-[#FFFFFF] px-4 py-2.5 text-[12.5px] text-[#181C19]"
          >
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#576A5A]" />
              <span>{statusFeedback}</span>
            </span>
            <button
              type="button"
              onClick={() => setStatusFeedback(null)}
              className="cursor-pointer text-[12px] font-medium text-[#778078] hover:text-[#181C19]"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* B. Banner Overview Card or Empty State */}
      <section
        aria-label="Current maintenance banner overview"
        className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5 sm:p-6"
      >
        {!banner ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#576A5A]">
              <Megaphone className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-3 text-[16px] font-semibold text-[#181C19]">
              No active announcement banner
            </h3>
            <p className="mt-1 max-w-[440px] text-[13px] leading-[1.55] text-[#778078]">
              Create a local demonstration banner to preview how informational,
              warning, or maintenance announcements appear across Mavly.
            </p>
            {!isCreating && (
              <div className="mt-4">
                <MavlyButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setHeading(DEFAULT_DRAFT.heading);
                    setMessage(DEFAULT_DRAFT.message);
                    setType(DEFAULT_DRAFT.type);
                    setPlacement(DEFAULT_DRAFT.placement);
                    setStartDate('');
                    setEndDate('');
                    setIsActive(true);
                    setIsCreating(true);
                  }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Create Banner</span>
                </MavlyButton>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                  Banner Status
                </span>
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${
                    banner.isPublishedLocally && banner.isActive
                      ? 'border-[#576A5A]/25 bg-[#DEE5DD]/55 text-[#576A5A]'
                      : 'border-[rgba(24,28,25,0.14)] bg-[#FAFAF8] text-[#778078]'
                  }`}
                >
                  {banner.isPublishedLocally && banner.isActive
                    ? 'Published (Local Demo)'
                    : banner.isActive
                    ? 'Active Draft'
                    : 'Hidden / Inactive'}
                </span>
              </div>

              <h3 className="mt-2 truncate text-[16px] font-semibold text-[#181C19]">
                {banner.heading}
              </h3>
              <p className="mt-1 text-[12px] text-[#778078]">
                {banner.type} · {banner.placement} · Last local edit:{' '}
                <span className="tabular-nums">{banner.lastEditedAt}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {banner.isPublishedLocally ? (
                <MavlyButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onTogglePublish(false);
                    setStatusFeedback(
                      'Banner hidden in local demo state. No production sites affected.'
                    );
                  }}
                >
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Hide Banner</span>
                </MavlyButton>
              ) : (
                <MavlyButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onTogglePublish(true);
                    setStatusFeedback(
                      'Banner marked published in local demo preview only.'
                    );
                  }}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Publish Banner</span>
                </MavlyButton>
              )}

              <button
                type="button"
                onClick={() => setConfirmRemoveOpen(true)}
                className="inline-flex h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#B91C1C]/30 bg-[#FFFFFF] px-3 text-[13px] font-medium text-[#B91C1C] transition-colors duration-150 hover:border-[#B91C1C] hover:bg-[#DC2626]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]/30"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove Banner</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* C & D. Editor + Live Banner Preview */}
      {showEditor && (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_1fr]">
          {/* Banner Editor Form */}
          <form
            onSubmit={handleFormSubmit}
            className="space-y-4 rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5 sm:p-6"
          >
            <div className="border-b border-[rgba(24,28,25,0.08)] pb-3.5">
              <h3 className="text-[15.5px] font-semibold text-[#181C19]">
                {banner ? 'Edit Banner' : 'Create New Banner'}
              </h3>
              <p className="mt-0.5 text-[12px] text-[#778078]">
                Changes preview live on the right and save strictly to local
                state.
              </p>
            </div>

            <div>
              <label
                htmlFor="banner-heading-input"
                className="block text-[12.5px] font-medium text-[#181C19]"
              >
                Banner Heading
              </label>
              <input
                id="banner-heading-input"
                type="text"
                required
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] px-3 text-[13.5px] text-[#181C19] focus:border-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/20"
              />
            </div>

            <div>
              <label
                htmlFor="banner-message-input"
                className="block text-[12.5px] font-medium text-[#181C19]"
              >
                Banner Message
              </label>
              <textarea
                id="banner-message-input"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] px-3 py-2 text-[13.5px] leading-[1.5] text-[#181C19] focus:border-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="banner-type-select"
                  className="block text-[12.5px] font-medium text-[#181C19]"
                >
                  Banner Type
                </label>
                <select
                  id="banner-type-select"
                  value={type}
                  onChange={(e) => setType(e.target.value as BannerType)}
                  className="mt-1.5 h-9 w-full cursor-pointer rounded-lg border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] px-3 text-[13px] text-[#181C19] focus:border-[#576A5A] focus:outline-none"
                >
                  {BANNER_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="banner-placement-select"
                  className="block text-[12.5px] font-medium text-[#181C19]"
                >
                  Display Placement
                </label>
                <select
                  id="banner-placement-select"
                  value={placement}
                  onChange={(e) =>
                    setPlacement(e.target.value as BannerPlacement)
                  }
                  className="mt-1.5 h-9 w-full cursor-pointer rounded-lg border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] px-3 text-[13px] text-[#181C19] focus:border-[#576A5A] focus:outline-none"
                >
                  {BANNER_PLACEMENTS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="banner-start-date"
                  className="block text-[12.5px] font-medium text-[#181C19]"
                >
                  Start Date (optional)
                </label>
                <input
                  id="banner-start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] px-3 text-[13px] text-[#181C19] tabular-nums focus:border-[#576A5A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="banner-end-date"
                  className="block text-[12.5px] font-medium text-[#181C19]"
                >
                  End Date (optional)
                </label>
                <input
                  id="banner-end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] px-3 text-[13px] text-[#181C19] tabular-nums focus:border-[#576A5A] focus:outline-none"
                />
              </div>
            </div>

            {/* Active / Inactive Toggle */}
            <div className="flex items-center justify-between rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-3.5 py-2.5">
              <div>
                <p className="text-[13px] font-medium text-[#181C19]">
                  Banner Active State
                </p>
                <p className="text-[11.5px] text-[#778078]">
                  Toggle whether the banner is marked active locally.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isActive}
                onClick={() => setIsActive((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                  isActive
                    ? 'border-[#576A5A] bg-[#576A5A]'
                    : 'border-[rgba(24,28,25,0.18)] bg-[#FFFFFF]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full transition-transform duration-200 ${
                    isActive
                      ? 'translate-x-5 bg-[#FFFFFF]'
                      : 'translate-x-1 bg-[#778078]'
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[rgba(24,28,25,0.08)] pt-4">
              {!banner && (
                <MavlyButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsCreating(false)}
                >
                  Cancel
                </MavlyButton>
              )}
              <MavlyButton type="submit" variant="primary" size="sm">
                <span>{banner ? 'Save Changes' : 'Create Banner'}</span>
              </MavlyButton>
            </div>
          </form>

          {/* D. Live Banner Preview */}
          <section
            aria-label="Live banner preview"
            className="flex flex-col justify-between rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[rgba(24,28,25,0.08)] pb-3.5">
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[#181C19]">
                    Live Banner Preview
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#778078]">
                    Updates immediately · Target: {placement}
                  </p>
                </div>
                <span className="text-[11.5px] font-medium text-[#576A5A]">
                  {isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-4">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                  Surface Preview ({placement})
                </p>

                <motion.div
                  key={`${type}-${isActive}`}
                  initial={shouldReduceMotion ? false : { opacity: 0.7 }}
                  animate={{ opacity: isActive ? 1 : 0.65 }}
                  transition={{ duration: 0.2, ease: easeMinimal }}
                  className={`rounded-xl border p-4 transition-colors duration-200 ${previewToneClasses.container}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${previewToneClasses.iconWrap}`}
                    >
                      <PreviewIcon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.06em] ${previewToneClasses.badge}`}
                        >
                          {type}
                        </span>
                        {!isActive && (
                          <span className="text-[11px] text-[#778078]">
                            · Currently inactive
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[14px] font-semibold leading-[1.3] text-[#181C19]">
                        {heading.trim() || 'Banner Heading'}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.5] text-[#424A43]">
                        {message.trim() ||
                          'Your banner message will appear here.'}
                      </p>
                      {(startDate || endDate) && (
                        <p className="mt-2 text-[11.5px] text-[#778078] tabular-nums">
                          Schedule: {startDate || 'Immediate'} →{' '}
                          {endDate || 'Ongoing'}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <p className="mt-4 text-[12px] leading-[1.5] text-[#778078]">
              Frontend prototype preview only. Public homepage and user
              dashboard surfaces are not modified in this mode.
            </p>
          </section>
        </div>
      )}

      <ConfirmationDialog
        open={confirmRemoveOpen}
        title="Remove Maintenance Banner?"
        description="This removes the current banner draft from the local Platform Controls panel and records the removal in the local Activity Log."
        confirmLabel="Remove Banner"
        tone="danger"
        demoNotice="Frontend demo action only — removes only the local banner draft."
        onCancel={() => setConfirmRemoveOpen(false)}
        onConfirm={() => {
          setConfirmRemoveOpen(false);
          onRemoveBanner();
          setStatusFeedback('Banner removed from local demo controls.');
        }}
      />
    </div>
  );
};
