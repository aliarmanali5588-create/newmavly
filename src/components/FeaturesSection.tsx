import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  FileCode2,
  Folder,
  FolderOpen,
  Monitor,
  Smartphone,
} from 'lucide-react';
import architectureStudioImg from '../assets/images/architecture_studio_pavilion_1796755013032.jpg';
import botanicalSkincareImg from '../assets/images/botanical_skincare_bottles_1796755012323.jpg';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface FeaturesSectionProps {
  onUsePrompt: (promptText: string) => void;
}

/* -------------------------------------------------------------------------- */
/* Shared Elevated Bento Card Shell                                           */
/* -------------------------------------------------------------------------- */
interface FeatureCardShellProps {
  className?: string;
  delay?: number;
  eyebrow: string;
  title: string;
  description: string;
  featured?: boolean;
  canHoverPointer: boolean;
  children: (isHovered: boolean) => React.ReactNode;
}

const FeatureCardShell: React.FC<FeatureCardShellProps> = ({
  className = '',
  delay = 0,
  eyebrow,
  title,
  description,
  featured = false,
  canHoverPointer,
  children,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHoverPointer || shouldReduceMotion || !cardRef.current || !glowRef.current) {
      return;
    }
    if (e.pointerType !== 'mouse') return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.setProperty('--pointer-x', `${x}px`);
    glowRef.current.style.setProperty('--pointer-y', `${y}px`);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHoverPointer || e.pointerType !== 'mouse') return;
    setIsHovered(true);
    handlePointerMove(e);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.5, delay, ease: easeMinimal }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition:
          'border-color 280ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 320ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 ${
        featured
          ? 'bg-gradient-to-b from-[var(--color-surface)] via-[var(--color-surface)] to-[var(--color-surface-subtle)]'
          : 'bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-surface-subtle)]'
      } ${
        isHovered && canHoverPointer
          ? 'border-[var(--color-accent)]/45 shadow-[var(--color-shadow-card)]'
          : 'border-[var(--color-border)] shadow-[var(--color-shadow-card)]'
      } ${className}`}
    >
      {/* Subtle top hairline highlight */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-px transition-opacity duration-300 ${
          isHovered && canHoverPointer ? 'opacity-100' : 'opacity-45'
        } bg-gradient-to-r from-transparent via-[var(--color-accent)]/35 to-transparent`}
      />

      {/* Restrained pointer-responsive Forest Green ambient surface light */}
      {canHoverPointer && !shouldReduceMotion && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(380px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), var(--color-accent-tint-soft), transparent 68%)',
          }}
        />
      )}

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[12px] font-medium tracking-[0.02em] text-[var(--color-accent)]">
              {eyebrow}
            </span>
          </div>
          <h3 className="mt-2.5 text-[20px] font-semibold leading-[1.2] tracking-[-0.022em] text-[var(--color-text-primary)] sm:text-[22px]">
            {title}
          </h3>
          <p className="mt-2 max-w-[46ch] text-[14.5px] leading-[1.6] text-[var(--color-text-secondary)]">
            {description}
          </p>
        </div>

        <div className="w-full">{children(isHovered)}</div>
      </div>
    </motion.article>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 01 — Prompt-to-Website                                             */
/* -------------------------------------------------------------------------- */
const PROMPT_PRESETS = [
  {
    id: 'architecture',
    label: 'Architecture',
    text: 'An editorial portfolio for a minimalist architecture and spatial design studio.',
  },
  {
    id: 'saas',
    label: 'SaaS product',
    text: 'A calm B2B workspace landing page with clear pricing tiers and product workflows.',
  },
  {
    id: 'botanical',
    label: 'Botanical studio',
    text: 'A refined storefront for a small-batch botanical skincare atelier with ingredient notes.',
  },
] as const;

