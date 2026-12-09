import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Box, Check, Info, X } from 'lucide-react';
import {
  ComposerBottomToolbar,
  ComposerStatusBars,
  FixedComposerTextarea,
  useComposerAttachments,
  useComposerVoiceInput,
} from '../ComposerControls';
import { HomeBannerBackground } from '../Hero';
import {
  BLUR_RESUME_DELAY_MS,
  TypewriterPlaceholder,
} from '../IdeaComposer';
import { getAllTemplates } from '../../../templates/registry';
import type { LazyTemplateEntry } from '../../../templates/types';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface DashboardHomePageProps {
  onOpenWorkspace?: (prompt?: string) => void;
  onNavigateToTemplates?: () => void;
  onSelectTemplate?: (templateId: string) => void;
}

export const DashboardHomePage: React.FC<DashboardHomePageProps> = ({
  onOpenWorkspace,
  onNavigateToTemplates,
  onSelectTemplate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const heroComposerRef = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const blurDelayTimerRef = useRef<number | null>(null);
  const isComposerInView = useInView(heroComposerRef, { amount: 0.15 });
  const [prompt, setPrompt] = useState('');

  const [isFocused, setIsFocused] = useState(false);
  const [isBlurCooldown, setIsBlurCooldown] = useState(false);
  const [is3DMode, setIs3DMode] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] =
    useState<string | null>(null);
  const [submissionNotice, setSubmissionNotice] = useState<{
    message: string;
    is3DModeRequest?: boolean;
    attachmentNames?: string[];
  } | null>(null);

  const {
    attachments,
    attachmentError,
    setAttachmentError,
    addFiles,
    removeAttachment,
  } = useComposerAttachments();

  const handleAppendTranscript = useCallback((chunk: string) => {
    setPrompt((prev) => {
      const separator = prev.length > 0 && !/\s$/.test(prev) ? ' ' : '';
      return `${prev}${separator}${chunk}`;
    });
    setSubmissionNotice(null);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  }, []);

  const {
    isListening,
    voiceMessage,
    setVoiceMessage,
    toggleListening,
    stopListening,
  } = useComposerVoiceInput(handleAppendTranscript);

  useEffect(() => {
    return () => {
      if (blurDelayTimerRef.current !== null) {
        window.clearTimeout(blurDelayTimerRef.current);
      }
    };
  }, []);

  const homeTemplates = useMemo(() => {
    return getAllTemplates().slice(0, 4);
  }, []);

  const selectedTemplate =
    homeTemplates.find((t) => t.id === selectedTemplateId) ?? null;

  const canSubmit =
    prompt.trim().length > 0 ||
    selectedTemplate !== null ||
    attachments.length > 0;

  const handleToggleTemplate = (id: string) => {
    setSelectedTemplateId((prev) => (prev === id ? null : id));
    setSubmissionNotice(null);
  };

  const handleBuildSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!canSubmit) {
      setSubmissionNotice({
        message:
          'Enter a brief description, attach a reference file, or pick a template below.',
      });
      textareaRef.current?.focus();
      return;
    }

    if (isListening) {
      stopListening();
    }

    const attachmentNames = attachments.map((a) => a.name);
    const contextNote = selectedTemplate
      ? ` with the ${selectedTemplate.name} starting point`
      : '';

    if (is3DMode) {
      setSubmissionNotice({
        message: `3D Mode generation request captured${contextNote}. Live 3D website rendering is not connected yet — your prompt and attachments are preserved in frontend state.`,
        is3DModeRequest: true,
        attachmentNames,
      });
      return;
    }

    setSubmissionNotice({
      message: `Prompt preview recorded${contextNote}. Opening workspace...`,
    });

    if (onOpenWorkspace) {
      onOpenWorkspace(prompt);
    }
  };

  const handleTextareaKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBuildSubmit();
    }
  };

  const handleTextareaFocus = () => {
    if (blurDelayTimerRef.current !== null) {
      window.clearTimeout(blurDelayTimerRef.current);
      blurDelayTimerRef.current = null;
    }
    setIsBlurCooldown(false);
    setIsFocused(true);
  };

  const handleTextareaBlur = () => {
    setIsFocused(false);
    if (blurDelayTimerRef.current !== null) {
      window.clearTimeout(blurDelayTimerRef.current);
      blurDelayTimerRef.current = null;
    }
    if (prompt.length === 0) {
      setIsBlurCooldown(true);
      blurDelayTimerRef.current = window.setTimeout(() => {
        blurDelayTimerRef.current = null;
        setIsBlurCooldown(false);
      }, BLUR_RESUME_DELAY_MS);
    }
  };

  const showPlaceholderOverlay = !isFocused && prompt.length === 0;
  const isPlaceholderAnimating =
    showPlaceholderOverlay && !isBlurCooldown && isComposerInView;

  return (
    <div className="relative flex-1 w-full bg-[#FAFAF8]">
      {/* Full-bleed continuous HomeBanner background across Dashboard Home main area */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-[64px] z-0 h-[calc(100svh-64px)] w-full overflow-hidden"
      >
        <HomeBannerBackground />
      </div>

      <div className="relative z-10 -mt-[calc(100svh-64px)] mx-auto w-full max-w-[1120px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        {/* A. Home Hero Content directly over full-bleed background (no outer card) */}
        <motion.section
          aria-labelledby="dashboard-home-heading"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: easeMinimal }}
        >
          <div className="mx-auto max-w-[740px]">
            <div className="text-center">
              <h1
                id="dashboard-home-heading"
                className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#181C19]"
              >
                Build Interactive Websites.
              </h1>
              <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#424A43] sm:text-[16.5px]">
                Turn your ideas into websites with Mavly.
              </p>
            </div>

            {/* B. Main Website Prompt Composer */}
            <form
              ref={heroComposerRef}
              onSubmit={handleBuildSubmit}
              className="mt-7 rounded-2xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] p-4 shadow-[0_8px_28px_-20px_rgba(24,28,25,0.10)] transition-colors duration-150 focus-within:border-[#576A5A] sm:p-5"
            >
              {(selectedTemplate || prompt.length > 0) && (
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#778078]">
                  {selectedTemplate ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#576A5A]">
                      <span>Template: {selectedTemplate.name}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedTemplateId(null)}
                        aria-label={`Clear ${selectedTemplate.name} template selection`}
                        className="inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded text-[#778078] transition-colors hover:bg-[#DEE5DD]/60 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ) : (
                    <span />
                  )}

                  {prompt.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setPrompt('');
                        setSubmissionNotice(null);
                        textareaRef.current?.focus();
                      }}
                      className="cursor-pointer font-medium text-[#778078] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                    >
                      Clear text
                    </button>
                  )}
                </div>
              )}

              <ComposerStatusBars
                attachments={attachments}
                onRemoveAttachment={removeAttachment}
                attachmentError={attachmentError}
                onDismissAttachmentError={() => setAttachmentError(null)}
                isListening={isListening}
                onStopListening={stopListening}
                voiceMessage={voiceMessage}
                onDismissVoiceMessage={() => setVoiceMessage(null)}
              />

              <label htmlFor="dashboard-prompt-input" className="sr-only">
                Describe the website you want to build
              </label>
              <div className="relative text-left">
                <TypewriterPlaceholder
                  visible={showPlaceholderOverlay}
                  isAnimating={isPlaceholderAnimating}
                  textClassName="text-[15px] leading-[1.6]"
                />
                <FixedComposerTextarea
                  ref={textareaRef}
                  sizeVariant="dashboard"
                  id="dashboard-prompt-input"
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value);
                    if (submissionNotice) setSubmissionNotice(null);
                  }}
                  onFocus={handleTextareaFocus}
                  onBlur={handleTextareaBlur}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder=""
                  className="bg-transparent p-0 text-left text-[15px] leading-[1.6] text-[#181C19] focus:outline-none"
                />
              </div>

              <ComposerBottomToolbar
                onFilesSelected={(files) => {
                  addFiles(files);
                  setSubmissionNotice(null);
                  textareaRef.current?.focus();
                }}
                isListening={isListening}
                onToggleListening={toggleListening}
                is3DMode={is3DMode}
                onToggle3DMode={() => setIs3DMode((prev) => !prev)}
                canSubmit={canSubmit}
                submitLabel="Build website"
              />
            </form>

            {/* Restrained Informational / 3D Mode Request Notice */}
            <AnimatePresence>
              {submissionNotice && (
                <motion.div
                  role="status"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2, ease: easeMinimal }}
                  className="mt-3 flex flex-col gap-2.5 rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-4 py-3 text-[13px] leading-[1.5] text-[#424A43]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#576A5A]"
                        strokeWidth={1.85}
                      />
                      <div>
                        {submissionNotice.is3DModeRequest && (
                          <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-[#576A5A]/35 bg-[#DEE5DD] px-2.5 py-0.5 text-[11px] font-medium text-[#576A5A]">
                            <Box className="h-3 w-3" strokeWidth={1.85} />
                            <span>3D Mode Selected</span>
                          </span>
                        )}
                        <p>{submissionNotice.message}</p>
                        {submissionNotice.attachmentNames &&
                          submissionNotice.attachmentNames.length > 0 && (
                            <p className="mt-1 text-[12px] text-[#778078]">
                              Attachments:{' '}
                              {submissionNotice.attachmentNames.join(', ')}
                            </p>
                          )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmissionNotice(null)}
                      aria-label="Dismiss message"
                      className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded text-[#778078] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {submissionNotice.is3DModeRequest && onOpenWorkspace && (
                    <div className="flex justify-end border-t border-[rgba(24,28,25,0.08)] pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenWorkspace(prompt)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-medium text-[#576A5A] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                      >
                        <span>Continue to Project Workspace</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* C. Template Selection Gallery */}
        <section aria-labelledby="dashboard-templates-heading" className="mt-12 sm:mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="dashboard-templates-heading"
                className="text-[19px] font-semibold tracking-[-0.02em] text-[#181C19] sm:text-[21px]"
              >
                Pick a template to start from
              </h2>
              <p className="mt-1 text-[14px] text-[#778078]">
                Choose a starting point for your next website.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {selectedTemplate && (
                <button
                  type="button"
                  onClick={() => setSelectedTemplateId(null)}
                  className="cursor-pointer text-[13px] font-medium text-[#576A5A] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                >
                  Clear selection
                </button>
              )}
              {onNavigateToTemplates && (
                <button
                  type="button"
                  onClick={onNavigateToTemplates}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium text-[#576A5A] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                >
                  <span>All Templates</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeTemplates.map((template: LazyTemplateEntry, index: number) => {
              const isSelected = selectedTemplateId === template.id;

              return (
                <motion.article
                  key={template.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={`Preview ${template.name} template`}
                  onClick={() => {
                    if (onSelectTemplate) {
                      onSelectTemplate(template.id);
                    } else {
                      handleToggleTemplate(template.id);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (onSelectTemplate) {
                        onSelectTemplate(template.id);
                      } else {
                        handleToggleTemplate(template.id);
                      }
                    }
                  }}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.04 + index * 0.04,
                    ease: easeMinimal,
                  }}
                  className={`group flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border bg-[#FFFFFF] text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                    isSelected
                      ? 'border-[#576A5A] shadow-[0_0_20px_rgba(87,106,90,0.10)]'
                      : 'border-[rgba(24,28,25,0.10)] hover:border-[#576A5A]/55 hover:shadow-[0_0_18px_rgba(87,106,90,0.06)]'
                  }`}
                >
                  <div>
                    {/* Unique Template Poster Thumbnail */}
                    <div className="relative aspect-[16/10.5] w-full overflow-hidden border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8]">
                      <img
                        src={template.previewPoster}
                        alt={`${template.name} preview poster`}
                        className="h-full w-full object-cover transition-opacity duration-200 md:group-hover:opacity-90"
                        loading="lazy"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-full border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]/95 px-2.5 py-0.5 text-[11px] font-medium text-[#181C19] shadow-sm">
                        {template.category}
                      </span>
                    </div>

                    {/* Card Metadata */}
                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-1.5">
                        <h3 className="truncate text-[15px] font-semibold tracking-[-0.015em] text-[#181C19]">
                          {template.name}
                        </h3>
                        <span className="shrink-0 text-[11px] font-medium text-[#778078]">
                          {template.styleLabel}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.5] text-[#424A43]">
                        {template.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Card Metadata Footer */}
                  <div className="flex items-center justify-between border-t border-[rgba(24,28,25,0.08)] px-4 py-3 text-[12px]">
                    <span className="text-[11.5px] font-medium text-[#778078]">
                      {template.pagesList.length} pages · 3D
                    </span>

                    <span className="inline-flex items-center gap-1 font-medium text-[#576A5A] transition-colors group-hover:text-[#181C19]">
                      <span>Preview</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
