import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Share2, UserPlus } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';
import { DEMO_REFERRAL_PREVIEW_URL } from './dashboardData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const REFERRAL_STAGES = [
  {
    step: '01',
    title: 'Share your link',
    description:
      'Send your personal Mavly invitation link to designers, founders, or teammates.',
  },
  {
    step: '02',
    title: 'Your friend joins Mavly',
    description:
      'They create an account and start describing websites with the prompt composer.',
  },
  {
    step: '03',
    title: 'Track referral activity',
    description:
      'Review invitation status and referral activity once tracking is connected.',
  },
] as const;

export const DashboardInvitePage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const markCopied = (note?: string) => {
    setCopied(true);
    setShareFeedback(note ?? 'Preview link copied to clipboard.');
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setShareFeedback(null);
      timerRef.current = null;
    }, 2600);
  };

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(DEMO_REFERRAL_PREVIEW_URL);
      }
      markCopied('Preview link copied to clipboard.');
    } catch {
      markCopied('Preview link selected — copy directly from the field.');
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Mavly — Turn your ideas into websites',
          text: 'Build structured websites from natural language prompts with Mavly.',
          url: DEMO_REFERRAL_PREVIEW_URL,
        });
        setShareFeedback('Share sheet opened for preview link.');
        return;
      } catch {
        // Fall through to copy feedback if user cancels or share fails
      }
    }
    await handleCopyLink();
  };

  const supportsWebShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 pb-14 pt-6 sm:px-8 sm:pb-16 sm:pt-10">
      {/* Page Introduction */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.32, ease: easeMinimal }}
        className="border-b border-[var(--color-divider)] pb-6"
      >
        <p className="text-[11.5px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)]">
          REFERRAL PREVIEW
        </p>
        <h1 className="mt-2 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-[28px]">
          Invite friends. Grow with Mavly.
        </h1>
        <p className="mt-1.5 text-[14.5px] text-[var(--color-text-secondary)]">
          Share Mavly with others and help more people turn their ideas into
          websites.
        </p>
      </motion.div>

      {/* A. Referral Link Area */}
      <motion.section
        aria-labelledby="referral-link-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.34, delay: 0.05, ease: easeMinimal }}
        className="mt-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="referral-link-heading"
                className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
              >
                Your Preview Referral Link
              </h2>
              <span className="rounded-md bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
                Preview link
              </span>
            </div>
            <p className="mt-1 text-[13.5px] text-[var(--color-text-muted)]">
              Referral tracking is not yet active in this frontend-only phase.
              The URL below is a demonstration preview link.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label htmlFor="demo-referral-url" className="sr-only">
              Preview referral link
            </label>
            <input
              id="demo-referral-url"
              type="text"
              readOnly
              value={DEMO_REFERRAL_PREVIEW_URL}
              onFocus={(e) => e.currentTarget.select()}
              className="h-11 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-background)] px-4 text-[14px] font-medium text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <MavlyButton variant="primary" size="md" onClick={handleCopyLink}>
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.85} />
                  <span>Copy Link</span>
                </>
              )}
            </MavlyButton>

            {supportsWebShare && (
              <MavlyButton variant="secondary" size="md" onClick={handleShare}>
                <Share2 className="h-4 w-4" strokeWidth={1.85} />
                <span>Share</span>
              </MavlyButton>
            )}
          </div>
        </div>

        {shareFeedback && (
          <p
            role="status"
            className="mt-3 text-[12.5px] font-medium text-[var(--color-accent)]"
          >
            {shareFeedback} (Demonstration link only)
          </p>
        )}
      </motion.section>

      {/* B. Referral Process */}
      <motion.section
        aria-labelledby="referral-process-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.34, delay: 0.09, ease: easeMinimal }}
        className="mt-7"
      >
        <h2
          id="referral-process-heading"
          className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
        >
          How invitations work
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {REFERRAL_STAGES.map((item, idx) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold tracking-[0.06em] text-[var(--color-accent)] tabular-nums">
                  {item.step}
                </span>
                {idx < REFERRAL_STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-px w-8 bg-[var(--color-border-strong)] md:block"
                  />
                )}
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-[var(--color-text-primary)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--color-text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* C. Referral Activity */}
      <motion.section
        aria-labelledby="referral-activity-heading"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.34, delay: 0.13, ease: easeMinimal }}
        className="mt-7 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] px-4 py-4 sm:px-6">
          <h2
            id="referral-activity-heading"
            className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
          >
            Referral Activity
          </h2>
          <span className="text-[12px] text-[var(--color-text-muted)]">
            Backend tracking unavailable
          </span>
        </div>

        <div className="px-6 py-12 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-accent)]">
            <UserPlus className="h-4 w-4" strokeWidth={1.8} />
          </div>
          <h3 className="mt-3.5 text-[15px] font-semibold text-[var(--color-text-primary)]">
            No referral activity yet.
          </h3>
          <p className="mx-auto mt-1 max-w-[400px] text-[13.5px] leading-[1.55] text-[var(--color-text-muted)]">
            Invited friends and referral activity will appear here once the
            referral system is connected.
          </p>
        </div>
      </motion.section>
    </div>
  );
};
