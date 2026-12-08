import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertTriangle, X } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface ConfirmationDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: 'neutral' | 'warning' | 'danger';
  demoNotice?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  tone = 'neutral',
  demoNotice = 'Frontend demo action only — updates local UI state and records a local Activity Log entry.',
  onConfirm,
  onCancel,
}) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16, ease: easeMinimal }}
            onClick={onCancel}
            className="fixed inset-0 bg-[#181C19]/35"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            className="relative z-10 w-full max-w-[440px] rounded-xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-6 shadow-[0_18px_40px_-20px_rgba(24,28,25,0.22)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                {tone !== 'neutral' && (
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                      tone === 'danger'
                        ? 'border-[#DC2626]/20 bg-[#DC2626]/5 text-[#DC2626]'
                        : 'border-[#D97706]/25 bg-[#D97706]/5 text-[#B45309]'
                    }`}
                  >
                    <AlertTriangle className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                )}
                <div>
                  <h2
                    id="admin-confirm-title"
                    className="text-[16px] font-semibold tracking-[-0.015em] text-[#181C19]"
                  >
                    {title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#424A43]">
                    {description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onCancel}
                aria-label="Close confirmation dialog"
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#FAFAF8] hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <X className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </div>

            <p className="mt-4 rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-3 py-2 text-[12px] leading-[1.45] text-[#778078]">
              {demoNotice}
            </p>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <MavlyButton variant="secondary" size="sm" onClick={onCancel}>
                {cancelLabel}
              </MavlyButton>
              {tone === 'danger' ? (
                <button
                  type="button"
                  onClick={onConfirm}
                  className="inline-flex h-[36px] cursor-pointer items-center justify-center rounded-lg border border-[#B91C1C] bg-[#B91C1C] px-3.5 text-[13px] font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#991B1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]/40"
                >
                  {confirmLabel}
                </button>
              ) : (
                <MavlyButton variant="primary" size="sm" onClick={onConfirm}>
                  {confirmLabel}
                </MavlyButton>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
