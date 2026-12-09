import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Globe, Info, Plus, Trash2, X } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import type { WorkspaceDomainDraft } from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface WorkspaceDomainsViewProps {
  domains: WorkspaceDomainDraft[];
  onAddDomainDraft: (domain: string, target: 'project' | 'account') => void;
  onRemoveDomainDraft: (id: string) => void;
}

export const WorkspaceDomainsView: React.FC<WorkspaceDomainsViewProps> = ({
  domains,
  onAddDomainDraft,
  onRemoveDomainDraft,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [connectOpen, setConnectOpen] = useState(false);
  const [connectTarget, setConnectTarget] = useState<'project' | 'account'>(
    'project'
  );
  const [domainInput, setDomainInput] = useState('');
  const [domainError, setDomainError] = useState<string | null>(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);

  const projectDomains = domains.filter((d) => d.target === 'project');
  const accountDomains = domains.filter((d) => d.target === 'account');

  const openConnectPanel = (target: 'project' | 'account') => {
    setConnectTarget(target);
    setDomainError(null);
    setConnectOpen(true);
    setBuyModalOpen(false);
  };

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = domainInput
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '');

    if (
      !cleaned ||
      !/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(
        cleaned
      )
    ) {
      setDomainError('Enter a valid domain name such as studio.example.com.');
      return;
    }

    if (domains.some((d) => d.domain === cleaned)) {
      setDomainError('This domain is already in your local draft list.');
      return;
    }

    onAddDomainDraft(cleaned, connectTarget);
    setDomainInput('');
    setDomainError(null);
    setConnectOpen(false);
  };

  return (
    <div className="mx-auto max-w-[820px] space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Domains
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Publish your project to a custom domain.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <MavlyButton
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => openConnectPanel('project')}
          >
            Connect Domain
          </MavlyButton>
          <MavlyButton
            type="button"
            variant="primary"
            size="sm"
            onClick={() => {
              setBuyModalOpen(true);
              setConnectOpen(false);
            }}
          >
            Buy Domain
          </MavlyButton>
        </div>
      </div>

      {/* Frontend-only Connect Domain Drawer/Panel */}
      <AnimatePresence>
        {connectOpen && (
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            aria-label="Connect custom domain"
            className="rounded-2xl border border-[var(--color-accent)]/45 bg-[var(--color-surface-elevated)] p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--color-text-primary)]">
                  Connect Custom Domain
                </h2>
                <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
                  Save a custom domain draft for this project preview. Live DNS
                  verification and SSL provisioning require future hosting
                  integration.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConnectOpen(false)}
                aria-label="Close connect domain panel"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleConnectSubmit}
              className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"
            >
              <div className="flex-1">
                <label
                  htmlFor="workspace-domain-input"
                  className="block text-[12px] font-medium text-[var(--color-text-secondary)]"
                >
                  Domain Name
                </label>
                <input
                  id="workspace-domain-input"
                  type="text"
                  value={domainInput}
                  onChange={(e) => {
                    setDomainInput(e.target.value);
                    setDomainError(null);
                  }}
                  placeholder="www.yourbusiness.com"
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-3.5 text-[13.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface-elevated)] focus:outline-none"
                />
              </div>

              <div className="sm:w-[170px]">
                <label
                  htmlFor="workspace-domain-target"
                  className="block text-[12px] font-medium text-[var(--color-text-secondary)]"
                >
                  Add To
                </label>
                <select
                  id="workspace-domain-target"
                  value={connectTarget}
                  onChange={(e) =>
                    setConnectTarget(e.target.value as 'project' | 'account')
                  }
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-3 text-[13px] text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface-elevated)] focus:outline-none"
                >
                  <option value="project">Project Domains</option>
                  <option value="account">My Domains</option>
                </select>
              </div>

              <MavlyButton type="submit" variant="primary" size="md">
                <Plus className="h-3.5 w-3.5" />
                <span>Save Draft</span>
              </MavlyButton>
            </form>

            {domainError && (
              <p className="mt-2.5 text-[12px] font-medium text-[var(--color-danger)]">
                {domainError}
              </p>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Buy Domain Explanatory Modal */}
      <AnimatePresence>
        {buyModalOpen && (
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            role="dialog"
            aria-label="Custom domain registration notice"
            className="rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-tint)] text-[var(--color-accent)]">
                  <Info className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--color-text-primary)]">
                    Domain Registration Preview
                  </h2>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[var(--color-text-secondary)]">
                    Direct domain purchasing, registrar search, and billing
                    checkout are not connected in this frontend workspace
                    prototype. You can record a local domain draft via Connect
                    Domain to plan your site configuration.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBuyModalOpen(false)}
                aria-label="Close notice"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <MavlyButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setBuyModalOpen(false)}
              >
                Close
              </MavlyButton>
              <MavlyButton
                type="button"
                variant="primary"
                size="sm"
                onClick={() => openConnectPanel('project')}
              >
                Add Local Domain Draft
              </MavlyButton>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Section 1: Project Domains */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-divider)] pb-4">
          <h2 className="text-[15.5px] font-semibold text-[var(--color-text-primary)]">
            Project Domains
          </h2>
          {projectDomains.length > 0 && (
            <button
              type="button"
              onClick={() => openConnectPanel('project')}
              className="cursor-pointer text-[12.5px] font-medium text-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
            >
              + Add Draft
            </button>
          )}
        </div>

        {projectDomains.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)]">
              <Globe className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <p className="mt-3.5 text-[14px] font-medium text-[var(--color-text-primary)]">
              No domains connected to this project
            </p>
            <p className="mt-1 max-w-[360px] text-[12.5px] text-[var(--color-text-muted)]">
              Connect an existing custom domain or plan your project address
              before publishing.
            </p>
            <div className="mt-4">
              <MavlyButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => openConnectPanel('project')}
              >
                Get Custom Domain
              </MavlyButton>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-divider)] pt-2">
            {projectDomains.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="break-all text-[14px] font-medium text-[var(--color-text-primary)]">
                    {item.domain}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                    {item.statusLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveDomainDraft(item.id)}
                  aria-label={`Remove ${item.domain}`}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 text-[12px] text-[var(--color-text-muted)] hover:border-[var(--color-danger)]/40 hover:text-[var(--color-danger)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: My Domains */}
      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-divider)] pb-4">
          <h2 className="text-[15.5px] font-semibold text-[var(--color-text-primary)]">
            My Domains
          </h2>
          {accountDomains.length > 0 && (
            <button
              type="button"
              onClick={() => openConnectPanel('account')}
              className="cursor-pointer text-[12.5px] font-medium text-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
            >
              + Add Draft
            </button>
          )}
        </div>

        {accountDomains.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)]">
              <Globe className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <p className="mt-3.5 text-[14px] font-medium text-[var(--color-text-primary)]">
              No domains saved in your account preview
            </p>
            <p className="mt-1 max-w-[360px] text-[12.5px] text-[var(--color-text-muted)]">
              Domains reserved or drafted for your Mavly projects will appear
              here.
            </p>
            <div className="mt-4">
              <MavlyButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => openConnectPanel('account')}
              >
                Get Custom Domain
              </MavlyButton>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-divider)] pt-2">
            {accountDomains.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="break-all text-[14px] font-medium text-[var(--color-text-primary)]">
                    {item.domain}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                    {item.statusLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveDomainDraft(item.id)}
                  aria-label={`Remove ${item.domain}`}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 text-[12px] text-[var(--color-text-muted)] hover:border-[var(--color-danger)]/40 hover:text-[var(--color-danger)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
