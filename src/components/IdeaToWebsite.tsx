import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const EXAMPLE_PROMPT = 'Build a modern project management website.';

interface BuildFileSpec {
  name: string;
  role: string;
  code: string;
}

const BUILD_FILES: readonly BuildFileSpec[] = [
  { name: 'index.css', role: 'Tokens', code: '--bg: #FAFAF8;' },
  { name: 'Navbar.tsx', role: 'Header', code: '<Nav links={3} />' },
  { name: 'Hero.tsx', role: 'Hero', code: '<Hero grid="12" />' },
  { name: 'App.tsx', role: 'Layout', code: '<App live={true} />' },
];

const FILE_RANGES = BUILD_FILES.reduce<
  Array<{ start: number; end: number; name: string; code: string }>
>((acc, file) => {
  const start = acc.length === 0 ? 0 : acc[acc.length - 1].end;
  const end = start + file.code.length;
  acc.push({ start, end, name: file.name, code: file.code });
  return acc;
}, []);

const TOTAL_CODE_CHARS =
  FILE_RANGES.length > 0 ? FILE_RANGES[FILE_RANGES.length - 1].end : 0;

type SequencePhase =
  | 'idle'
  | 'stage1-typing'
  | 'stage1-done'
  | 'stage2-typing'
  | 'stage2-done'
  | 'stage3-rendering'
  | 'complete';

const PHASE_ORDER: Record<SequencePhase, number> = {
  idle: 0,
  'stage1-typing': 1,
  'stage1-done': 2,
  'stage2-typing': 3,
  'stage2-done': 4,
  'stage3-rendering': 5,
  complete: 6,
};

function renderTypedCodeTokens(text: string): React.ReactNode {
  // Subtle Mavly-palette syntax emphasis without off-brand colors
  const match = text.match(/^([^:=<>/{}]+)(.*)$/);
  if (!match) return text;
  const [, head, tail] = match;
  return (
    <>
      <span className="text-[#576A5A]">{head}</span>
      <span className="text-[#181C19]">{tail}</span>
    </>
  );
}

