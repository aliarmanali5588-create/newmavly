import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Box, Check, RotateCcw } from 'lucide-react';
import {
  ComposerBottomToolbar,
  ComposerStatusBars,
  FixedComposerTextarea,
  useComposerAttachments,
  useComposerVoiceInput,
} from './ComposerControls';
import { MavlyButton } from './MavlyButton';

interface IdeaComposerProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  focusTrigger: number;
  onNavigateToLogin: () => void;
}

const TYPEWRITER_PLACEHOLDERS = [
  'Build a modern SaaS dashboard with analytics...',
  'Create a luxury fashion e-commerce website...',
  'Design a professional personal portfolio...',
  'Build a restaurant website with online reservations...',
  'Create a modern real estate listing platform...',
  'Build a fitness and wellness website...',
  'Design a premium digital marketing agency website...',
  'Create an online learning platform...',
  'Build a hotel booking website...',
  'Design a modern project management platform...',
  'Create a creative photography portfolio...',
  'Build a subscription-based SaaS website...',
  'Design a modern travel agency website...',
  'Create an online furniture shopping website...',
  'Build a professional consulting business website...',
] as const;

const PLACEHOLDER_TYPING_MS = 35;
const PLACEHOLDER_ERASING_MS = 20;
const PLACEHOLDER_PAUSE_TYPED_MS = 1500;
const PLACEHOLDER_PAUSE_NEXT_MS = 320;
export const BLUR_RESUME_DELAY_MS = 380;

interface TypewriterPlaceholderProps {
  visible: boolean;
  isAnimating: boolean;
  textClassName?: string;
}

export const TypewriterPlaceholder: React.FC<TypewriterPlaceholderProps> = React.memo(
  ({
    visible,
    isAnimating,
    textClassName = 'text-[16px] leading-[1.6] sm:text-[17px]',
  }) => {
    const shouldReduceMotion = useReducedMotion();
    const [promptIndex, setPromptIndex] = useState(0);
    const [charCount, setCharCount] = useState(0);
    const [phase, setPhase] = useState<
      'typing' | 'pausing' | 'deleting' | 'waiting'
    >('typing');
    const wasAnimatingRef = useRef(false);

    useEffect(() => {
      if (shouldReduceMotion) return;

      if (!isAnimating) {
        if (wasAnimatingRef.current) {
          wasAnimatingRef.current = false;
          setCharCount(0);
          setPhase('typing');
        }
        return;
      }

      wasAnimatingRef.current = true;
      const targetText = TYPEWRITER_PLACEHOLDERS[promptIndex];
      let timeoutId: number;

      if (phase === 'typing') {
        if (charCount < targetText.length) {
          timeoutId = window.setTimeout(() => {
            setCharCount((prev) => prev + 1);
          }, PLACEHOLDER_TYPING_MS);
        } else {
          timeoutId = window.setTimeout(() => {
            setPhase('pausing');
          }, 0);
        }
      } else if (phase === 'pausing') {
        timeoutId = window.setTimeout(() => {
          setPhase('deleting');
        }, PLACEHOLDER_PAUSE_TYPED_MS);
      } else if (phase === 'deleting') {
        if (charCount > 0) {
          timeoutId = window.setTimeout(() => {
            setCharCount((prev) => prev - 1);
          }, PLACEHOLDER_ERASING_MS);
        } else {
          timeoutId = window.setTimeout(() => {
            setPhase('waiting');
          }, 0);
        }
      } else {
        timeoutId = window.setTimeout(() => {
          setPromptIndex((prev) => (prev + 1) % TYPEWRITER_PLACEHOLDERS.length);
          setPhase('typing');
        }, PLACEHOLDER_PAUSE_NEXT_MS);
      }

      return () => window.clearTimeout(timeoutId);
    }, [charCount, isAnimating, phase, promptIndex, shouldReduceMotion]);

    if (!visible) return null;

    if (shouldReduceMotion) {
      return (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 select-none overflow-hidden text-left text-[var(--color-text-muted)] ${textClassName}`}
        >
          <span>{TYPEWRITER_PLACEHOLDERS[0]}</span>
        </div>
      );
    }

    const activeText = TYPEWRITER_PLACEHOLDERS[promptIndex].slice(0, charCount);

    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 select-none overflow-hidden text-left text-[var(--color-text-muted)] ${textClassName}`}
      >
        <span>{activeText}</span>
        {isAnimating && (
          <motion.span
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{
              duration: 0.95,
              repeat: Infinity,
              times: [0, 0.49, 0.5, 1],
              ease: 'linear',
            }}
            className="ml-[1.5px] inline-block h-[1.05em] w-[1.5px] translate-y-[2.5px] bg-[var(--color-accent)]"
          />
        )}
      </div>
    );
  }
);

TypewriterPlaceholder.displayName = 'TypewriterPlaceholder';

interface PromptStarter {
  label: string;
  text: string;
}