const PromptToWebsiteVisual: React.FC<{
  onUsePrompt: (text: string) => void;
  isSectionVisible: boolean;
  isCardHovered: boolean;
}> = ({ onUsePrompt, isSectionVisible, isCardHovered }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const [presetIdx, setPresetIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [hasUserSelected, setHasUserSelected] = useState(false);

  const activePreset = PROMPT_PRESETS[presetIdx];

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedChars(activePreset.text.length);
      return;
    }
    if (!isInView && !hasUserSelected) return;
    if (typedChars >= activePreset.text.length) return;

    const currentChar = activePreset.text[typedChars];
    const delay =
      typedChars === 0
        ? 180
        : currentChar === ' '
          ? 20
          : currentChar === '.' || currentChar === ','
            ? 56
            : 22;

    const timer = window.setTimeout(
      () => setTypedChars((c) => c + 1),
      delay
    );
    return () => window.clearTimeout(timer);
  }, [activePreset.text, hasUserSelected, isInView, shouldReduceMotion, typedChars]);

  const handleSelectPreset = (idx: number) => {
    setHasUserSelected(true);
    setPresetIdx(idx);
    setTypedChars(shouldReduceMotion ? PROMPT_PRESETS[idx].text.length : 0);
  };

  const isDone = typedChars >= activePreset.text.length;

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface-muted)] p-3.5 sm:p-4"
    >
      {/* Interactive Preset Selector Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Prompt starting examples"
          className="flex flex-wrap items-center gap-1"
        >
          {PROMPT_PRESETS.map((preset, idx) => {
            const active = idx === presetIdx;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectPreset(idx)}
                className={`relative cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 whitespace-nowrap ${
                  active
                    ? 'text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="prompt-preset-active"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.22, ease: easeMinimal }
                    }
                    className="absolute inset-0 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-xs"
                  />
                )}
                <span className="relative z-10">{preset.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-medium text-[var(--color-text-muted)] tabular-nums">
          {typedChars}/{activePreset.text.length} chars
        </span>
      </div>

      {/* Elevated Composer Card */}
      <div
        className={`rounded-lg border bg-[var(--color-surface)] p-3.5 transition-all duration-300 shadow-[var(--color-shadow-card)] sm:p-4 ${
          isDone || isCardHovered
            ? 'border-[var(--color-accent)]/45'
            : 'border-[var(--color-border)]'
        }`}
      >
        <p className="min-h-[48px] text-[13.5px] leading-[1.6] text-[var(--color-text-primary)] sm:text-[14px]">
          <span>{activePreset.text.slice(0, typedChars)}</span>
          {!shouldReduceMotion && isSectionVisible && (
            <motion.span
              aria-hidden="true"
              animate={isDone ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
              transition={
                isDone
                  ? {
                      duration: 0.95,
                      repeat: Infinity,
                      times: [0, 0.49, 0.5, 1],
                      ease: 'linear',
                    }
                  : { duration: 0.08 }
              }
              className="ml-[2px] inline-block h-[0.95em] w-[1.5px] align-[-0.1em] bg-[var(--color-accent)]"
            />
          )}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-divider)] pt-3">
          <div className="flex items-center gap-1.5 text-[12px] font-medium">
            {isDone ? (
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: easeMinimal }}
                className="inline-flex items-center gap-1.5 text-[var(--color-accent)]"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span>Prompt ready</span>
              </motion.span>
            ) : (
              <span className="text-[var(--color-text-muted)]">Composing brief…</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onUsePrompt(activePreset.text)}
            className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-text-primary)] transition-all duration-150 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-contrast)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 whitespace-nowrap"
          >
            <span>Try prompt</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-[1px] group-hover/btn:-translate-y-[1px]" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 02 — AI Website Generation                                         */
/* -------------------------------------------------------------------------- */
const GENERATED_MODULES = [
  {
    name: 'tokens.css',
    detail: 'Palette & spacing',
    summary: 'Porcelain canvas, Forest Green accents, DM Sans scale',
  },
  {
    name: 'Navbar.tsx',
    detail: 'Navigation bar',
    summary: 'Responsive header with single-line section links',
  },
  {
    name: 'Hero.tsx',
    detail: 'Headline & layout',
    summary: 'Editorial headline paired with primary call to action',
  },
  {
    name: 'App.tsx',
    detail: 'Page composition',
    summary: 'Clean section orchestration with semantic landmarks',
  },
] as const;

