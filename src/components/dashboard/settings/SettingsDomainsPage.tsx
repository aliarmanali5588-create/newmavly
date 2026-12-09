import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Eye, Globe, Info, Plus, Trash2, X } from 'lucide-react';
import { MavlyButton } from '../../MavlyButton';
import {
  INITIAL_DEMO_SUBDOMAINS,
  INITIAL_DEMO_WEBSITES,
  type DemoDomainEntry,
} from '../dashboardData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export const SettingsDomainsPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [customDomains, setCustomDomains] = useState<DemoDomainEntry[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [domainInput, setDomainInput] = useState('');
  const [selectedProject, setSelectedProject] = useState(
    INITIAL_DEMO_WEBSITES[0]?.name ?? 'Studio Horizon'
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [previewNotice, setPreviewNotice] = useState<string | null>(null);
  const [activeDetails, setActiveDetails] = useState<DemoDomainEntry | null>(
    null
  );

  const handleAddCustomDomain = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = domainInput
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '');

    if (!normalized || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(normalized)) {
      setFormError('Enter a valid domain name such as studio.com or app.co.');
      return;
    }

    if (normalized.endsWith('.mavly.xyz')) {
      setFormError(
        'Mavly subdomains are managed automatically under the Mavly Subdomains category.'
      );
      return;
    }

    const exists = customDomains.some((d) => d.domain === normalized);
    if (exists) {
      setFormError('This domain is already listed in your local preview.');
      return;
    }

    const nextEntry: DemoDomainEntry = {
      id: `custom-preview-${Date.now()}`,
      domain: normalized,
      projectName: selectedProject,
      type: 'Custom Domain',
      statusLabel: 'Preview only · Not connected',
      isLocalPreview: true,
    };

    setCustomDomains((prev) => [nextEntry, ...prev]);
    setDomainInput('');
    setFormError(null);
    setShowAddForm(false);
    setPreviewNotice(
      `Added ${normalized} to your local preview list. DNS verification, SSL provisioning, and domain connection require backend hosting integration and have not been applied.`
    );
  };

  const handleRemovePreviewDomain = (id: string) => {
    setCustomDomains((prev) => prev.filter((item) => item.id !== id));
    if (activeDetails?.id === id) {
      setActiveDetails(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[25px]">
            Domains
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[var(--color-text-secondary)]">
            Manage website addresses and explore domain connection options.
          </p>
        </div>

        <MavlyButton
          variant="primary"
          size="md"
          onClick={() => {
            setShowAddForm((prev) => !prev);
            setFormError(null);
          }}
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>Connect Custom Domain</span>
        </MavlyButton>
      </div>

      {/* Honest Frontend Preview Notice */}
      {previewNotice && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[13px] leading-[1.55] text-[var(--color-text-secondary)]"
        >
          <div className="flex items-start gap-2.5">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
              strokeWidth={1.85}
            />
            <span>{previewNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setPreviewNotice(null)}
            aria-label="Dismiss notice"
            className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Connect / Add Custom Domain Form (Frontend Preview Only) */}
      <AnimatePresence>
        {showAddForm && (
          <motion.section
            aria-labelledby="add-domain-heading"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: easeMinimal }}
            className="rounded-2xl border border-[var(--color-accent)]/45 bg-[var(--color-surface)] p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-divider)] pb-4">
              <div>
                <h2
                  id="add-domain-heading"
                  className="text-[15.5px] font-semibold text-[var(--color-text-primary)]"
                >
                  Add Domain (Frontend Preview)
                </h2>
                <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                  Preview how a custom domain maps to a project. No DNS changes
                  or live connection will occur.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                aria-label="Close add domain panel"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleAddCustomDomain}
              className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_220px_auto] sm:items-end"
            >
              <div>
                <label
                  htmlFor="custom-domain-input"
                  className="block text-[12.5px] font-medium text-[var(--color-text-primary)]"
                >
                  Domain name
                </label>
                <input
                  id="custom-domain-input"
                  type="text"
                  value={domainInput}
                  onChange={(e) => {
                    setDomainInput(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="example.com"
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 text-[13.5px] text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-domain-project"
                  className="block text-[12.5px] font-medium text-[var(--color-text-primary)]"
                >
                  Associated project
                </label>
                <select
                  id="custom-domain-project"
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-[13.5px] text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                >
                  {INITIAL_DEMO_WEBSITES.map((site) => (
                    <option key={site.id} value={site.name}>
                      {site.name}
                    </option>
                  ))}
                </select>
              </div>

              <MavlyButton type="submit" variant="primary" size="md">
                Add Domain
              </MavlyButton>
            </form>

            {formError && (
              <p
                role="alert"
                className="mt-3 text-[12.5px] font-medium text-[var(--color-accent)]"
              >
                {formError}
              </p>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Category 1: Mavly Subdomains */}
      <motion.section
        aria-labelledby="mavly-subdomains-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: easeMinimal }}
        className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6">
          <div>
            <h2
              id="mavly-subdomains-heading"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
            >
              Mavly Subdomains
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
              Illustrative addresses using the{' '}
              <span className="font-medium text-[var(--color-text-secondary)]">
                your-project.mavly.xyz
              </span>{' '}
              format (sample demo data).
            </p>
          </div>
          <span className="rounded-md bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
            Sample data
          </span>
        </div>

        <div className="divide-y divide-[var(--color-divider)]">
          {INITIAL_DEMO_SUBDOMAINS.map((entry) => (
            <div
              key={entry.id}
              className="flex flex-col justify-between gap-3 px-4 py-4 transition-colors duration-150 hover:bg-[var(--color-surface-hover)] sm:flex-row sm:items-center sm:px-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Globe
                    className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    strokeWidth={1.8}
                  />
                  <span className="truncate text-[14px] font-semibold text-[var(--color-text-primary)]">
                    {entry.domain}
                  </span>
                  <span className="rounded-md border border-[var(--color-divider)] bg-[var(--color-background)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                    {entry.statusLabel}
                  </span>
                </div>
                <p className="mt-1 pl-0 text-[12.5px] text-[var(--color-text-muted)] min-[360px]:pl-6">
                  Project:{' '}
                  <span className="text-[var(--color-text-secondary)]">{entry.projectName}</span> ·{' '}
                  {entry.type}
                </p>
              </div>

              <div className="pl-0 min-[360px]:pl-6 sm:pl-0">
                <MavlyButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveDetails(entry)}
                >
                  <Eye className="h-3.5 w-3.5" strokeWidth={1.85} />
                  <span>View Domain Details</span>
                </MavlyButton>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Category 2: Custom Domains */}
      <motion.section
        aria-labelledby="custom-domains-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, delay: 0.05, ease: easeMinimal }}
        className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6">
          <div>
            <h2
              id="custom-domains-heading"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
            >
              Custom Domains
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
              External domain connections require hosting and DNS integration.
            </p>
          </div>
          <span className="rounded-md border border-[var(--color-divider)] bg-[var(--color-background)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
            Frontend preview
          </span>
        </div>

        {customDomains.length === 0 ? (
          <div className="px-4 py-11 text-center sm:px-6">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-accent)]">
              <Globe className="h-4 w-4" strokeWidth={1.8} />
            </div>
            <h3 className="mt-3.5 text-[14.5px] font-semibold text-[var(--color-text-primary)]">
              No custom domains connected.
            </h3>
            <p className="mx-auto mt-1 max-w-[420px] text-[13px] leading-[1.55] text-[var(--color-text-muted)]">
              Use &ldquo;Connect Custom Domain&rdquo; to preview adding your own
              domain. DNS verification and SSL provisioning are not active yet.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-divider)]">
            {customDomains.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col justify-between gap-3 px-4 py-4 transition-colors duration-150 hover:bg-[var(--color-surface-hover)] sm:flex-row sm:items-center sm:px-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Globe
                      className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                      strokeWidth={1.8}
                    />
                    <span className="truncate text-[14px] font-semibold text-[var(--color-text-primary)]">
                      {entry.domain}
                    </span>
                    <span className="rounded-md bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
                      {entry.statusLabel}
                    </span>
                  </div>
                  <p className="mt-1 pl-0 text-[12.5px] text-[var(--color-text-muted)] min-[360px]:pl-6">
                    Project:{' '}
                    <span className="text-[var(--color-text-secondary)]">{entry.projectName}</span>{' '}
                    · {entry.type}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pl-0 min-[360px]:pl-6 sm:pl-0">
                  <MavlyButton
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setActiveDetails(entry)}
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={1.85} />
                    <span>View Domain Details</span>
                  </MavlyButton>
                  <button
                    type="button"
                    onClick={() => handleRemovePreviewDomain(entry.id)}
                    aria-label={`Remove ${entry.domain} from preview`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)]/45 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.section>

      {/* View Domain Details Modal */}
      <AnimatePresence>
        {activeDetails && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="domain-details-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.16, ease: easeMinimal }}
              onClick={() => setActiveDetails(null)}
              className="fixed inset-0 bg-[var(--color-scrim)]"
            />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              className="relative z-10 max-h-[85dvh] w-full max-w-[480px] overflow-y-auto overscroll-y-contain rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-5 shadow-[var(--color-shadow-popover)] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[var(--color-divider)] pb-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--color-accent)]">
                    DOMAIN DETAILS PREVIEW
                  </p>
                  <h2
                    id="domain-details-modal-title"
                    className="mt-1 break-all text-[17px] font-semibold text-[var(--color-text-primary)]"
                  >
                    {activeDetails.domain}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveDetails(null)}
                  aria-label="Close domain details"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <dl className="mt-4 space-y-3 text-[13.5px]">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <dt className="text-[var(--color-text-muted)]">Associated project</dt>
                  <dd className="font-medium text-[var(--color-text-primary)]">
                    {activeDetails.projectName}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <dt className="text-[var(--color-text-muted)]">Domain type</dt>
                  <dd className="font-medium text-[var(--color-text-primary)]">
                    {activeDetails.type}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <dt className="text-[var(--color-text-muted)]">Status</dt>
                  <dd className="rounded-md bg-[var(--color-accent-tint)] px-2 py-0.5 text-[12px] font-medium text-[var(--color-accent)]">
                    {activeDetails.statusLabel}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 rounded-xl border border-[var(--color-divider)] bg-[var(--color-background)] p-3.5 text-[12.5px] leading-[1.55] text-[var(--color-text-secondary)]">
                Frontend preview only. DNS routing, live domain verification,
                and SSL certificate provisioning are not connected in Phase 2.
              </p>

              <div className="mt-5 flex justify-end">
                <MavlyButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveDetails(null)}
                >
                  Close
                </MavlyButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
