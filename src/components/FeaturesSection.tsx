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
          ? 'bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF] to-[#FAFAF8]/85'
          : 'bg-gradient-to-b from-[#FFFFFF] to-[#FAFAF8]/55'
      } ${
        isHovered && canHoverPointer
          ? 'border-[#576A5A]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_42px_-24px_rgba(24,28,25,0.16),0_4px_14px_-6px_rgba(87,106,90,0.09)]'
          : 'border-[rgba(24,28,25,0.09)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(24,28,25,0.04),0_10px_28px_-20px_rgba(24,28,25,0.10)]'
      } ${className}`}
    >
      {/* Subtle top hairline highlight */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-px transition-opacity duration-300 ${
          isHovered && canHoverPointer ? 'opacity-100' : 'opacity-45'
        } bg-gradient-to-r from-transparent via-[#576A5A]/30 to-transparent`}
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
              'radial-gradient(380px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(87, 106, 90, 0.055), transparent 68%)',
          }}
        />
      )}

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[12px] font-medium tracking-[0.02em] text-[#576A5A]">
              {eyebrow}
            </span>
          </div>
          <h3 className="mt-2.5 text-[20px] font-semibold leading-[1.2] tracking-[-0.022em] text-[#181C19] sm:text-[22px]">
            {title}
          </h3>
          <p className="mt-2 max-w-[46ch] text-[14.5px] leading-[1.6] text-[#424A43]">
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
      className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#F5F6F3]/85 p-3.5 shadow-[inset_0_1px_2px_rgba(24,28,25,0.03)] sm:p-4"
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
                className={`relative cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 whitespace-nowrap ${
                  active
                    ? 'text-[#181C19]'
                    : 'text-[#778078] hover:text-[#424A43]'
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
                    className="absolute inset-0 rounded-md border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(24,28,25,0.05)]"
                  />
                )}
                <span className="relative z-10">{preset.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-medium text-[#778078] tabular-nums">
          {typedChars}/{activePreset.text.length} chars
        </span>
      </div>

      {/* Elevated Composer Card */}
      <div
        className={`rounded-lg border bg-[#FFFFFF] p-3.5 transition-all duration-300 shadow-[0_2px_8px_-4px_rgba(24,28,25,0.06)] sm:p-4 ${
          isDone || isCardHovered
            ? 'border-[#576A5A]/40'
            : 'border-[rgba(24,28,25,0.09)]'
        }`}
      >
        <p className="min-h-[48px] text-[13.5px] leading-[1.6] text-[#181C19] sm:text-[14px]">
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
              className="ml-[2px] inline-block h-[0.95em] w-[1.5px] align-[-0.1em] bg-[#576A5A]"
            />
          )}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(24,28,25,0.07)] pt-3">
          <div className="flex items-center gap-1.5 text-[12px] font-medium">
            {isDone ? (
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: easeMinimal }}
                className="inline-flex items-center gap-1.5 text-[#576A5A]"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span>Prompt ready</span>
              </motion.span>
            ) : (
              <span className="text-[#778078]">Composing brief…</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onUsePrompt(activePreset.text)}
            className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] px-3 py-1.5 text-[12px] font-medium text-[#181C19] transition-all duration-150 hover:border-[#576A5A] hover:bg-[#576A5A] hover:text-[#FFFFFF] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 whitespace-nowrap"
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
      className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#F5F6F3]/85 p-3.5 shadow-[inset_0_1px_2px_rgba(24,28,25,0.03)] sm:p-4"
    >
      {/* Header & Progress Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(24,28,25,0.08)] pb-2.5">
        <span className="text-[11.5px] font-medium text-[#424A43]">
          {sequenceComplete ? 'Structure ready · 4 modules' : 'Illustrative structure'}
        </span>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#DEE5DD]">
            <motion.div
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              animate={
                isInView || shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }
              }
              transition={{ duration: 0.85, delay: 0.15, ease: easeMinimal }}
              className="h-full w-full origin-left bg-[#576A5A]"
            />
          </div>
          {sequenceComplete && (
            <Check className="h-3.5 w-3.5 text-[#576A5A]" strokeWidth={2.2} />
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
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 ${
                isSelected
                  ? 'border-[#576A5A]/35 bg-[#FFFFFF] shadow-[0_2px_8px_-4px_rgba(24,28,25,0.08)]'
                  : 'border-[rgba(24,28,25,0.07)] bg-[#FFFFFF]/80 hover:border-[rgba(24,28,25,0.16)] hover:bg-[#FFFFFF]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <FileCode2
                  className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                    isSelected || isCardHovered
                      ? 'text-[#576A5A]'
                      : 'text-[#778078]'
                  }`}
                />
                <span className="truncate text-[12.5px] font-medium text-[#181C19]">
                  {mod.name}
                </span>
              </div>
              <span className="ml-2 whitespace-nowrap text-[11px] text-[#778078]">
                {mod.detail}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Module Role */}
      <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] text-[#778078]">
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
      className="relative overflow-hidden rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#F5F6F3]/85 p-3.5 shadow-[inset_0_1px_2px_rgba(24,28,25,0.03)] sm:p-4"
    >
      {/* Subtle architectural hairline grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(rgba(87, 106, 90, 0.14) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Browser Toolbar with Interactive Viewport Toggle */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[rgba(24,28,25,0.08)] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.18)]" />
            <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.18)]" />
            <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.18)]" />
          </div>
          <span className="hidden text-[11px] font-medium text-[#778078] sm:inline">
            studio-horizon.mavly.xyz
          </span>
        </div>

        <div className="inline-flex items-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-0.5 shadow-[0_1px_2px_rgba(24,28,25,0.04)]">
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            aria-pressed={viewportMode === 'desktop'}
            aria-label="Desktop preview"
            className={`relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 ${
              viewportMode === 'desktop'
                ? 'text-[#181C19]'
                : 'text-[#778078] hover:text-[#181C19]'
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
                className="absolute inset-0 rounded-md bg-[#DEE5DD]/75"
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
            className={`relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 ${
              viewportMode === 'mobile'
                ? 'text-[#181C19]'
                : 'text-[#778078] hover:text-[#181C19]'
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
                className="absolute inset-0 rounded-md bg-[#DEE5DD]/75"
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
              className={`w-full rounded-lg border bg-[#FFFFFF] p-3.5 transition-colors duration-300 shadow-[0_6px_18px_-10px_rgba(24,28,25,0.12)] ${
                isCardHovered
                  ? 'border-[#576A5A]/35'
                  : 'border-[rgba(24,28,25,0.09)]'
              }`}
            >
              <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.06)] pb-2">
                <span className="text-[10.5px] font-semibold tracking-[0.02em] text-[#181C19]">
                  Nordic Studio
                </span>
                <div className="flex items-center gap-3 text-[9.5px] text-[#778078]">
                  <span className="hidden sm:inline">Projects</span>
                  <span className="rounded bg-[#576A5A] px-2 py-0.5 text-[9px] font-medium text-[#FFFFFF]">
                    Inquire
                  </span>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-[1.2fr_1fr] items-center gap-3">
                <div className="space-y-1.5">
                  <span className="block text-[9px] font-medium tracking-[0.06em] uppercase text-[#576A5A]">
                    Monograph 04
                  </span>
                  <p className="text-[11.5px] font-semibold leading-tight text-[#181C19]">
                    Spaces built for calm focus.
                  </p>
                  <p className="text-[9.5px] leading-snug text-[#778078]">
                    Balanced proportion &amp; daylight.
                  </p>
                </div>
                <div className="overflow-hidden rounded-md border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/35">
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
              className="w-[186px] rounded-xl border border-[rgba(24,28,25,0.14)] bg-[#FFFFFF] p-2.5 shadow-[0_8px_20px_-10px_rgba(24,28,25,0.16)]"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-1 w-8 rounded-full bg-[rgba(24,28,25,0.14)]"
              />
              <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.06)] pb-1.5">
                <span className="text-[10px] font-semibold text-[#181C19]">
                  Nordic Studio
                </span>
                <span className="rounded bg-[#576A5A] px-1.5 py-0.5 text-[8.5px] font-medium text-[#FFFFFF]">
                  Menu
                </span>
              </div>
              <div className="mt-2 space-y-2">
                <div className="aspect-[16/9] w-full overflow-hidden rounded border border-[rgba(24,28,25,0.07)] bg-[#DEE5DD]/35">
                  <img
                    src={architectureStudioImg}
                    alt="Mobile architectural pavilion preview"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-[10.5px] font-semibold leading-tight text-[#181C19]">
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
  keyword: 'font-medium text-[#576A5A]',
  symbol: 'font-medium text-[#181C19]',
  string: 'text-[#4C5E4F]',
  plain: 'text-[#778078]',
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
      className="overflow-hidden rounded-xl border border-[rgba(24,28,25,0.09)] bg-[#F5F6F3]/85 shadow-[inset_0_1px_2px_rgba(24,28,25,0.03)]"
    >
      {/* Top Editor Chrome */}
      <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-3.5 py-2 text-[11px]">
        <span className="font-mono font-medium text-[#424A43]">
          {spec.path}
        </span>
        <span className="text-[#778078]">{spec.language}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[152px_1fr]">
        {/* File Explorer */}
        <div className="border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8]/70 p-2.5 sm:border-b-0 sm:border-r">
          <div className="mb-1.5 px-2 text-[10.5px] font-medium tracking-[0.04em] uppercase text-[#778078]">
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
                  className={`relative flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 ${
                    isSelected
                      ? 'text-[#181C19]'
                      : 'text-[#424A43] hover:bg-[#DEE5DD]/35 hover:text-[#181C19]'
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
                      className="absolute inset-0 rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(24,28,25,0.04)]"
                    />
                  )}
                  <FileCode2
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                      isSelected ? 'text-[#576A5A]' : 'text-[#778078]'
                    }`}
                  />
                  <span className="relative z-10 truncate">{fileName}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Code Panel */}
        <div className="overflow-x-auto bg-[#FFFFFF] px-3 py-3 font-mono text-[11.5px] leading-[1.68]">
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
                      isActiveLine ? 'bg-[#DEE5DD]/25' : ''
                    }`}
                  >
                    <span className="w-4 select-none text-right text-[10.5px] text-[#778078]/65 tabular-nums">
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
                          className="ml-[2px] inline-block h-[0.95em] w-[1.5px] align-[-0.12em] bg-[#576A5A]"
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
    <div className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#F5F6F3]/85 p-3.5 shadow-[inset_0_1px_2px_rgba(24,28,25,0.03)] sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(24,28,25,0.08)] pb-2.5">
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
                className={`relative cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 whitespace-nowrap ${
                  isSelected
                    ? 'text-[#181C19]'
                    : 'text-[#778078] hover:text-[#181C19]'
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
                    className="absolute inset-0 rounded-md border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(24,28,25,0.05)]"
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
          className="group/btn inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[11.5px] font-medium text-[#576A5A] transition-colors hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/25 whitespace-nowrap"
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
          className="mt-3 overflow-hidden rounded-lg border border-[rgba(24,28,25,0.09)] bg-[#FFFFFF] shadow-[0_4px_14px_-8px_rgba(24,28,25,0.10)]"
        >
          {current.image ? (
            <div className="relative h-[106px] w-full overflow-hidden border-b border-[rgba(24,28,25,0.07)] bg-[#DEE5DD]/35">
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
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181C19]/15 via-transparent to-transparent"
              />
            </div>
          ) : (
            <div className="flex h-[106px] flex-col justify-between border-b border-[rgba(24,28,25,0.07)] bg-[#FAFAF8] p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-semibold tracking-[-0.01em] text-[#181C19]">
                  Launch Platform
                </span>
                <span className="rounded bg-[#576A5A] px-2 py-0.5 text-[9px] font-medium text-[#FFFFFF]">
                  Get started
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-2.5 py-2 shadow-[0_1px_2px_rgba(24,28,25,0.03)]">
                  <span className="block text-[9.5px] font-medium text-[#181C19]">
                    Hero
                  </span>
                  <span className="mt-0.5 block text-[8px] text-[#778078]">
                    Value prop
                  </span>
                </div>
                <div className="rounded-md border border-[#576A5A]/25 bg-[#DEE5DD]/55 px-2.5 py-2">
                  <span className="block text-[9.5px] font-medium text-[#576A5A]">
                    Features
                  </span>
                  <span className="mt-0.5 block text-[8px] text-[#424A43]">
                    Bento grid
                  </span>
                </div>
                <div className="rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-2.5 py-2 shadow-[0_1px_2px_rgba(24,28,25,0.03)]">
                  <span className="block text-[9.5px] font-medium text-[#181C19]">
                    Pricing
                  </span>
                  <span className="mt-0.5 block text-[8px] text-[#778078]">
                    Transparent
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
            <div>
              <span className="block text-[12.5px] font-semibold text-[#181C19]">
                {current.title}
              </span>
              <span className="block text-[11px] text-[#778078]">
                {current.subtitle}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#576A5A] whitespace-nowrap">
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
      className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#F5F6F3]/85 p-3.5 shadow-[inset_0_1px_2px_rgba(24,28,25,0.03)] sm:p-4"
    >
      <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-2.5 text-[11.5px] font-medium text-[#778078]">
        <span>Project structure</span>
        <span className="text-[#576A5A]">React · TypeScript</span>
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
              className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md py-1.5 pr-2.5 text-left text-[12px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 ${
                node.depth === 0
                  ? 'pl-2'
                  : node.depth === 1
                    ? 'pl-5'
                    : 'pl-8'
              } ${
                isSelected
                  ? 'bg-[#FFFFFF] text-[#181C19] shadow-[0_1px_2px_rgba(24,28,25,0.05)]'
                  : 'text-[#424A43] hover:bg-[#FFFFFF]/70 hover:text-[#181C19]'
              }`}
            >
              {node.kind === 'folder' ? (
                <>
                  {isFolderOpen ? (
                    <ChevronDown className="h-3 w-3 shrink-0 text-[#778078]" />
                  ) : (
                    <ChevronRight className="h-3 w-3 shrink-0 text-[#778078]" />
                  )}
                  {isFolderOpen ? (
                    <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[#576A5A]" />
                  ) : (
                    <Folder className="h-3.5 w-3.5 shrink-0 text-[#576A5A]" />
                  )}
                </>
              ) : (
                <FileCode2
                  className={`ml-3.5 h-3.5 w-3.5 shrink-0 ${
                    isSelected ? 'text-[#576A5A]' : 'text-[#778078]'
                  }`}
                />
              )}
              <span
                className={`truncate ${
                  node.kind === 'folder' || isSelected
                    ? 'font-medium text-[#181C19]'
                    : 'text-[#424A43]'
                }`}
              >
                {node.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Node Context */}
      <div className="mt-3 rounded-lg border border-[rgba(24,28,25,0.07)] bg-[#FFFFFF] px-3 py-2 text-[11px] text-[#424A43]">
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
      className="w-full scroll-mt-[76px] border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32"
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
            <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
              WHAT MAKES MAVLY DIFFERENT
            </p>
            <h2
              id="features-section-heading"
              className="mt-3 text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#181C19] [text-wrap:balance]"
            >
              Everything you need to build better.
            </h2>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08, ease: easeMinimal }}
            className="max-w-[44ch] text-[15.5px] leading-[1.65] text-[#424A43] sm:text-[16.5px] lg:pb-1"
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
