import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, FileCode2, Folder } from 'lucide-react';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

const BEGINNER_PROMPT = 'Build a modern SaaS website for managing projects.';

interface ExplorerFile {
  id: string;
  name: string;
  folder: string;
  lines: string[];
}

const EXPLORER_FILES: ExplorerFile[] = [
  {
    id: 'Hero.tsx',
    name: 'Hero.tsx',
    folder: 'src/components',
    lines: [
      'export function Hero() {',
      '  return (',
      '    <section className="bg-[#FAFAF8] py-20">',
      '      <h1 className="text-[#181C19] font-semibold">',
      '        Manage projects with clarity.',
      '      </h1>',
      '      <button className="bg-[#576A5A] text-white">',
      '        Start project',
      '      </button>',
      '    </section>',
      '  );',
      '}',
    ],
  },
  {
    id: 'Navbar.tsx',
    name: 'Navbar.tsx',
    folder: 'src/components',
    lines: [
      'export function Navbar() {',
      '  return (',
      '    <header className="border-b border-[#181C19]/10">',
      '      <span>Planflow</span>',
      '      <nav>Features · Pricing</nav>',
      '    </header>',
      '  );',
      '}',
    ],
  },
  {
    id: 'App.tsx',
    name: 'App.tsx',
    folder: 'src',
    lines: [
      'import { Navbar } from "./components/Navbar";',
      'import { Hero } from "./components/Hero";',
      '',
      'export default function App() {',
      '  return <div className="bg-[#FAFAF8]"><Navbar /><Hero /></div>;',
      '}',
    ],
  },
  {
    id: 'index.css',
    name: 'index.css',
    folder: 'src',
    lines: [
      '@import "tailwindcss";',
      ':root {',
      '  --porcelain: #FAFAF8;',
      '  --forest: #576A5A;',
      '  --obsidian: #181C19;',
      '}',
    ],
  },
];