const PROMPT_STARTERS: PromptStarter[] = [
  {
    label: 'Architecture studio',
    text: 'An editorial website for a Zurich-based residential architecture studio featuring project monographs, spatial philosophy, and private consultation booking.',
  },
  {
    label: 'Botanical skincare',
    text: 'A refined digital flagship for a cold-pressed botanical skincare house with formulation stories, ingredient provenance, and a calm product showcase.',
  },
  {
    label: 'Climate SaaS',
    text: 'An enterprise SaaS homepage for a carbon accounting platform with clear workflow architecture, audit readiness metrics, and a demo request flow.',
  },
];

interface GeneratedBrief {
  title: string;
  direction: string;
  sections: string[];
  originalPrompt: string;
  is3DMode: boolean;
  attachmentNames: string[];
}

function synthesizeBrief(
  rawPrompt: string,
  options: { is3DMode: boolean; attachmentNames: string[] }
): GeneratedBrief {
  const lower = rawPrompt.toLowerCase();

  let title = 'Custom Architectural Concept';
  if (lower.includes('architect') || lower.includes('studio') || lower.includes('interior')) {
    title = 'Architectural Studio Showcase';
  } else if (lower.includes('skincare') || lower.includes('botanical') || lower.includes('luxury') || lower.includes('fashion')) {
    title = 'Luxury Editorial Flagship';
  } else if (lower.includes('saas') || lower.includes('platform') || lower.includes('software') || lower.includes('ai')) {
    title = 'Enterprise Product Platform';
  } else if (lower.includes('hotel') || lower.includes('hospitality') || lower.includes('restaurant')) {
    title = 'Hospitality & Reservations Site';
  } else if (lower.includes('portfolio') || lower.includes('agency') || lower.includes('design')) {
    title = 'Creative Practice Portfolio';
  }

  let direction = 'Porcelain canvas, balanced grid rhythm, high-contrast editorial typography';
  if (lower.includes('minimal') || lower.includes('clean') || lower.includes('modern')) {
    direction = 'Ultra-minimal layout, generous negative space, crisp neo-grotesque hierarchy';
  } else if (lower.includes('store') || lower.includes('shop') || lower.includes('commerce') || lower.includes('product')) {
    direction = 'Gallery product framing, tactile surfaces, frictionless conversion flow';
  }

  const sections = [
    '01. Editorial Hero & Primary Proposition',
    '02. Structured Capabilities & Spatial Grid',
    '03. Curated Case Showcase',
    '04. Direct Inquiry & Conversion Flow',
  ];

  return {
    title,
    direction,
    sections,
    originalPrompt:
      rawPrompt.trim() ||
      `Reference attachment (${options.attachmentNames.join(', ')})`,
    is3DMode: options.is3DMode,
    attachmentNames: options.attachmentNames,
  };
}

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export const IdeaComposer: React.FC<IdeaComposerProps> = ({
  prompt,
  onPromptChange,
  focusTrigger,
  onNavigateToLogin,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const blurDelayTimerRef = useRef<number | null>(null);
  const promptRef = useRef(prompt);
  promptRef.current = prompt;

  const isComposerInView = useInView(containerRef, { amount: 0.15 });
  const [isFocused, setIsFocused] = useState(false);
  const [isBlurCooldown, setIsBlurCooldown] = useState(false);
  const [is3DMode, setIs3DMode] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<GeneratedBrief | null>(null);

  const {
    attachments,
    attachmentError,
    setAttachmentError,
    addFiles,
    removeAttachment,
  } = useComposerAttachments();

  const handleAppendTranscript = useCallback(
    (chunk: string) => {
      const current = promptRef.current;
      const separator = current.length > 0 && !/\s$/.test(current) ? ' ' : '';
      onPromptChange(`${current}${separator}${chunk}`);
      setValidationError(null);
      requestAnimationFrame(() => {
        const el = textareaRef.current;
        if (el) {
          el.scrollTop = el.scrollHeight;
        }
      });
    },
    [onPromptChange]
  );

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

  useEffect(() => {
    if (focusTrigger > 0) {
      setSubmittedBrief(null);
      requestAnimationFrame(() => {
        textareaRef.current?.focus();
      });
    }
  }, [focusTrigger]);

  const canSubmit = prompt.trim().length > 0 || attachments.length > 0;

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed && attachments.length === 0) {
      setValidationError('Describe your website idea to begin.');
      textareaRef.current?.focus();
      return;
    }
    if (isListening) {
      stopListening();
    }
    setValidationError(null);
    setSubmittedBrief(
      synthesizeBrief(trimmed, {
        is3DMode,
        attachmentNames: attachments.map((a) => a.name),
      })
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSelectStarter = (starterText: string) => {
    setValidationError(null);
    setSubmittedBrief(null);
    onPromptChange(starterText);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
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
    <div ref={containerRef} className="w-full max-w-[740px]">
      <form onSubmit={handleSubmit} noValidate>
        {/* Clean Surface matching Mavly & Workspace Composer */}
        <div
          className={`relative rounded-2xl border bg-[var(--color-surface)] px-4 pt-4 pb-3 transition-colors duration-150 sm:px-6 sm:pt-6 sm:pb-4 ${
            isFocused
              ? 'border-[var(--color-accent)] shadow-[var(--color-shadow-card)]'
              : 'border-[var(--color-border-strong)] shadow-[var(--color-shadow-card)] hover:border-[var(--color-accent)]/45'
          }`}
        >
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

          <label htmlFor="idea-composer-input" className="sr-only">
            Describe the website you want to build
          </label>
          <div className="relative text-left">
            <TypewriterPlaceholder
              visible={showPlaceholderOverlay}
              isAnimating={isPlaceholderAnimating}
            />
            <FixedComposerTextarea
              ref={textareaRef}
              sizeVariant="hero"
              id="idea-composer-input"
              value={prompt}
              onChange={(e) => {
                onPromptChange(e.target.value);
                if (validationError && e.target.value.trim()) {
                  setValidationError(null);
                }
              }}
              onFocus={handleTextareaFocus}
              onBlur={handleTextareaBlur}
              onKeyDown={handleKeyDown}
              placeholder=""
              className="bg-transparent p-0 text-left text-[16px] leading-[1.6] text-[var(--color-text-primary)] focus:outline-none sm:text-[17px]"
            />
          </div>

          <ComposerBottomToolbar
            onFilesSelected={(files) => {
              addFiles(files);
              setValidationError(null);
              textareaRef.current?.focus();
            }}
            isListening={isListening}
            onToggleListening={toggleListening}
            is3DMode={is3DMode}
            onToggle3DMode={() => setIs3DMode((prev) => !prev)}
            canSubmit={canSubmit}
            submitLabel="Build website"
          />
        </div>
      </form>

      {/* Quiet Prompt Starters & Clear Control below composer */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[12.5px] text-[var(--color-text-muted)]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-[var(--color-text-secondary)]">Examples:</span>
          {PROMPT_STARTERS.map((starter, idx) => (
            <React.Fragment key={starter.label}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-[var(--color-text-muted)]/60">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => handleSelectStarter(starter.text)}
                className="cursor-pointer rounded px-1 py-0.5 text-[var(--color-text-muted)] transition-colors duration-150 hover:text-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] whitespace-nowrap"
              >
                {starter.label}
              </button>
            </React.Fragment>
          ))}
        </div>

        {prompt.trim().length > 0 && (
          <button
            type="button"
            onClick={() => {
              onPromptChange('');
              setSubmittedBrief(null);
              setValidationError(null);
              textareaRef.current?.focus();
            }}
            className="cursor-pointer rounded px-1.5 py-0.5 font-medium text-[var(--color-text-muted)] transition-colors duration-150 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] whitespace-nowrap"
          >
            Clear
          </button>
        )}
      </div>

      {/* Inline Validation Feedback */}
      <AnimatePresence>
        {validationError && (
          <motion.p
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16, ease: easeMinimal }}
            role="alert"
            className="px-1 pt-2.5 text-left text-[13px] font-medium text-[var(--color-accent)]"
          >
            {validationError}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Minimalist Architectural Brief Output */}
      <AnimatePresence>
        {submittedBrief && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.22, ease: easeMinimal }}
            className="mt-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-divider)] pb-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[var(--color-accent)]">
                  <Check className="h-3.5 w-3.5" />
                  <span>Architectural brief prepared</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">4 sections</span>
                  {submittedBrief.is3DMode && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-accent)]/35 bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent)]">
                        <Box className="h-3 w-3" strokeWidth={1.85} />
                        <span>3D Mode</span>
                      </span>
                    </>
                  )}
                </div>
                <h2 className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                  {submittedBrief.title}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--color-text-secondary)]">
                  {submittedBrief.direction}
                </p>
                {submittedBrief.is3DMode && (
                  <p className="mt-1.5 text-[12px] text-[var(--color-text-muted)]">
                    3D Mode is captured in this frontend brief preview. Live 3D
                    website rendering will be connected in a future backend
                    update.
                  </p>
                )}
                {submittedBrief.attachmentNames.length > 0 && (
                  <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                    Attached references:{' '}
                    {submittedBrief.attachmentNames.join(', ')}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <MavlyButton
                  variant="subtle"
                  size="sm"
                  onClick={() => {
                    setSubmittedBrief(null);
                    textareaRef.current?.focus();
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Refine</span>
                </MavlyButton>
                <MavlyButton
                  variant="primary"
                  size="sm"
                  onClick={onNavigateToLogin}
                >
                  <span>Generate draft</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </MavlyButton>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {submittedBrief.sections.map((section) => (
                <div
                  key={section}
                  className="rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5 text-[13px] font-medium text-[var(--color-text-secondary)] tabular-nums"
                >
                  {section}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