export const IdeaToWebsite: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.22 });
  const shouldReduceMotion = useReducedMotion();

  const [phase, setPhase] = useState<SequencePhase>('idle');
  const [promptCount, setPromptCount] = useState(0);
  const [codeCount, setCodeCount] = useState(0);
  const [publishProgress, setPublishProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhase('complete');
      setPromptCount(EXAMPLE_PROMPT.length);
      setCodeCount(TOTAL_CODE_CHARS);
      setPublishProgress(1);
      return;
    }

    if (!isInView) return;

    let cancelled = false;
    let activeTimeout: number | null = null;
    let activeRaf: number | null = null;

    const clearPending = () => {
      if (activeTimeout !== null) {
        window.clearTimeout(activeTimeout);
        activeTimeout = null;
      }
      if (activeRaf !== null) {
        window.cancelAnimationFrame(activeRaf);
        activeRaf = null;
      }
    };

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        activeTimeout = window.setTimeout(() => {
          activeTimeout = null;
          resolve();
        }, ms);
      });

    const animateProgress = (durationMs: number, onTick: (p: number) => void) =>
      new Promise<void>((resolve) => {
        const startTime = performance.now();
        const step = (now: number) => {
          if (cancelled) return;
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / durationMs);
          onTick(progress);
          if (progress < 1) {
            activeRaf = window.requestAnimationFrame(step);
          } else {
            activeRaf = null;
            resolve();
          }
        };
        activeRaf = window.requestAnimationFrame(step);
      });

    const runSequence = async () => {
      // Initial beat before Stage 01 starts typing
      await wait(240);
      if (cancelled) return;

      // STAGE 01 — DESCRIBE: character-by-character prompt typing
      setPhase('stage1-typing');
      let lastPromptLen = 0;
      await animateProgress(1200, (p) => {
        const next = Math.round(p * EXAMPLE_PROMPT.length);
        if (next !== lastPromptLen) {
          lastPromptLen = next;
          setPromptCount(next);
        }
      });
      if (cancelled) return;

      setPromptCount(EXAMPLE_PROMPT.length);
      setPhase('stage1-done');

      // Pause briefly and animate Connector 1 -> 2 before Stage 02 starts
      await wait(520);
      if (cancelled) return;

      // STAGE 02 — GENERATE: character-by-character code synthesis + file checkmarks
      setPhase('stage2-typing');
      let lastCodeLen = 0;
      await animateProgress(2450, (p) => {
        const next = Math.round(p * TOTAL_CODE_CHARS);
        if (next !== lastCodeLen) {
          lastCodeLen = next;
          setCodeCount(next);
        }
      });
      if (cancelled) return;

      setCodeCount(TOTAL_CODE_CHARS);
      setPhase('stage2-done');

      // Pause briefly and animate Connector 2 -> 3 before Stage 03 starts
      await wait(520);
      if (cancelled) return;

      // STAGE 03 — LAUNCH: progressive browser preview render + publishing completion
      setPhase('stage3-rendering');
      await animateProgress(1450, (p) => {
        setPublishProgress(p);
      });
      if (cancelled) return;

      setPublishProgress(1);
      setPhase('complete');
    };

    runSequence();

    return () => {
      cancelled = true;
      clearPending();
    };
  }, [isInView, shouldReduceMotion]);

  const activePhase: SequencePhase = shouldReduceMotion ? 'complete' : phase;
  const activePromptCount = shouldReduceMotion
    ? EXAMPLE_PROMPT.length
    : promptCount;
  const activeCodeCount = shouldReduceMotion ? TOTAL_CODE_CHARS : codeCount;
  const activePublishProgress = shouldReduceMotion ? 1 : publishProgress;

  const phaseRank = PHASE_ORDER[activePhase];

  const stage1Typing = activePhase === 'stage1-typing';
  const stage1Complete = phaseRank >= PHASE_ORDER['stage1-done'];

  const stage2Active = phaseRank >= PHASE_ORDER['stage2-typing'];
  const stage2Typing = activePhase === 'stage2-typing';
  const stage2Complete = phaseRank >= PHASE_ORDER['stage2-done'];

  const stage3Active = phaseRank >= PHASE_ORDER['stage3-rendering'];
  const stage3Complete = activePhase === 'complete';

  const codeProgress =
    TOTAL_CODE_CHARS > 0 ? activeCodeCount / TOTAL_CODE_CHARS : 1;

  const displayedPrompt = EXAMPLE_PROMPT.slice(0, activePromptCount);

  // Stage 03 progressive reveal milestones during browser render
  const previewNavVisible = stage3Active && activePublishProgress >= 0.05;
  const previewHeroVisible = stage3Active && activePublishProgress >= 0.32;
  const previewCardsVisible = stage3Active && activePublishProgress >= 0.62;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="idea-to-website-heading"
      className="w-full border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={
            isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
          }
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="mx-auto max-w-[580px] text-center"
        >
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
            ILLUSTRATIVE WORKFLOW
          </p>
          <h2
            id="idea-to-website-heading"
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#181C19]"
          >
            From idea to website.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#424A43] sm:text-[17px]">
            Your idea is just the beginning. Mavly helps turn it into reality.
          </p>
        </motion.div>

        {/* Three-Stage Connected Journey with Layered Product Depth */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-0 lg:mt-16 lg:grid-cols-[1fr_48px_1.08fr_48px_1.08fr]">
          {/* STAGE 01 — DESCRIBE */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{ duration: 0.5, delay: 0.06, ease: easeMinimal }}
            className="flex flex-col"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span
                className={`text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                  stage1Typing || stage1Complete
                    ? 'text-[#181C19]'
                    : 'text-[#181C19]'
                }`}
              >
                01 — Describe
              </span>
              <motion.span
                initial={false}
                animate={{ opacity: stage1Complete ? 1 : 0 }}
                transition={{ duration: 0.25, ease: easeMinimal }}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#576A5A]"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Ready</span>
              </motion.span>
            </div>

            {/* Layered Composer Surface */}
            <div className="relative flex flex-1 flex-col">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 -bottom-1.5 top-2 rounded-2xl border border-[rgba(24,28,25,0.07)] bg-[#DEE5DD]/25"
              />
              <div
                className={`relative flex flex-1 flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-5 transition-colors duration-300 shadow-[0_8px_24px_-18px_rgba(24,28,25,0.10)] ${
                  stage1Complete
                    ? 'border-[#576A5A]/55'
                    : 'border-[rgba(24,28,25,0.10)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-3">
                    <span className="text-[12px] font-medium text-[#778078]">
                      Prompt composer
                    </span>
                    <span className="text-[11px] font-medium text-[#576A5A] tabular-nums">
                      {stage1Complete ? 'Brief locked' : 'Composing'}
                    </span>
                  </div>

                  <div
                    className={`mt-4 min-h-[110px] rounded-xl border p-3.5 transition-colors duration-300 ${
                      stage1Complete
                        ? 'border-[#576A5A]/30 bg-[#DEE5DD]/20'
                        : 'border-[rgba(24,28,25,0.08)] bg-[#FAFAF8]'
                    }`}
                  >
                    <p className="text-[14px] leading-[1.6] text-[#181C19]">
                      <span>{displayedPrompt}</span>
                      {!shouldReduceMotion &&
                        (activePhase === 'idle' || stage1Typing) && (
                          <motion.span
                            aria-hidden="true"
                            animate={{ opacity: [1, 1, 0, 0] }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              times: [0, 0.49, 0.5, 1],
                              ease: 'linear',
                            }}
                            className="ml-[2px] inline-block h-[1.05em] w-[1.5px] translate-y-[2px] bg-[#576A5A]"
                          />
                        )}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[rgba(24,28,25,0.07)] pt-3">
                  <div className="flex items-center gap-2 text-[11.5px] text-[#778078]">
                    <span>Layout</span>
                    <span aria-hidden="true">·</span>
                    <span>Tokens</span>
                    <span aria-hidden="true">·</span>
                    <span>Copy</span>
                  </div>
                  <div
                    className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors duration-300 ${
                      stage1Complete
                        ? 'bg-[#576A5A] text-[#FFFFFF]'
                        : 'bg-[#DEE5DD] text-[#424A43]'
                    }`}
                  >
                    Build
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CONNECTOR 1 -> 2 */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center py-4 lg:py-0 lg:pt-7"
          >
            <div className="relative hidden h-[1.5px] w-full bg-[rgba(24,28,25,0.10)] lg:block">
              <motion.div
                initial={false}
                animate={{ scaleX: stage1Complete ? 1 : 0 }}
                transition={{ duration: 0.38, ease: easeMinimal }}
                className="h-full w-full origin-left bg-[#576A5A]"
              />
            </div>
            <div className="relative h-10 w-[1.5px] bg-[rgba(24,28,25,0.10)] lg:hidden">
              <motion.div
                initial={false}
                animate={{ scaleY: stage1Complete ? 1 : 0 }}
                transition={{ duration: 0.38, ease: easeMinimal }}
                className="h-full w-full origin-top bg-[#576A5A]"
              />
            </div>
          </div>

          {/* STAGE 02 — GENERATE */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{ duration: 0.5, delay: 0.14, ease: easeMinimal }}
            className="flex flex-col"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span
                className={`text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                  stage2Active ? 'text-[#576A5A]' : 'text-[#181C19]'
                }`}
              >
                02 — Generate
              </span>
              <span className="min-w-[72px] text-right text-[12px] font-medium text-[#778078] tabular-nums">
                {stage2Complete
                  ? 'Structured'
                  : stage2Typing
                  ? 'Assembling'
                  : 'Queued'}
              </span>
            </div>

            {/* Layered Workspace Card with Subtle Perspective */}
            <div className="relative flex flex-1 flex-col">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 -bottom-1.5 top-2 rounded-2xl border border-[rgba(24,28,25,0.07)] bg-[#DEE5DD]/25"
              />
              <div
                className={`relative flex flex-1 flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-5 transition-colors duration-300 shadow-[0_8px_24px_-18px_rgba(24,28,25,0.10)] ${
                  stage2Active
                    ? 'border-[#576A5A]/45'
                    : 'border-[rgba(24,28,25,0.10)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-3">
                    <span className="text-[12px] font-medium text-[#778078]">
                      Component synthesis
                    </span>
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#DEE5DD]">
                      <motion.div
                        initial={false}
                        animate={{
                          scaleX: stage2Active ? codeProgress : 0,
                        }}
                        transition={{ duration: 0.08, ease: 'linear' }}
                        className="h-full w-full origin-left bg-[#576A5A]"
                      />
                    </div>
                  </div>

                  {/* Split Mini-Workspace: Sequential File Tree + Live Code Synthesis */}
                  <div className="mt-1 grid grid-cols-[124px_1fr] gap-3">
                    <div className="space-y-2 rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-2.5">
                      {FILE_RANGES.map((file) => {
                        const fileStarted =
                          stage2Active && activeCodeCount > file.start;
                        const fileCompleted =
                          stage2Active && activeCodeCount >= file.end;
                        const fileActive =
                          stage2Typing && fileStarted && !fileCompleted;

                        return (
                          <div
                            key={file.name}
                            className={`flex items-center justify-between gap-1.5 transition-opacity duration-200 ${
                              fileStarted ? 'opacity-100' : 'opacity-35'
                            }`}
                          >
                            <span
                              className={`truncate font-mono text-[10.5px] font-medium transition-colors duration-200 ${
                                fileActive ? 'text-[#576A5A]' : 'text-[#181C19]'
                              }`}
                            >
                              {file.name}
                            </span>
                            <motion.span
                              initial={false}
                              animate={{
                                opacity: fileCompleted ? 1 : 0.25,
                                scale: fileCompleted ? 1 : 0.85,
                              }}
                              transition={{ duration: 0.2, ease: easeMinimal }}
                              className="inline-flex shrink-0"
                            >
                              <Check
                                className={`h-2.5 w-2.5 transition-colors duration-200 ${
                                  fileCompleted
                                    ? 'text-[#576A5A]'
                                    : 'text-[#778078]'
                                }`}
                              />
                            </motion.span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Character-by-Character Code Synthesis + Structure Layer Pills */}
                    <div className="flex flex-col justify-between rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-2.5">
                      <div className="space-y-1 font-mono text-[9.5px] leading-[1.45]">
                        {FILE_RANGES.map((file, idx) => {
                          const charsInFile = Math.max(
                            0,
                            Math.min(
                              file.code.length,
                              activeCodeCount - file.start
                            )
                          );
                          const slice = stage2Active
                            ? file.code.slice(0, charsInFile)
                            : '';
                          const isLineTyping =
                            stage2Typing &&
                            ((activeCodeCount >= file.start &&
                              activeCodeCount < file.end) ||
                              (idx === 0 && activeCodeCount === 0));

                          return (
                            <div
                              key={file.name}
                              className="flex h-[15px] items-center whitespace-nowrap"
                            >
                              <span className="mr-1.5 select-none text-[8.5px] text-[#778078]/65 tabular-nums">
                                {idx + 1}
                              </span>
                              <span>
                                {slice ? (
                                  renderTypedCodeTokens(slice)
                                ) : (
                                  <span className="text-transparent select-none">
                                    .
                                  </span>
                                )}
                                {!shouldReduceMotion && isLineTyping && (
                                  <motion.span
                                    aria-hidden="true"
                                    animate={{ opacity: [1, 1, 0, 0] }}
                                    transition={{
                                      duration: 0.75,
                                      repeat: Infinity,
                                      times: [0, 0.49, 0.5, 1],
                                      ease: 'linear',
                                    }}
                                    className="ml-[1px] inline-block h-[10px] w-[1.5px] translate-y-[1.5px] bg-[#576A5A]"
                                  />
                                )}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-1 border-t border-[rgba(24,28,25,0.08)] pt-2">
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[8.5px] font-medium transition-colors duration-200 ${
                            stage2Active &&
                            activeCodeCount >= FILE_RANGES[1].end
                              ? 'border-[#576A5A]/25 bg-[#FFFFFF] text-[#181C19]'
                              : 'border-transparent bg-transparent text-[#778078]/60'
                          }`}
                        >
                          Planflow
                        </span>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[8.5px] font-medium transition-colors duration-200 ${
                            stage2Active &&
                            activeCodeCount >= FILE_RANGES[2].end
                              ? 'border-[#576A5A]/25 bg-[#DEE5DD]/55 text-[#181C19]'
                              : 'border-transparent bg-transparent text-[#778078]/60'
                          }`}
                        >
                          Hero &amp; Grid
                        </span>
                        <span
                          className={`text-[8px] font-medium transition-colors duration-200 ${
                            stage2Complete
                              ? 'text-[#576A5A]'
                              : 'text-[#778078]/60'
                          }`}
                        >
                          {stage2Complete ? 'Synced' : 'Building'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[rgba(24,28,25,0.07)] pt-3 text-[11.5px] text-[#778078]">
                  <span>React &amp; TypeScript</span>
                  <span className="text-[#424A43]">Porcelain · DM Sans</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CONNECTOR 2 -> 3 */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center py-4 lg:py-0 lg:pt-7"
          >
            <div className="relative hidden h-[1.5px] w-full bg-[rgba(24,28,25,0.10)] lg:block">
              <motion.div
                initial={false}
                animate={{ scaleX: stage2Complete ? 1 : 0 }}
                transition={{ duration: 0.38, ease: easeMinimal }}
                className="h-full w-full origin-left bg-[#576A5A]"
              />
            </div>
            <div className="relative h-10 w-[1.5px] bg-[rgba(24,28,25,0.10)] lg:hidden">
              <motion.div
                initial={false}
                animate={{ scaleY: stage2Complete ? 1 : 0 }}
                transition={{ duration: 0.38, ease: easeMinimal }}
                className="h-full w-full origin-top bg-[#576A5A]"
              />
            </div>
          </div>

          {/* STAGE 03 — LAUNCH (Layered Browser Presentation) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{ duration: 0.5, delay: 0.22, ease: easeMinimal }}
            className="flex flex-col"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span
                className={`text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                  stage3Active ? 'text-[#576A5A]' : 'text-[#181C19]'
                }`}
              >
                03 — Launch
              </span>
              <span className="inline-flex min-w-[80px] items-center justify-end gap-1 text-[12px] font-medium tabular-nums">
                {stage3Complete ? (
                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.28, ease: easeMinimal }}
                    className="inline-flex items-center gap-1 text-[#576A5A]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Published</span>
                  </motion.span>
                ) : stage3Active ? (
                  <span className="text-[#778078]">Publishing...</span>
                ) : (
                  <span className="text-[#778078]/65">Standby</span>
                )}
              </span>
            </div>

            {/* Layered 3D Browser Window */}
            <div
              className="relative flex flex-1 flex-col"
              style={{ perspective: '1200px' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 -bottom-1.5 top-2 rounded-2xl border border-[rgba(24,28,25,0.07)] bg-[#DEE5DD]/30"
              />
              <div
                className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border bg-[#FFFFFF] transition-colors duration-300 shadow-[0_10px_28px_-18px_rgba(24,28,25,0.12)] ${
                  stage3Complete
                    ? 'border-[#576A5A]/55'
                    : stage3Active
                    ? 'border-[#576A5A]/35'
                    : 'border-[rgba(24,28,25,0.10)]'
                }`}
                style={{
                  transform: shouldReduceMotion
                    ? undefined
                    : 'rotateX(1deg) translateZ(0)',
                }}
              >
                {/* Browser Chrome with Hairline Publish Progress */}
                <div className="relative flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
                    <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
                    <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
                  </div>
                  <span className="rounded border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-2.5 py-0.5 text-[10.5px] text-[#778078]">
                    demo-preview.mavly.site
                  </span>
                  <span className="w-6" aria-hidden="true" />
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      scaleX: stage3Active ? activePublishProgress : 0,
                      opacity: stage3Active && !stage3Complete ? 1 : 0,
                    }}
                    transition={{ duration: 0.12, ease: 'linear' }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#576A5A]"
                  />
                </div>

                {/* Miniature Finished Website Preview */}
                <div className="flex flex-1 flex-col justify-between bg-[#FFFFFF] p-4">
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: previewNavVisible ? 1 : 0.2,
                      y: previewNavVisible || shouldReduceMotion ? 0 : 4,
                    }}
                    transition={{ duration: 0.35, ease: easeMinimal }}
                    className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-2.5"
                  >
                    <span className="text-[11px] font-semibold tracking-tight text-[#181C19]">
                      Planflow
                    </span>
                    <div className="flex items-center gap-2.5 text-[10px] text-[#778078]">
                      <span>Product</span>
                      <span>Roadmap</span>
                      <span className="rounded bg-[#576A5A] px-2 py-0.5 font-medium text-[#FFFFFF]">
                        Start
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: previewHeroVisible ? 1 : 0.16,
                      y: previewHeroVisible || shouldReduceMotion ? 0 : 5,
                    }}
                    transition={{ duration: 0.38, ease: easeMinimal }}
                    className="my-3.5 text-center"
                  >
                    <p className="text-[13.5px] font-semibold leading-tight tracking-[-0.02em] text-[#181C19]">
                      Clarity for every project milestone.
                    </p>
                    <p className="mx-auto mt-1.5 max-w-[210px] text-[10px] leading-[1.45] text-[#778078]">
                      Organize timelines, sprints, and team handoffs in one calm
                      workspace.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: previewCardsVisible ? 1 : 0.16,
                      y: previewCardsVisible || shouldReduceMotion ? 0 : 5,
                    }}
                    transition={{ duration: 0.38, ease: easeMinimal }}
                    className="grid grid-cols-2 gap-2"
                  >
                    <div className="rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-2.5">
                      <div className="text-[10px] font-medium text-[#181C19]">
                        Release Schedule
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#DEE5DD]">
                        <motion.div
                          initial={false}
                          animate={{
                            scaleX: previewCardsVisible ? 0.75 : 0,
                          }}
                          transition={{ duration: 0.45, ease: easeMinimal }}
                          className="h-full w-full origin-left rounded-full bg-[#576A5A]"
                        />
                      </div>
                    </div>
                    <div className="rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/40 p-2.5">
                      <div className="text-[10px] font-medium text-[#181C19]">
                        Design Tokens
                      </div>
                      <div className="mt-1.5 flex items-center gap-1 text-[9.5px] font-medium text-[#576A5A]">
                        <Check className="h-2.5 w-2.5" />
                        <span>Synced</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