export const DeveloperFriendlyCode: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.16 });
  const shouldReduceMotion = useReducedMotion();

  // Choreographed stages:
  // 0: waiting, 1: typing stage 1, 2: stage 1 ready + connector 1,
  // 3: stage 2 folders/code/preview, 4: connector 2 + stage 3 initial,
  // 5: stage 3 developer edit applied
  const [step, setStep] = useState(0);
  const [typedCount, setTypedCount] = useState(0);
  const [selectedFileId, setSelectedFileId] = useState<string>('Hero.tsx');
  const [devEditApplied, setDevEditApplied] = useState(false);

  // Reduced motion fallback: immediately reveal completed state
  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedCount(BEGINNER_PROMPT.length);
      setStep(5);
      setDevEditApplied(true);
    }
  }, [shouldReduceMotion]);

  // Trigger sequence once on viewport entry
  useEffect(() => {
    if (shouldReduceMotion || !isInView || step !== 0) return;
    const t = window.setTimeout(() => setStep(1), 200);
    return () => window.clearTimeout(t);
  }, [isInView, shouldReduceMotion, step]);

  // Stage 1 character typing
  useEffect(() => {
    if (shouldReduceMotion || step !== 1) return;
    if (typedCount < BEGINNER_PROMPT.length) {
      const t = window.setTimeout(() => setTypedCount((c) => c + 1), 24);
      return () => window.clearTimeout(t);
    }
    const done = window.setTimeout(() => setStep(2), 280);
    return () => window.clearTimeout(done);
  }, [shouldReduceMotion, step, typedCount]);

  // Advance stages 2 -> 3 -> 4 -> 5
  useEffect(() => {
    if (shouldReduceMotion) return;
    if (step === 2) {
      const t = window.setTimeout(() => setStep(3), 500);
      return () => window.clearTimeout(t);
    }
    if (step === 3) {
      const t = window.setTimeout(() => setStep(4), 1100);
      return () => window.clearTimeout(t);
    }
    if (step === 4) {
      const t = window.setTimeout(() => {
        setStep(5);
        setDevEditApplied(true);
      }, 900);
      return () => window.clearTimeout(t);
    }
  }, [shouldReduceMotion, step]);

  const stage1Ready = step >= 2;
  const stage2Active = step >= 3;
  const stage3Active = step >= 4;

  const activeFile =
    EXPLORER_FILES.find((f) => f.id === selectedFileId) ?? EXPLORER_FILES[0];

  return (
    <section
      ref={containerRef}
      aria-labelledby="developer-friendly-heading"
      className="w-full border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* Section Introduction */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={
            isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
          }
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="max-w-[660px]"
        >
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
            BUILT FOR EVERY STAGE
          </p>
          <h2
            id="developer-friendly-heading"
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#181C19]"
          >
            Simple enough to start. Powerful enough to grow.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#181C19] font-medium sm:text-[17px]">
            Start with an idea. Continue with real code.
          </p>
          <p className="mt-2 text-[15.5px] leading-[1.65] text-[#424A43] sm:text-[16.5px]">
            Mavly makes website creation approachable for beginners while keeping
            projects structured and accessible for developers to understand,
            customize and extend.
          </p>
        </motion.div>

        {/* Main Connected Three-Stage Workspace Composition */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-0 md:grid-cols-2 md:gap-6 lg:mt-16 lg:grid-cols-[minmax(250px,0.85fr)_34px_minmax(440px,1.55fr)_34px_minmax(265px,0.9fr)] lg:gap-0">
          {/* ================================================================ */}
          {/* STAGE 01 — THE BEGINNER                                          */}
          {/* ================================================================ */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{ duration: 0.45, delay: 0.08, ease: easeMinimal }}
            className="flex flex-col"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-[12.5px] font-medium text-[#181C19]">
                01 · Start with an idea
              </span>
              <span className="text-[11.5px] text-[#778078]">No code needed</span>
            </div>

            <div
              className={`flex flex-1 flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-4 transition-colors duration-200 ${
                stage1Ready
                  ? 'border-[#576A5A]/50'
                  : 'border-[rgba(24,28,25,0.10)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-2.5">
                  <span className="text-[11.5px] font-medium text-[#778078]">
                    Mavly Composer
                  </span>
                  <motion.span
                    initial={false}
                    animate={{ opacity: stage1Ready ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: easeMinimal }}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#576A5A]"
                  >
                    <Check className="h-3 w-3" />
                    <span>Ready</span>
                  </motion.span>
                </div>

                {/* Focused Prompt Surface */}
                <div
                  className={`mt-3.5 min-h-[116px] rounded-xl border p-3.5 transition-colors duration-200 ${
                    stage1Ready
                      ? 'border-[#576A5A]/45 bg-[#DEE5DD]/20'
                      : 'border-[#576A5A]/30 bg-[#FAFAF8]'
                  }`}
                >
                  <p className="text-[13.5px] leading-[1.6] text-[#181C19]">
                    <span>{BEGINNER_PROMPT.slice(0, typedCount)}</span>
                    {!shouldReduceMotion && step === 1 && (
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

              <div className="mt-4 flex items-center justify-between pt-2">
                <span className="text-[11.5px] text-[#778078]">
                  Plain language input
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors duration-200 ${
                    stage1Ready
                      ? 'bg-[#576A5A] text-[#FFFFFF]'
                      : 'bg-[#DEE5DD] text-[#424A43]'
                  }`}
                >
                  <span>Build</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </motion.div>

          {/* CONNECTOR 1 -> 2 */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center py-3.5 md:hidden lg:flex lg:py-0 lg:pt-7"
          >
            <div className="relative hidden h-[1.5px] w-full bg-[rgba(24,28,25,0.10)] lg:block">
              <motion.div
                initial={false}
                animate={{ scaleX: stage1Ready ? 1 : 0 }}
                transition={{ duration: 0.42, ease: easeMinimal }}
                className="h-full w-full origin-left bg-[#576A5A]"
              />
            </div>
            <div className="relative h-8 w-[1.5px] bg-[rgba(24,28,25,0.10)] lg:hidden">
              <motion.div
                initial={false}
                animate={{ scaleY: stage1Ready ? 1 : 0 }}
                transition={{ duration: 0.42, ease: easeMinimal }}
                className="h-full w-full origin-top bg-[#576A5A]"
              />
            </div>
          </div>

          {/* ================================================================ */}
          {/* STAGE 02 — THE GENERATED PROJECT (Largest Central Workspace)     */}
          {/* ================================================================ */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{ duration: 0.45, delay: 0.14, ease: easeMinimal }}
            className="flex flex-col"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span
                className={`text-[12.5px] font-medium transition-colors duration-200 ${
                  stage2Active ? 'text-[#576A5A]' : 'text-[#181C19]'
                }`}
              >
                02 · A structured foundation
              </span>
              <span className="text-[11.5px] text-[#778078]">
                Illustrative workspace · React &amp; TypeScript
              </span>
            </div>

            <div
              className="relative flex flex-1 flex-col"
              style={{ perspective: '1400px' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 -bottom-2 top-2.5 rounded-2xl border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/35"
              />
              <div
                className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border bg-[#FFFFFF] transition-colors duration-200 shadow-[0_12px_32px_-20px_rgba(24,28,25,0.12)] ${
                  stage2Active
                    ? 'border-[#576A5A]/45'
                    : 'border-[rgba(24,28,25,0.10)]'
                }`}
                style={{
                  transform: shouldReduceMotion
                    ? undefined
                    : 'rotateX(0.8deg) translateZ(0)',
                }}
              >
              {/* Workspace Top Chrome */}
              <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
                  <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
                  <span className="h-2 w-2 rounded-full bg-[rgba(24,28,25,0.16)]" />
                </div>
                <span className="text-[11.5px] font-medium text-[#778078]">
                  {activeFile.folder}/{activeFile.name}
                </span>
                <span className="text-[11px] font-medium text-[#576A5A]">
                  {stage2Active ? 'Structured' : 'Waiting'}
                </span>
              </div>

              {/* Three-Pane Workspace: File Tree + Code Editor + Mini Preview */}
              <div className="grid flex-1 grid-cols-1 sm:grid-cols-[138px_1fr] xl:grid-cols-[136px_1.25fr_1fr]">
                {/* File Explorer */}
                <div className="border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3 sm:border-b-0 sm:border-r">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#181C19]">
                    <Folder className="h-3.5 w-3.5 text-[#576A5A]" />
                    <span>src/</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 pl-2.5 text-[11px] font-medium text-[#424A43]">
                    <Folder className="h-3 w-3 text-[#576A5A]" />
                    <span>components/</span>
                  </div>

                  <div className="mt-2 space-y-1">
                    {EXPLORER_FILES.map((file, idx) => {
                      const isSelected = file.id === activeFile.id;
                      const isComponent = file.folder.includes('components');
                      return (
                        <motion.button
                          key={file.id}
                          type="button"
                          initial={shouldReduceMotion ? false : { opacity: 0 }}
                          animate={
                            stage2Active || shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0.3 }
                          }
                          transition={{
                            duration: 0.28,
                            delay: stage2Active ? idx * 0.1 : 0,
                            ease: easeMinimal,
                          }}
                          onClick={() => setSelectedFileId(file.id)}
                          className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md py-1 pr-2 text-left text-[11.5px] font-medium transition-colors duration-150 ${
                            isComponent ? 'pl-4' : 'pl-2'
                          } ${
                            isSelected
                              ? 'bg-[#DEE5DD]/75 text-[#181C19]'
                              : 'text-[#424A43] hover:bg-[#DEE5DD]/35 hover:text-[#181C19]'
                          }`}
                        >
                          <FileCode2
                            className={`h-3 w-3 shrink-0 ${
                              isSelected ? 'text-[#576A5A]' : 'text-[#778078]'
                            }`}
                          />
                          <span className="truncate">{file.name}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Central Code Editor */}
                <div className="border-b border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-3.5 font-mono text-[11px] leading-[1.65] overflow-x-auto xl:border-b-0 xl:border-r">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFile.id}
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.18, ease: easeMinimal }}
                    >
                      {activeFile.lines.map((line, i) => (
                        <motion.div
                          key={`${activeFile.id}-${i}`}
                          initial={shouldReduceMotion ? false : { opacity: 0 }}
                          animate={
                            stage2Active || shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0.25 }
                          }
                          transition={{
                            duration: 0.25,
                            delay: stage2Active ? i * 0.045 : 0,
                            ease: easeMinimal,
                          }}
                          className="flex gap-2.5 whitespace-pre"
                        >
                          <span className="w-4 select-none text-right text-[#778078]/65 tabular-nums">
                            {i + 1}
                          </span>
                          <span
                            className={
                              line.includes('export') ||
                              line.includes('import') ||
                              line.includes(':root')
                                ? 'font-medium text-[#576A5A]'
                                : line.includes('Manage projects') ||
                                  line.includes('Planflow')
                                ? 'text-[#181C19] font-medium'
                                : 'text-[#424A43]'
                            }
                          >
                            {line || ' '}
                          </span>
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Embedded Miniature Website Preview Panel */}
                <div className="flex flex-col justify-between bg-[#FAFAF8] p-3.5 sm:col-span-2 md:col-span-1 lg:col-span-2 xl:col-span-1">
                  <div className="flex items-center justify-between text-[10.5px] font-medium text-[#778078]">
                    <span>Preview</span>
                    <span>Responsive</span>
                  </div>

                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, clipPath: 'inset(0 0 20% 0)' }
                    }
                    animate={
                      stage2Active || shouldReduceMotion
                        ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
                        : { opacity: 0.25, clipPath: 'inset(0 0 20% 0)' }
                    }
                    transition={{ duration: 0.55, delay: 0.25, ease: easeMinimal }}
                    className="my-2.5 rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-3"
                  >
                    <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.06)] pb-2">
                      <span className="text-[10px] font-semibold text-[#181C19]">
                        Planflow
                      </span>
                      <span className="text-[9px] font-medium text-[#576A5A]">
                        Workspace
                      </span>
                    </div>
                    <p className="mt-2.5 text-[11.5px] font-semibold leading-tight text-[#181C19]">
                      Manage projects with clarity.
                    </p>
                    <div className="mt-2 inline-block rounded bg-[#576A5A] px-2 py-1 text-[9.5px] font-medium text-[#FFFFFF]">
                      Start project
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                      <div className="rounded border border-[rgba(24,28,25,0.07)] bg-[#FAFAF8] px-2 py-1 text-[8.5px] font-medium text-[#424A43]">
                        Milestones
                      </div>
                      <div className="rounded border border-[rgba(24,28,25,0.07)] bg-[#DEE5DD]/45 px-2 py-1 text-[8.5px] font-medium text-[#576A5A]">
                        Timeline
                      </div>
                    </div>
                  </motion.div>

                  <span className="text-[10.5px] text-[#778078]">
                    Component hierarchy ready
                  </span>
                </div>
              </div>
              </div>
            </div>
          </motion.div>

          {/* CONNECTOR 2 -> 3 */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center py-3.5 md:hidden lg:flex lg:py-0 lg:pt-7"
          >
            <div className="relative hidden h-[1.5px] w-full bg-[rgba(24,28,25,0.10)] lg:block">
              <motion.div
                initial={false}
                animate={{ scaleX: stage3Active ? 1 : 0 }}
                transition={{ duration: 0.42, ease: easeMinimal }}
                className="h-full w-full origin-left bg-[#576A5A]"
              />
            </div>
            <div className="relative h-8 w-[1.5px] bg-[rgba(24,28,25,0.10)] lg:hidden">
              <motion.div
                initial={false}
                animate={{ scaleY: stage3Active ? 1 : 0 }}
                transition={{ duration: 0.42, ease: easeMinimal }}
                className="h-full w-full origin-top bg-[#576A5A]"
              />
            </div>
          </div>

          {/* ================================================================ */}
          {/* STAGE 03 — THE DEVELOPER                                         */}
          {/* ================================================================ */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={
              isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
            }
            transition={{ duration: 0.45, delay: 0.2, ease: easeMinimal }}
            className="flex flex-col md:col-span-2 lg:col-span-1"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span
                className={`text-[12.5px] font-medium transition-colors duration-200 ${
                  stage3Active ? 'text-[#576A5A]' : 'text-[#181C19]'
                }`}
              >
                03 · Make it your own
              </span>

              {/* Interactive Before / After Toggle */}
              <div className="inline-flex items-center rounded-md border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-0.5">
                <button
                  type="button"
                  onClick={() => setDevEditApplied(false)}
                  className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium transition-colors duration-150 ${
                    !devEditApplied
                      ? 'bg-[#DEE5DD]/70 text-[#181C19]'
                      : 'text-[#778078] hover:text-[#181C19]'
                  }`}
                >
                  Initial
                </button>
                <button
                  type="button"
                  onClick={() => setDevEditApplied(true)}
                  className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium transition-colors duration-150 ${
                    devEditApplied
                      ? 'bg-[#DEE5DD]/70 text-[#181C19]'
                      : 'text-[#778078] hover:text-[#181C19]'
                  }`}
                >
                  Modified
                </button>
              </div>
            </div>

            <div
              className={`flex flex-1 flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-4 transition-colors duration-200 ${
                devEditApplied && stage3Active
                  ? 'border-[#576A5A]/50'
                  : 'border-[rgba(24,28,25,0.10)]'
              }`}
            >
              <div>
                {/* Code Edit Snippet */}
                <div className="rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3 font-mono text-[11px] leading-[1.6]">
                  <div className="mb-1.5 flex items-center justify-between font-sans text-[11px] font-medium text-[#778078]">
                    <span>Editing Hero.tsx</span>
                    <span className="text-[#576A5A]">
                      {devEditApplied ? 'Updated' : 'Generated'}
                    </span>
                  </div>
                  <div
                    className={`rounded px-2 py-1 transition-colors duration-200 ${
                      !devEditApplied
                        ? 'bg-[#FFFFFF] text-[#181C19]'
                        : 'text-[#778078] line-through'
                    }`}
                  >
                    &quot;Manage projects with clarity.&quot;
                  </div>
                  <div
                    className={`mt-1 rounded px-2 py-1 transition-colors duration-200 ${
                      devEditApplied
                        ? 'bg-[#DEE5DD]/65 font-medium text-[#181C19]'
                        : 'text-[#778078]/70'
                    }`}
                  >
                    + &quot;Ship milestones on schedule.&quot;
                  </div>
                </div>

                {/* Synchronized Before/After Preview Update */}
                <div className="mt-3 rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3">
                  <div className="text-[10.5px] font-medium text-[#778078]">
                    Updated preview
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={devEditApplied ? 'modified' : 'initial'}
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.2, ease: easeMinimal }}
                      className="mt-2 rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-3"
                    >
                      <p className="text-[12px] font-semibold leading-snug text-[#181C19]">
                        {devEditApplied
                          ? 'Ship milestones on schedule.'
                          : 'Manage projects with clarity.'}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="rounded bg-[#576A5A] px-2 py-1 text-[9.5px] font-medium text-[#FFFFFF]">
                          Start project
                        </span>
                        {devEditApplied && (
                          <span className="rounded border border-[rgba(24,28,25,0.12)] px-2 py-1 text-[9.5px] font-medium text-[#181C19]">
                            View roadmap
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-4 pt-2 text-[12.5px] font-medium leading-[1.45] text-[#424A43]">
                Continue building without starting from scratch.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Restrained Closing Statement */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="mt-14 border-t border-[rgba(24,28,25,0.08)] pt-10 text-center sm:mt-16"
        >
          <p className="text-[17px] font-medium tracking-[-0.015em] text-[#181C19] sm:text-[18px]">
            Your first website doesn&apos;t have to be your final version.
          </p>
          <p className="mt-1.5 text-[14.5px] text-[#778078]">
            Start simple. Keep building. Grow without starting over.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