const GenerationWorkspaceVisual: React.FC<{ isCardHovered: boolean }> = ({
  isCardHovered,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [sequenceComplete, setSequenceComplete] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setSequenceComplete(true);
      return;
    }
    if (!isInView) return;
    const timer = window.setTimeout(() => {
      setSequenceComplete(true);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [isInView, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface-muted)] p-3.5 sm:p-4"
    >
      {/* Header & Progress Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-divider)] pb-2.5">
        <span className="text-[11.5px] font-medium text-[var(--color-text-secondary)]">
          {sequenceComplete ? 'Structure ready · 4 modules' : 'Illustrative structure'}
        </span>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--color-accent-tint)]">
            <motion.div
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              animate={
                isInView || shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }
              }
              transition={{ duration: 0.85, delay: 0.15, ease: easeMinimal }}
              className="h-full w-full origin-left bg-[var(--color-accent)]"
            />
          </div>
          {sequenceComplete && (
            <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" strokeWidth={2.2} />
          )}
        </div>
      </div>

      {/* Sequential Interactive File Rows */}
      <div className="mt-3 space-y-1.5">
        {GENERATED_MODULES.map((mod, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <motion.button
              key={mod.name}
              type="button"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={
                isInView || shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 6 }
              }
              transition={{
                duration: 0.32,
                delay: 0.16 + idx * 0.14,
                ease: easeMinimal,
              }}
              onClick={() => setSelectedIdx(idx)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 ${
                isSelected
                  ? 'border-[var(--color-accent)]/40 bg-[var(--color-surface-elevated)] shadow-xs'
                  : 'border-[var(--color-divider)] bg-[var(--color-surface)]/80 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <FileCode2
                  className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                    isSelected || isCardHovered
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-text-muted)]'
                  }`}
                />
                <span className="truncate text-[12.5px] font-medium text-[var(--color-text-primary)]">
                  {mod.name}
                </span>
              </div>
              <span className="ml-2 whitespace-nowrap text-[11px] text-[var(--color-text-muted)]">
                {mod.detail}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Module Role */}
      <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] text-[var(--color-text-muted)]">
        <span className="truncate">{GENERATED_MODULES[selectedIdx].summary}</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 03 — Live Website Preview                                          */
/* -------------------------------------------------------------------------- */
const LivePreviewVisual: React.FC<{ isCardHovered: boolean }> = ({
  isCardHovered,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface-muted)] p-3.5 sm:p-4"
    >
      {/* Subtle architectural hairline grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-border-strong) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Browser Toolbar with Interactive Viewport Toggle */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--color-divider)] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--color-border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--color-border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--color-border-strong)]" />
          </div>
          <span className="hidden text-[11px] font-medium text-[var(--color-text-muted)] sm:inline">
            studio-horizon.mavly.xyz
          </span>
        </div>

        <div className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5 shadow-xs">
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            aria-pressed={viewportMode === 'desktop'}
            aria-label="Desktop preview"
            className={`relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 ${
              viewportMode === 'desktop'
                ? 'text-[var(--color-text-primary)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {viewportMode === 'desktop' && (
              <motion.span
                layoutId="live-preview-viewport"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.2, ease: easeMinimal }
                }
                className="absolute inset-0 rounded-md bg-[var(--color-accent-tint)]"
              />
            )}
            <Monitor className="relative z-10 h-3 w-3" />
            <span className="relative z-10">Desktop</span>
          </button>

          <button
            type="button"
            onClick={() => setViewportMode('mobile')}
            aria-pressed={viewportMode === 'mobile'}
            aria-label="Mobile preview"
            className={`relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 ${
              viewportMode === 'mobile'
                ? 'text-[var(--color-text-primary)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {viewportMode === 'mobile' && (
              <motion.span
                layoutId="live-preview-viewport"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.2, ease: easeMinimal }
                }
                className="absolute inset-0 rounded-md bg-[var(--color-accent-tint)]"
              />
            )}
            <Smartphone className="relative z-10 h-3 w-3" />
            <span className="relative z-10">Mobile</span>
          </button>
        </div>
      </div>

      {/* Responsive Frame Transition */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.45, delay: 0.12, ease: easeMinimal }}
        className="relative z-10 mt-3.5 flex min-h-[168px] items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {viewportMode === 'desktop' ? (
            <motion.div
              key="desktop"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={
                shouldReduceMotion ? undefined : { opacity: 0, scale: 0.985 }
              }
              transition={{ duration: 0.22, ease: easeMinimal }}
              className={`w-full rounded-lg border bg-[var(--color-surface)] p-3.5 transition-colors duration-300 shadow-[var(--color-shadow-card)] ${
                isCardHovered
                  ? 'border-[var(--color-accent)]/40'
                  : 'border-[var(--color-border)]'
              }`}
            >
              <div className="flex items-center justify-between border-b border-[var(--color-divider)] pb-2">
                <span className="text-[10.5px] font-semibold tracking-[0.02em] text-[var(--color-text-primary)]">
                  Nordic Studio
                </span>
                <div className="flex items-center gap-3 text-[9.5px] text-[var(--color-text-muted)]">
                  <span className="hidden sm:inline">Projects</span>
                  <span className="rounded bg-[var(--color-accent)] px-2 py-0.5 text-[9px] font-medium text-[var(--color-accent-contrast)]">
                    Inquire
                  </span>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-1 items-center gap-3 min-[360px]:grid-cols-[1.2fr_1fr]">
                <div className="min-w-0 space-y-1.5">
                  <span className="block text-[9px] font-medium tracking-[0.06em] uppercase text-[var(--color-accent)]">
                    Monograph 04
                  </span>
                  <p className="text-[11.5px] font-semibold leading-tight text-[var(--color-text-primary)]">
                    Spaces built for calm focus.
                  </p>
                  <p className="text-[9.5px] leading-snug text-[var(--color-text-muted)]">
                    Balanced proportion &amp; daylight.
                  </p>
                </div>
                <div className="overflow-hidden rounded-md border border-[var(--color-divider)] bg-[var(--color-accent-tint-soft)]">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={architectureStudioImg}
                      alt="Minimalist architectural pavilion preview"
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-500 ${
                        isCardHovered && !shouldReduceMotion
                          ? 'scale-[1.03]'
                          : 'scale-100'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="mobile"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: easeMinimal }}
              className="w-[186px] rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-2.5 shadow-[var(--color-shadow-card)]"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-1 w-8 rounded-full bg-[var(--color-border-strong)]"
              />
              <div className="flex items-center justify-between border-b border-[var(--color-divider)] pb-1.5">
                <span className="text-[10px] font-semibold text-[var(--color-text-primary)]">
                  Nordic Studio
                </span>
                <span className="rounded bg-[var(--color-accent)] px-1.5 py-0.5 text-[8.5px] font-medium text-[var(--color-accent-contrast)]">
                  Menu
                </span>
              </div>
              <div className="mt-2 space-y-2">
                <div className="aspect-[16/9] w-full overflow-hidden rounded border border-[var(--color-divider)] bg-[var(--color-accent-tint-soft)]">
                  <img
                    src={architectureStudioImg}
                    alt="Mobile architectural pavilion preview"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-[10.5px] font-semibold leading-tight text-[var(--color-text-primary)]">
                  Spaces built for calm focus.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 04 — Editable Codebase                                             */
/* -------------------------------------------------------------------------- */
interface CodeToken {
  text: string;
  tone: 'keyword' | 'symbol' | 'string' | 'plain';
}

interface CodeFileSpec {
  path: string;
  language: string;
  activeLine: number;
  lines: CodeToken[][];
}

const CODE_FILES: Record<string, CodeFileSpec> = {
  'Hero.tsx': {
    path: 'src/components/Hero.tsx',
    language: 'TypeScript JSX',
    activeLine: 3,
    lines: [
      [
        { text: 'export function ', tone: 'keyword' },
        { text: 'Hero', tone: 'symbol' },
        { text: '() {', tone: 'plain' },
      ],
      [
        { text: '  return ', tone: 'keyword' },
        { text: '(', tone: 'plain' },
      ],
      [
        { text: '    <section ', tone: 'symbol' },
        { text: 'className=', tone: 'plain' },
        { text: '"bg-[#FAFAF8] py-24"', tone: 'string' },
        { text: '>', tone: 'symbol' },
      ],
      [
        { text: '      <h1 ', tone: 'symbol' },
        { text: 'className=', tone: 'plain' },
        { text: '"text-[#181C19]"', tone: 'string' },
        { text: '>Build Websites.</h1>', tone: 'symbol' },
      ],
      [{ text: '    </section>', tone: 'symbol' }],
      [{ text: '  );', tone: 'plain' }],
      [{ text: '}', tone: 'plain' }],
    ],
  },
  'App.tsx': {
    path: 'src/App.tsx',
    language: 'TypeScript JSX',
    activeLine: 4,
    lines: [
      [
        { text: 'import ', tone: 'keyword' },
        { text: '{ Navbar } ', tone: 'symbol' },
        { text: 'from ', tone: 'keyword' },
        { text: '"./Navbar"', tone: 'string' },
        { text: ';', tone: 'plain' },
      ],
      [
        { text: 'import ', tone: 'keyword' },
        { text: '{ Hero } ', tone: 'symbol' },
        { text: 'from ', tone: 'keyword' },
        { text: '"./Hero"', tone: 'string' },
        { text: ';', tone: 'plain' },
      ],
      [{ text: ' ', tone: 'plain' }],
      [
        { text: 'export default function ', tone: 'keyword' },
        { text: 'App', tone: 'symbol' },
        { text: '() {', tone: 'plain' },
      ],
      [
        { text: '  return ', tone: 'keyword' },
        { text: '<main><Navbar /><Hero /></main>', tone: 'symbol' },
        { text: ';', tone: 'plain' },
      ],
      [{ text: '}', tone: 'plain' }],
    ],
  },
  'index.css': {
    path: 'src/index.css',
    language: 'CSS Tokens',
    activeLine: 2,
    lines: [
      [
        { text: '@import ', tone: 'keyword' },
        { text: '"tailwindcss"', tone: 'string' },
        { text: ';', tone: 'plain' },
      ],
      [{ text: ':root {', tone: 'keyword' }],
      [
        { text: '  --bg-porcelain: ', tone: 'plain' },
        { text: '#FAFAF8;', tone: 'string' },
      ],
      [
        { text: '  --forest-green: ', tone: 'plain' },
        { text: '#576A5A;', tone: 'string' },
      ],
      [
        { text: '  --obsidian-green: ', tone: 'plain' },
        { text: '#181C19;', tone: 'string' },
      ],
      [{ text: '}', tone: 'plain' }],
    ],
  },
};

const FILE_NAMES = Object.keys(CODE_FILES);

const TOKEN_CLASSES: Record<CodeToken['tone'], string> = {
  keyword: 'font-medium text-[var(--color-accent)]',
  symbol: 'font-medium text-[var(--color-text-primary)]',
  string: 'text-[var(--color-accent-hover)]',
  plain: 'text-[var(--color-text-muted)]',
};

const EditableCodebaseVisual: React.FC<{ isSectionVisible: boolean }> = ({
  isSectionVisible,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const [activeFile, setActiveFile] = useState<string>('Hero.tsx');

  const spec = CODE_FILES[activeFile];

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)]"
    >
      {/* Top Editor Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3.5 py-2 text-[11px]">
        <span className="min-w-0 truncate font-mono font-medium text-[var(--color-text-secondary)]">
          {spec.path}
        </span>
        <span className="shrink-0 text-[var(--color-text-muted)]">{spec.language}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[152px_1fr]">
        {/* File Explorer */}
        <div className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)]/70 p-2.5 sm:border-b-0 sm:border-r">
          <div className="mb-1.5 px-2 text-[10.5px] font-medium tracking-[0.04em] uppercase text-[var(--color-text-muted)]">
            Explorer
          </div>
          <div className="space-y-0.5">
            {FILE_NAMES.map((fileName, idx) => {
              const isSelected = activeFile === fileName;
              return (
                <motion.button
                  key={fileName}
                  type="button"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={
                    isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
                  }
                  transition={{
                    duration: 0.3,
                    delay: 0.08 + idx * 0.08,
                    ease: easeMinimal,
                  }}
                  onClick={() => setActiveFile(fileName)}
                  className={`relative flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 ${
                    isSelected
                      ? 'text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="editable-codebase-file"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.2, ease: easeMinimal }
                      }
                      className="absolute inset-0 rounded-md border border-[var(--color-divider)] bg-[var(--color-surface-elevated)] shadow-xs"
                    />
                  )}
                  <FileCode2
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                      isSelected
                        ? 'text-[var(--color-accent)]'
                        : 'text-[var(--color-text-muted)]'
                    }`}
                  />
                  <span className="relative z-10 truncate">{fileName}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Code Panel */}
        <div className="overflow-x-auto bg-[var(--color-surface)] px-3 py-3 font-mono text-[11.5px] leading-[1.68]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFile}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.16, ease: easeMinimal }}
            >
              {spec.lines.map((tokens, i) => {
                const isActiveLine = i === spec.activeLine;
                return (
                  <div
                    key={`${activeFile}-${i}`}
                    className={`flex items-center gap-3 rounded px-1.5 whitespace-pre ${
                      isActiveLine ? 'bg-[var(--color-accent-tint-soft)]' : ''
                    }`}
                  >
                    <span className="w-4 select-none text-right text-[10.5px] text-[var(--color-text-muted)] opacity-65 tabular-nums">
                      {i + 1}
                    </span>
                    <span>
                      {tokens.map((tok, tokIdx) => (
                        <span key={tokIdx} className={TOKEN_CLASSES[tok.tone]}>
                          {tok.text}
                        </span>
                      ))}
                      {isActiveLine && !shouldReduceMotion && isSectionVisible && (
                        <motion.span
                          aria-hidden="true"
                          animate={{ opacity: [1, 1, 0, 0] }}
                          transition={{
                            duration: 1.05,
                            repeat: Infinity,
                            times: [0, 0.49, 0.5, 1],
                            ease: 'linear',
                          }}
                          className="ml-[2px] inline-block h-[0.95em] w-[1.5px] align-[-0.12em] bg-[var(--color-accent)]"
                        />
                      )}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 05 — Templates                                                     */
/* -------------------------------------------------------------------------- */
const TEMPLATE_PRESETS = [
  {
    id: 'architecture',
    label: 'Portfolio',
    title: 'Architectural Practice',
    subtitle: 'Editorial showcase · Monograph layout',
    image: architectureStudioImg,
    imageAlt: 'Minimalist architectural courtyard pavilion template thumbnail',
    prompt:
      'An architectural studio portfolio with a spacious editorial hero, selected monographs, and private consultation inquiry.',
  },
  {
    id: 'saas',
    label: 'SaaS',
    title: 'Product Flagship',
    subtitle: 'Workflow showcase · Structured sections',
    image: null,
    imageAlt: '',
    prompt:
      'A luxury B2B SaaS homepage with calm porcelain surfaces, focused value proposition, and interactive product intake.',
  },
  {
    id: 'atelier',
    label: 'Atelier',
    title: 'Botanical Storefront',
    subtitle: 'Editorial catalog · Product detail',
    image: botanicalSkincareImg,
    imageAlt: 'Frosted glass botanical skincare storefront template thumbnail',
    prompt:
      'An editorial storefront for a minimalist botanical skincare atelier highlighting formulation purity and calm visual rhythm.',
  },
] as const;

const TemplatesVisual: React.FC<{
  onUsePrompt: (text: string) => void;
  isCardHovered: boolean;
}> = ({ onUsePrompt, isCardHovered }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = TEMPLATE_PRESETS[selectedIdx];

  return (
    <div className="rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface-muted)] p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] pb-2.5">
        <div
          role="tablist"
          aria-label="Template categories"
          className="flex items-center gap-1"
        >
          {TEMPLATE_PRESETS.map((preset, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIdx(idx)}
                className={`relative cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 whitespace-nowrap ${
                  isSelected
                    ? 'text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="templates-active-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.22, ease: easeMinimal }
                    }
                    className="absolute inset-0 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-xs"
                  />
                )}
                <span className="relative z-10">{preset.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onUsePrompt(current.prompt)}
          className="group/btn inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[11.5px] font-medium text-[var(--color-accent)] transition-colors hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/25 whitespace-nowrap"
        >
          <span>Load starter</span>
          <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover/btn:translate-x-[1px] group-hover/btn:-translate-y-[1px]" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.22, ease: easeMinimal }}
          className="mt-3 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--color-shadow-card)]"
        >
          {current.image ? (
            <div className="relative h-[106px] w-full overflow-hidden border-b border-[var(--color-divider)] bg-[var(--color-accent-tint-soft)]">
              <img
                src={current.image}
                alt={current.imageAlt}
                referrerPolicy="no-referrer"
                decoding="async"
                className={`h-full w-full object-cover object-center transition-transform duration-500 ${
                  isCardHovered && !shouldReduceMotion
                    ? 'scale-[1.03]'
                    : 'scale-100'
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181C19]/20 via-transparent to-transparent"
              />
            </div>
          ) : (
            <div className="flex min-h-[106px] flex-col justify-between gap-2.5 border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                  Launch Platform
                </span>
                <span className="rounded bg-[var(--color-accent)] px-2 py-0.5 text-[9px] font-medium text-[var(--color-accent-contrast)]">
                  Get started
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-3">
                <div className="min-w-0 rounded-md border border-[var(--color-divider)] bg-[var(--color-surface)] px-2.5 py-2">
                  <span className="block text-[9.5px] font-medium text-[var(--color-text-primary)]">
                    Hero
                  </span>
                  <span className="mt-0.5 block text-[8px] text-[var(--color-text-muted)]">
                    Value prop
                  </span>
                </div>
                <div className="min-w-0 rounded-md border border-[var(--color-accent)]/30 bg-[var(--color-accent-tint)] px-2.5 py-2">
                  <span className="block text-[9.5px] font-medium text-[var(--color-accent)]">
                    Features
                  </span>
                  <span className="mt-0.5 block text-[8px] text-[var(--color-text-secondary)]">
                    Bento grid
                  </span>
                </div>
                <div className="min-w-0 rounded-md border border-[var(--color-divider)] bg-[var(--color-surface)] px-2.5 py-2">
                  <span className="block text-[9.5px] font-medium text-[var(--color-text-primary)]">
                    Pricing
                  </span>
                  <span className="mt-0.5 block text-[8px] text-[var(--color-text-muted)]">
                    Transparent
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
            <div>
              <span className="block text-[12.5px] font-semibold text-[var(--color-text-primary)]">
                {current.title}
              </span>
              <span className="block text-[11px] text-[var(--color-text-muted)]">
                {current.subtitle}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[var(--color-accent)] whitespace-nowrap">
              Starting point
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 06 — Developer-Friendly Projects                                   */
/* -------------------------------------------------------------------------- */
interface ProjectTreeItem {
  id: string;
  label: string;
  kind: 'folder' | 'file';
  depth: number;
  parent?: 'src' | 'components';
  note: string;
}

const PROJECT_TREE_ITEMS: readonly ProjectTreeItem[] = [
  {
    id: 'src',
    label: 'src/',
    kind: 'folder',
    depth: 0,
    note: 'Application entry & modular UI source',
  },
  {
    id: 'components',
    label: 'components/',
    kind: 'folder',
    depth: 1,
    parent: 'src',
    note: 'Isolated React components per section',
  },
  {
    id: 'Hero.tsx',
    label: 'Navbar.tsx · Hero.tsx',
    kind: 'file',
    depth: 2,
    parent: 'components',
    note: 'Typed React + Tailwind components ready to extend',
  },
  {
    id: 'App.tsx',
    label: 'App.tsx · index.css',
    kind: 'file',
    depth: 1,
    parent: 'src',
    note: 'Root layout composition and design tokens',
  },
  {
    id: 'package.json',
    label: 'package.json · tsconfig.json',
    kind: 'file',
    depth: 0,
    note: 'Standard Vite + TypeScript project configuration',
  },
];

const DeveloperProjectsVisual: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const [srcOpen, setSrcOpen] = useState(true);
  const [componentsOpen, setComponentsOpen] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('Hero.tsx');

  const visibleItems = PROJECT_TREE_ITEMS.filter((item) => {
    if (item.parent === 'src' && !srcOpen) return false;
    if (item.parent === 'components' && (!srcOpen || !componentsOpen)) {
      return false;
    }
    return true;
  });

  const activeItem =
    PROJECT_TREE_ITEMS.find((item) => item.id === selectedId) ??
    PROJECT_TREE_ITEMS[2];

  const handleRowClick = (item: ProjectTreeItem) => {
    setSelectedId(item.id);
    if (item.id === 'src') {
      setSrcOpen((prev) => !prev);
    } else if (item.id === 'components') {
      setComponentsOpen((prev) => !prev);
    }
  };

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[var(--color-divider)] bg-[var(--color-surface-muted)] p-3.5 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] pb-2.5 text-[11.5px] font-medium text-[var(--color-text-muted)]">
        <span>Project structure</span>
        <span className="text-[var(--color-accent)]">React · TypeScript</span>
      </div>

      <div className="mt-2.5 space-y-1">
        {visibleItems.map((node, idx) => {
          const isSelected = node.id === selectedId;
          const isFolderOpen =
            (node.id === 'src' && srcOpen) ||
            (node.id === 'components' && componentsOpen);

          return (
            <motion.button
              key={node.id}
              type="button"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={
                isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
              }
              transition={{
                duration: 0.28,
                delay: 0.08 + idx * 0.06,
                ease: easeMinimal,
              }}
              onClick={() => handleRowClick(node)}
              className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md py-1.5 pr-2.5 text-left text-[12px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 ${
                node.depth === 0
                  ? 'pl-2'
                  : node.depth === 1
                    ? 'pl-5'
                    : 'pl-8'
              } ${
                isSelected
                  ? 'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] shadow-xs'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)]/70 hover:text-[var(--color-text-primary)]'
              }`}
            >
              {node.kind === 'folder' ? (
                <>
                  {isFolderOpen ? (
                    <ChevronDown className="h-3 w-3 shrink-0 text-[var(--color-text-muted)]" />
                  ) : (
                    <ChevronRight className="h-3 w-3 shrink-0 text-[var(--color-text-muted)]" />
                  )}
                  {isFolderOpen ? (
                    <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                  ) : (
                    <Folder className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                  )}
                </>
              ) : (
                <FileCode2
                  className={`ml-3.5 h-3.5 w-3.5 shrink-0 ${
                    isSelected
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-text-muted)]'
                  }`}
                />
              )}
              <span
                className={`truncate ${
                  node.kind === 'folder' || isSelected
                    ? 'font-medium text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-secondary)]'
                }`}
              >
                {node.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Node Context */}
      <div className="mt-3 rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface)] px-3 py-2 text-[11px] text-[var(--color-text-secondary)]">
        {activeItem.note}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* MAIN EXPORTED FEATURES SECTION                                             */
/* -------------------------------------------------------------------------- */
export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onUsePrompt,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isSectionVisible = useInView(sectionRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();
  const [canHoverPointer, setCanHoverPointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHoverPointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="features-section-heading"
      className="w-full scroll-mt-[68px] border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 py-16 sm:scroll-mt-[76px] sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeMinimal }}
            className="max-w-[540px]"
          >
            <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)]">
              WHAT MAKES MAVLY DIFFERENT
            </p>
            <h2
              id="features-section-heading"
              className="mt-3 text-[clamp(1.68rem,3.5vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-text-primary)] [text-wrap:balance]"
            >
              Everything you need to build better.
            </h2>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08, ease: easeMinimal }}
            className="max-w-[44ch] text-[15.5px] leading-[1.65] text-[var(--color-text-secondary)] sm:text-[16.5px] lg:pb-1"
          >
            From your first idea to a developer-ready website, Mavly brings your
            entire building experience together.
          </motion.p>
        </div>

        {/* Asymmetric 6-Feature Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {/* FEATURE 01 — Prompt-to-Website (Wide Flagship Card) */}
          <FeatureCardShell
            featured
            canHoverPointer={canHoverPointer}
            className="md:col-span-2 lg:col-span-8"
            delay={0.04}
            eyebrow="01 · Prompt-to-Website"
            title="Start with an idea."
            description="Describe what you imagine and turn your initial idea into a website."
          >
            {(isHovered) => (
              <PromptToWebsiteVisual
                onUsePrompt={onUsePrompt}
                isSectionVisible={isSectionVisible}
                isCardHovered={isHovered}
              />
            )}
          </FeatureCardShell>

          {/* FEATURE 02 — AI Website Generation */}
          <FeatureCardShell
            canHoverPointer={canHoverPointer}
            className="md:col-span-1 lg:col-span-4"
            delay={0.12}
            eyebrow="02 · AI Website Generation"
            title="Build with AI."
            description="Transform your instructions into website structures and implementation-ready code."
          >
            {(isHovered) => (
              <GenerationWorkspaceVisual isCardHovered={isHovered} />
            )}
          </FeatureCardShell>

          {/* FEATURE 03 — Live Website Preview */}
          <FeatureCardShell
            canHoverPointer={canHoverPointer}
            className="md:col-span-1 lg:col-span-5"
            delay={0.2}
            eyebrow="03 · Live Website Preview"
            title="See your website take shape."
            description="Preview your project visually while working on it."
          >
            {(isHovered) => <LivePreviewVisual isCardHovered={isHovered} />}
          </FeatureCardShell>

          {/* FEATURE 04 — Editable Codebase (Wide Code Stage) */}
          <FeatureCardShell
            featured
            canHoverPointer={canHoverPointer}
            className="md:col-span-2 lg:col-span-7"
            delay={0.28}
            eyebrow="04 · Editable Codebase"
            title="Your code. Your control."
            description="Keep your project structured and accessible so development can continue beyond the initial generation."
          >
            {() => (
              <EditableCodebaseVisual isSectionVisible={isSectionVisible} />
            )}
          </FeatureCardShell>

          {/* FEATURE 05 — Templates */}
          <FeatureCardShell
            canHoverPointer={canHoverPointer}
            className="md:col-span-1 lg:col-span-7"
            delay={0.36}
            eyebrow="05 · Templates"
            title="A faster way to start."
            description="Explore reusable website starting points and bring your ideas to life."
          >
            {(isHovered) => (
              <TemplatesVisual
                onUsePrompt={onUsePrompt}
                isCardHovered={isHovered}
              />
            )}
          </FeatureCardShell>

          {/* FEATURE 06 — Developer-Friendly Projects */}
          <FeatureCardShell
            canHoverPointer={canHoverPointer}
            className="md:col-span-1 lg:col-span-5"
            delay={0.44}
            eyebrow="06 · Developer-Friendly Projects"
            title="Built to grow with you."
            description="Create a foundation that developers can inspect, understand and extend as your project evolves."
          >
            {() => <DeveloperProjectsVisual />}
          </FeatureCardShell>
        </div>
      </div>
    </section>
  );
};
