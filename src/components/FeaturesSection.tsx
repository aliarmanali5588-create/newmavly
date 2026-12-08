import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Folder, FileCode2, Monitor, Smartphone } from 'lucide-react';
import homeBannerUrl from '../../HomeBanner.avif';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface FeaturesSectionProps {
  onUsePrompt: (promptText: string) => void;
}

/* Shared Stationary Bento Card Shell (no hover lift, soft diffuse click glow) */
interface FeatureCardShellProps {
  className?: string;
  delay?: number;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

const FeatureCardShell: React.FC<FeatureCardShellProps> = ({
  className = '',
  delay = 0,
  eyebrow,
  title,
  description,
  children,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [pulseId, setPulseId] = useState(0);

  const handleCardPointerDown = () => {
    if (!shouldReduceMotion) {
      setPulseId((prev) => prev + 1);
    }
  };

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5, delay, ease: easeMinimal }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              borderColor: 'rgba(87, 106, 90, 0.45)',
              boxShadow: '0 0 22px rgba(87, 106, 90, 0.07)',
            }
      }
      onPointerDown={handleCardPointerDown}
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-6 shadow-[0_6px_22px_-18px_rgba(24,28,25,0.08)] sm:p-7 ${className}`}
    >
      {/* Diffuse Forest Green click feedback behind content */}
      {pulseId > 0 && !shouldReduceMotion && (
        <motion.span
          key={pulseId}
          aria-hidden="true"
          initial={{
            opacity: 0.55,
            boxShadow: 'inset 0 0 24px rgba(87, 106, 90, 0.16)',
          }}
          animate={{
            opacity: 0,
            boxShadow: 'inset 0 0 36px rgba(87, 106, 90, 0)',
          }}
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] blur-[2px]"
        />
      )}

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div>
          <span className="text-[12px] font-medium text-[#576A5A]">
            {eyebrow}
          </span>
          <h3 className="mt-2 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#181C19] sm:text-[22px]">
            {title}
          </h3>
          <p className="mt-2 max-w-[46ch] text-[14.5px] leading-[1.6] text-[#424A43]">
            {description}
          </p>
        </div>

        <div className="w-full">{children}</div>
      </div>
    </motion.article>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 01 — Prompt-to-Website                                             */
/* -------------------------------------------------------------------------- */
const FEATURE_PROMPT_SAMPLE =
  'An editorial portfolio for a minimalist architecture and spatial design studio.';

const PromptToWebsiteVisual: React.FC<{
  onUsePrompt: (text: string) => void;
}> = ({ onUsePrompt }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedChars(FEATURE_PROMPT_SAMPLE.length);
      return;
    }
    if (!isInView) return;
    if (typedChars >= FEATURE_PROMPT_SAMPLE.length) return;

    const timer = window.setTimeout(
      () => setTypedChars((c) => c + 1),
      typedChars === 0 ? 220 : 26
    );
    return () => window.clearTimeout(timer);
  }, [isInView, shouldReduceMotion, typedChars]);

  const isDone = typedChars >= FEATURE_PROMPT_SAMPLE.length;

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3.5 sm:p-4"
    >
      <div
        className={`rounded-lg border bg-[#FFFFFF] p-3.5 transition-colors duration-300 ${
          isDone ? 'border-[#576A5A]/45' : 'border-[rgba(24,28,25,0.08)]'
        }`}
      >
        <p className="min-h-[48px] text-[13.5px] leading-[1.55] text-[#181C19]">
          <span>{FEATURE_PROMPT_SAMPLE.slice(0, typedChars)}</span>
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{
                duration: 0.95,
                repeat: Infinity,
                times: [0, 0.49, 0.5, 1],
                ease: 'linear',
              }}
              className="ml-[2px] inline-block h-[1em] w-[1.5px] translate-y-[2px] bg-[#576A5A]"
            />
          )}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(24,28,25,0.07)] pt-2.5">
          <div className="flex items-center gap-1.5 text-[12px] font-medium">
            {isDone ? (
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: easeMinimal }}
                className="inline-flex items-center gap-1.5 text-[#576A5A]"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Prompt ready</span>
              </motion.span>
            ) : (
              <span className="text-[#778078]">Composing brief</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onUsePrompt(FEATURE_PROMPT_SAMPLE)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-2.5 py-1 text-[12px] font-medium text-[#181C19] transition-colors duration-150 hover:border-[#576A5A] hover:text-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/25"
          >
            <span>Try prompt</span>
            <ArrowUpRight className="h-3 w-3" />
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
  { name: 'tokens.css', detail: 'Palette & spacing' },
  { name: 'Navbar.tsx', detail: 'Navigation bar' },
  { name: 'Hero.tsx', detail: 'Headline & layout' },
] as const;

const GenerationWorkspaceVisual: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3.5 sm:p-4"
    >
      {/* Prompt -> Structure Indicator */}
      <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-2.5">
        <span className="text-[12px] font-medium text-[#778078]">
          Illustrative structure
        </span>
        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#DEE5DD]">
          <motion.div
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={
              isInView || shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }
            }
            transition={{ duration: 0.9, delay: 0.15, ease: easeMinimal }}
            className="h-full w-full origin-left bg-[#576A5A]"
          />
        </div>
      </div>

      {/* Progressive File & Code Reveal */}
      <div className="mt-3 space-y-2">
        {GENERATED_MODULES.map((mod, idx) => (
          <motion.div
            key={mod.name}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{
              duration: 0.35,
              delay: 0.2 + idx * 0.16,
              ease: easeMinimal,
            }}
            className="flex items-center justify-between rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-3 py-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#576A5A]" />
              <span className="truncate text-[12.5px] font-medium text-[#181C19]">
                {mod.name}
              </span>
            </div>
            <span className="text-[11.5px] text-[#778078] whitespace-nowrap">
              {mod.detail}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 03 — Live Website Preview                                          */
/* -------------------------------------------------------------------------- */
const LivePreviewVisual: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3.5 sm:p-4"
    >
      {/* Browser Toolbar with Interactive Viewport Toggle */}
      <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
          <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
          <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
        </div>

        <div className="inline-flex items-center rounded-md border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-0.5">
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            aria-label="Desktop preview"
            className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors duration-150 ${
              viewportMode === 'desktop'
                ? 'bg-[#DEE5DD]/70 text-[#181C19]'
                : 'text-[#778078] hover:text-[#181C19]'
            }`}
          >
            <Monitor className="h-3 w-3" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setViewportMode('mobile')}
            aria-label="Mobile preview"
            className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors duration-150 ${
              viewportMode === 'mobile'
                ? 'bg-[#DEE5DD]/70 text-[#181C19]'
                : 'text-[#778078] hover:text-[#181C19]'
            }`}
          >
            <Smartphone className="h-3 w-3" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Responsive Frame Transition */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.45, delay: 0.15, ease: easeMinimal }}
        className="mt-3 flex justify-center"
      >
        <AnimatePresence mode="wait">
          {viewportMode === 'desktop' ? (
            <motion.div
              key="desktop"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: easeMinimal }}
              className="w-full rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-3"
            >
              <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.06)] pb-2">
                <span className="text-[10.5px] font-semibold text-[#181C19]">
                  Nordic Studio
                </span>
                <span className="rounded bg-[#576A5A] px-2 py-0.5 text-[9px] font-medium text-[#FFFFFF]">
                  Start
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-[1.25fr_1fr] gap-2.5">
                <div className="space-y-1 py-0.5">
                  <p className="text-[11px] font-semibold leading-tight text-[#181C19]">
                    Spaces built for calm focus.
                  </p>
                  <p className="text-[9.5px] leading-snug text-[#778078]">
                    Balanced grids and natural daylight.
                  </p>
                </div>
                <div className="flex flex-col justify-between rounded-md border border-[rgba(24,28,25,0.07)] bg-[#DEE5DD]/45 p-2">
                  <span className="text-[9px] font-medium text-[#576A5A]">
                    Monograph
                  </span>
                  <span className="text-[9.5px] font-semibold text-[#181C19]">
                    View index
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="mobile"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: easeMinimal }}
              className="w-[178px] rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-2.5"
            >
              <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.06)] pb-1.5">
                <span className="text-[10px] font-semibold text-[#181C19]">
                  Nordic Studio
                </span>
                <span className="rounded bg-[#576A5A] px-1.5 py-0.5 text-[8.5px] font-medium text-[#FFFFFF]">
                  Menu
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <p className="text-[10.5px] font-semibold leading-tight text-[#181C19]">
                  Spaces built for calm focus.
                </p>
                <div className="rounded border border-[rgba(24,28,25,0.06)] bg-[#DEE5DD]/45 px-2 py-1.5">
                  <span className="text-[8.5px] font-medium text-[#576A5A]">
                    View monograph
                  </span>
                </div>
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
const CODE_FILES: Record<string, string[]> = {
  'Hero.tsx': [
    'export function Hero() {',
    '  return (',
    '    <section className="bg-[#FAFAF8]">',
    '      <h1 className="text-[#181C19]">Build Websites.</h1>',
    '    </section>',
    '  );',
    '}',
  ],
  'App.tsx': [
    'import { Navbar } from "./Navbar";',
    'import { Hero } from "./Hero";',
    '',
    'export default function App() {',
    '  return <main><Navbar /><Hero /></main>;',
    '}',
  ],
  'index.css': [
    ':root {',
    '  --porcelain: #FAFAF8;',
    '  --forest: #576A5A;',
    '  --obsidian: #181C19;',
    '}',
  ],
};

const FILE_NAMES = Object.keys(CODE_FILES);

const EditableCodebaseVisual: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();
  const [activeFile, setActiveFile] = useState<string>('Hero.tsx');

  const lines = CODE_FILES[activeFile];

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 overflow-hidden rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] sm:grid-cols-[150px_1fr]"
    >
      {/* File Explorer */}
      <div className="border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3 sm:border-b-0 sm:border-r">
        <div className="mb-2 text-[11px] font-medium text-[#778078]">
          src / components
        </div>
        <div className="space-y-1">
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
                  delay: 0.1 + idx * 0.1,
                  ease: easeMinimal,
                }}
                onClick={() => setActiveFile(fileName)}
                className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] font-medium transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#DEE5DD]/70 text-[#181C19]'
                    : 'text-[#424A43] hover:bg-[#DEE5DD]/35 hover:text-[#181C19]'
                }`}
              >
                <FileCode2
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isSelected ? 'text-[#576A5A]' : 'text-[#778078]'
                  }`}
                />
                <span className="truncate">{fileName}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Code Panel */}
      <div className="bg-[#FFFFFF] p-3.5 font-mono text-[11.5px] leading-[1.65] overflow-x-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFile}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
          >
            {lines.map((line, i) => (
              <div key={`${activeFile}-${i}`} className="flex gap-3 whitespace-pre">
                <span className="w-4 select-none text-right text-[#778078]/70 tabular-nums">
                  {i + 1}
                </span>
                <span
                  className={
                    line.includes('export') ||
                    line.includes('import') ||
                    line.includes(':root')
                      ? 'text-[#576A5A] font-medium'
                      : line.includes('#')
                      ? 'text-[#181C19]'
                      : 'text-[#424A43]'
                  }
                >
                  {line || ' '}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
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
    hasImage: true,
    prompt:
      'An architectural studio portfolio with a spacious editorial hero, selected monographs, and private consultation inquiry.',
  },
  {
    id: 'saas',
    label: 'SaaS',
    title: 'Product Flagship',
    hasImage: false,
    prompt:
      'A luxury B2B SaaS homepage with calm porcelain surfaces, focused value proposition, and interactive product intake.',
  },
  {
    id: 'atelier',
    label: 'Atelier',
    title: 'Botanical Storefront',
    hasImage: true,
    prompt:
      'An editorial storefront for a minimalist botanical skincare atelier highlighting formulation purity and calm visual rhythm.',
  },
] as const;

const TemplatesVisual: React.FC<{ onUsePrompt: (text: string) => void }> = ({
  onUsePrompt,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = TEMPLATE_PRESETS[selectedIdx];

  return (
    <div className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(24,28,25,0.08)] pb-2.5">
        <div className="flex items-center gap-1">
          {TEMPLATE_PRESETS.map((preset, idx) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 ${
                selectedIdx === idx
                  ? 'bg-[#FFFFFF] text-[#181C19] border border-[rgba(24,28,25,0.10)]'
                  : 'border border-transparent text-[#778078] hover:text-[#181C19]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onUsePrompt(current.prompt)}
          className="inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-medium text-[#576A5A] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/25 rounded"
        >
          <span>Load starter</span>
          <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: easeMinimal }}
          className="mt-3 overflow-hidden rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF]"
        >
          {current.hasImage ? (
            <div className="relative h-[86px] w-full overflow-hidden border-b border-[rgba(24,28,25,0.06)]">
              <img
                src={homeBannerUrl}
                alt={`${current.title} layout preview`}
                decoding="async"
                className="h-full w-full object-cover object-center opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#FAFAF8]/20"
              />
            </div>
          ) : (
            <div className="flex h-[86px] flex-col justify-between border-b border-[rgba(24,28,25,0.06)] bg-[#FAFAF8] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#181C19]">
                  Launch Platform
                </span>
                <span className="rounded bg-[#576A5A] px-2 py-0.5 text-[8.5px] font-medium text-[#FFFFFF]">
                  Get started
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-2 py-1.5">
                  <span className="block text-[9px] font-medium text-[#181C19]">
                    Hero
                  </span>
                </div>
                <div className="rounded border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/55 px-2 py-1.5">
                  <span className="block text-[9px] font-medium text-[#576A5A]">
                    Features
                  </span>
                </div>
                <div className="rounded border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-2 py-1.5">
                  <span className="block text-[9px] font-medium text-[#181C19]">
                    Pricing
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between px-3 py-2.5">
            <span className="text-[12.5px] font-medium text-[#181C19]">
              {current.title}
            </span>
            <span className="text-[11px] text-[#778078]">Starting point</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FEATURE 06 — Developer-Friendly Projects                                   */
/* -------------------------------------------------------------------------- */
const PROJECT_TREE = [
  { label: 'src/', kind: 'folder', depth: 0 },
  { label: 'components/', kind: 'folder', depth: 1 },
  { label: 'Navbar.tsx · Hero.tsx · IdeaComposer.tsx', kind: 'file', depth: 2 },
  { label: 'App.tsx · index.css', kind: 'file', depth: 1 },
  { label: 'package.json · tsconfig.json', kind: 'file', depth: 0 },
] as const;

const DeveloperProjectsVisual: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3.5 sm:p-4"
    >
      <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-2.5 text-[11.5px] font-medium text-[#778078]">
        <span>Project structure</span>
        <span className="text-[#576A5A]">React · TypeScript</span>
      </div>

      <div className="mt-3 space-y-1.5">
        {PROJECT_TREE.map((node, idx) => (
          <motion.div
            key={node.label}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{
              duration: 0.3,
              delay: 0.14 + idx * 0.1,
              ease: easeMinimal,
            }}
            className={`flex items-center gap-2 text-[12px] ${
              node.depth === 0 ? 'pl-0' : node.depth === 1 ? 'pl-3.5' : 'pl-7'
            }`}
          >
            {node.kind === 'folder' ? (
              <Folder className="h-3.5 w-3.5 shrink-0 text-[#576A5A]" />
            ) : (
              <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#778078]" />
            )}
            <span
              className={`truncate ${
                node.kind === 'folder'
                  ? 'font-medium text-[#181C19]'
                  : 'text-[#424A43]'
              }`}
            >
              {node.label}
            </span>
          </motion.div>
        ))}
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      aria-labelledby="features-section-heading"
      className="w-full scroll-mt-[76px] border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Section Introduction */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="max-w-[620px]"
        >
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
            WHAT MAKES MAVLY DIFFERENT
          </p>
          <h2
            id="features-section-heading"
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#181C19]"
          >
            Everything you need to build better.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#424A43] sm:text-[17px]">
            From your first idea to a developer-ready website, Mavly brings your
            entire building experience together.
          </p>
        </motion.div>

        {/* Asymmetric 6-Feature Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {/* FEATURE 01 — Prompt-to-Website (Large Featured) */}
          <FeatureCardShell
            className="lg:col-span-7"
            delay={0.05}
            eyebrow="01 · Prompt-to-Website"
            title="Start with an idea."
            description="Describe what you imagine and turn your initial idea into a website."
          >
            <PromptToWebsiteVisual onUsePrompt={onUsePrompt} />
          </FeatureCardShell>

          {/* FEATURE 02 — AI Website Generation (Large Featured) */}
          <FeatureCardShell
            className="lg:col-span-5"
            delay={0.1}
            eyebrow="02 · AI Website Generation"
            title="Build with AI."
            description="Transform your instructions into website structures and implementation-ready code."
          >
            <GenerationWorkspaceVisual />
          </FeatureCardShell>

          {/* FEATURE 03 — Live Website Preview (Medium) */}
          <FeatureCardShell
            className="lg:col-span-5"
            delay={0.14}
            eyebrow="03 · Live Website Preview"
            title="See your website take shape."
            description="Preview your project visually while working on it."
          >
            <LivePreviewVisual />
          </FeatureCardShell>

          {/* FEATURE 04 — Editable Codebase (Medium) */}
          <FeatureCardShell
            className="lg:col-span-7"
            delay={0.18}
            eyebrow="04 · Editable Codebase"
            title="Your code. Your control."
            description="Keep your project structured and accessible so development can continue beyond the initial generation."
          >
            <EditableCodebaseVisual />
          </FeatureCardShell>

          {/* FEATURE 05 — Templates (Supporting) */}
          <FeatureCardShell
            className="lg:col-span-6"
            delay={0.22}
            eyebrow="05 · Templates"
            title="A faster way to start."
            description="Explore reusable website starting points and bring your ideas to life."
          >
            <TemplatesVisual onUsePrompt={onUsePrompt} />
          </FeatureCardShell>

          {/* FEATURE 06 — Developer-Friendly Projects (Supporting) */}
          <FeatureCardShell
            className="lg:col-span-6"
            delay={0.26}
            eyebrow="06 · Developer-Friendly Projects"
            title="Built to grow with you."
            description="Create a foundation that developers can inspect, understand and extend as your project evolves."
          >
            <DeveloperProjectsVisual />
          </FeatureCardShell>
        </div>
      </div>
    </section>
  );
};
