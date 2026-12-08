import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Check, Copy, Globe } from 'lucide-react';
import architectureStudioImg from '../assets/images/architecture_studio_pavilion_1796755013032.jpg';
import botanicalSkincareImg from '../assets/images/botanical_skincare_bottles_1796755012323.jpg';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

type ExampleSlug = 'your-project' | 'atelier-nord' | 'planflow';

interface SubdomainExample {
  slug: ExampleSlug;
  label: string;
  categoryLabel: string;
}

const SUBDOMAIN_EXAMPLES: readonly SubdomainExample[] = [
  {
    slug: 'your-project',
    label: 'your-project',
    categoryLabel: 'Architecture studio',
  },
  {
    slug: 'atelier-nord',
    label: 'atelier-nord',
    categoryLabel: 'Botanical commerce',
  },
  {
    slug: 'planflow',
    label: 'planflow',
    categoryLabel: 'SaaS product',
  },
];

type PublishStage = 'ready' | 'preparing' | 'assigned';

const ArchitectureStudioPreview: React.FC = () => (
  <div className="flex h-full flex-col justify-between bg-[#FFFFFF] px-5 py-6 sm:px-9 sm:py-7">
    {/* Website Header */}
    <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-3.5">
      <span className="text-[13px] font-semibold tracking-[0.04em] uppercase text-[#181C19]">
        Studio Horizon
      </span>
      <div className="flex items-center gap-5 text-[12px] font-medium text-[#778078]">
        <span className="hidden sm:inline">Projects</span>
        <span className="hidden sm:inline">Monographs</span>
        <span className="hidden md:inline">Practice</span>
        <span className="rounded-md bg-[#181C19] px-3 py-1.5 text-[11.5px] font-medium text-[#FFFFFF]">
          Inquire
        </span>
      </div>
    </div>

    {/* Editorial Architecture Split */}
    <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
      <div className="lg:col-span-5">
        <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
          Monograph 04 · Zurich
        </p>
        <h3 className="mt-2.5 text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19]">
          Spaces shaped by daylight and calm proportion.
        </h3>
        <p className="mt-3 text-[13.5px] leading-[1.6] text-[#424A43]">
          An independent residential architecture practice crafting timber,
          limestone, and courtyard dwellings for quiet living.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-[12px] font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#576A5A] px-3 py-1.5 text-[#FFFFFF]">
            <span>View Monograph</span>
            <ArrowRight className="h-3 w-3" />
          </span>
          <span className="text-[#424A43]">Selected Works (12)</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[rgba(24,28,25,0.08)] pt-4 text-[11.5px]">
          <div>
            <span className="block text-[#778078]">Footprint</span>
            <span className="mt-0.5 block font-medium text-[#181C19] tabular-nums">
              420 m² · Single level
            </span>
          </div>
          <div>
            <span className="block text-[#778078]">Materiality</span>
            <span className="mt-0.5 block font-medium text-[#181C19]">
              Board concrete &amp; oak
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/35">
          <img
            src={architectureStudioImg}
            alt="Minimalist timber and concrete architectural courtyard pavilion"
            referrerPolicy="no-referrer"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <p className="mt-2 text-[11px] text-[#778078]">
          Fig. 01 — Courtyard Pavilion, natural morning daylight study.
        </p>
      </div>
    </div>
  </div>
);

const AtelierNordPreview: React.FC = () => (
  <div className="flex h-full flex-col justify-between bg-[#FAFAF8] px-5 py-6 sm:px-9 sm:py-7">
    {/* Botanical Commerce Header */}
    <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-3.5">
      <div className="flex items-center gap-6">
        <span className="text-[14px] font-semibold tracking-[-0.02em] text-[#181C19]">
          Atelier Nord
        </span>
        <div className="hidden items-center gap-4 text-[12px] font-medium text-[#778078] sm:flex">
          <span className="text-[#181C19]">Formulations</span>
          <span>Botanicals</span>
          <span>Refills</span>
        </div>
      </div>
      <div className="flex items-center gap-4 text-[12px] font-medium text-[#424A43]">
        <span className="hidden sm:inline text-[#778078]">Journal</span>
        <span className="tabular-nums text-[#576A5A]">Bag (02)</span>
      </div>
    </div>

    {/* Product Showcase Split */}
    <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/30">
          <img
            src={botanicalSkincareImg}
            alt="Frosted glass botanical skincare dropper bottles and ceramic balm jar on travertine stone"
            referrerPolicy="no-referrer"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="flex items-center gap-2 text-[11px] font-medium text-[#576A5A]">
          <span>Edition No. 08</span>
          <span aria-hidden="true" className="text-[#778078]">
            ·
          </span>
          <span className="text-[#778078]">Cold-Pressed Series</span>
        </div>

        <h3 className="mt-2.5 text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19]">
          Barrier Renewal Botanical Set
        </h3>

        <p className="mt-3 text-[13.5px] leading-[1.6] text-[#424A43]">
          Two small-batch oil serums paired with a whipped ceramide balm to
          restore moisture and calm sensitive skin.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-6 border-y border-[rgba(24,28,25,0.08)] py-3.5 text-[12px]">
          <div>
            <span className="block text-[#778078]">Volume</span>
            <span className="mt-0.5 block font-medium text-[#181C19] tabular-nums">
              30 ml · 30 ml · 50 g
            </span>
          </div>
          <div>
            <span className="block text-[#778078]">Set price</span>
            <span className="mt-0.5 block font-semibold text-[#181C19] tabular-nums">
              $94 USD
            </span>
          </div>
          <div>
            <span className="block text-[#778078]">Origin</span>
            <span className="mt-0.5 block font-medium text-[#576A5A]">
              Refillable glass
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-md bg-[#576A5A] px-4 py-2 text-[12px] font-medium text-[#FFFFFF]">
            <span>Add set to bag</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-medium text-[#778078]">
            Full ingredient index
          </span>
        </div>
      </div>
    </div>
  </div>
);

const PlanflowPreview: React.FC = () => (
  <div className="flex h-full flex-col justify-between bg-[#FFFFFF] px-5 py-6 sm:px-9 sm:py-7">
    {/* SaaS Product Header */}
    <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-3.5">
      <div className="flex items-center gap-6">
        <span className="text-[14px] font-semibold tracking-[-0.02em] text-[#181C19]">
          Planflow
        </span>
        <div className="hidden items-center gap-4 text-[12px] font-medium text-[#778078] sm:flex">
          <span className="text-[#181C19]">Product</span>
          <span>Workflows</span>
          <span>Changelog</span>
          <span>Pricing</span>
        </div>
      </div>
      <div className="flex items-center gap-3 text-[12px] font-medium">
        <span className="hidden sm:inline text-[#424A43]">Log in</span>
        <span className="rounded-md bg-[#576A5A] px-3 py-1.5 text-[11.5px] font-medium text-[#FFFFFF]">
          Start workspace
        </span>
      </div>
    </div>

    {/* SaaS Copy + Embedded Dashboard Product UI */}
    <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#576A5A]">
          Product planning SaaS
        </p>
        <h3 className="mt-2.5 text-[clamp(1.35rem,2.1vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19]">
          Clarity for every milestone and release.
        </h3>
        <p className="mt-3 text-[13.5px] leading-[1.6] text-[#424A43]">
          Replace scattered spreadsheets with structured cycles, clear owners,
          and live roadmap visibility across engineering and design.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-[12px] font-medium">
          <span className="rounded-md bg-[#181C19] px-3.5 py-2 text-[#FFFFFF]">
            Create workspace
          </span>
          <span className="text-[#576A5A]">Explore workflows</span>
        </div>
      </div>

      {/* Dashboard-Style Product Interface Preview */}
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8]">
          {/* Dashboard Header Bar */}
          <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-4 py-2.5 text-[11.5px]">
            <span className="font-semibold text-[#181C19]">
              Q4 Release Cycle
            </span>
            <span className="font-medium text-[#576A5A] tabular-nums">
              14 days remaining
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[126px_1fr]">
            {/* Mini Sidebar */}
            <div className="hidden border-r border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-3 text-[11.5px] sm:block">
              <div className="space-y-1">
                <div className="rounded-md bg-[#DEE5DD]/70 px-2.5 py-1.5 font-medium text-[#181C19]">
                  Roadmap
                </div>
                <div className="px-2.5 py-1.5 text-[#778078]">Active Sprints</div>
                <div className="px-2.5 py-1.5 text-[#778078]">Milestones</div>
                <div className="px-2.5 py-1.5 text-[#778078]">Handoffs</div>
              </div>
            </div>

            {/* Dashboard Metrics & Trackers */}
            <div className="space-y-3.5 bg-[#FFFFFF] p-4">
              <div className="grid grid-cols-3 gap-2.5 border-b border-[rgba(24,28,25,0.08)] pb-3 text-[11px] tabular-nums">
                <div>
                  <span className="block text-[#778078]">Active tasks</span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-[#181C19]">
                    38
                  </span>
                </div>
                <div>
                  <span className="block text-[#778078]">Completed</span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-[#576A5A]">
                    84%
                  </span>
                </div>
                <div>
                  <span className="block text-[#778078]">Cycle health</span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-[#181C19]">
                    On track
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-[11.5px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#181C19]">
                      Design token system
                    </span>
                    <span className="text-[#576A5A] tabular-nums">100%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#DEE5DD]">
                    <div className="h-full w-full rounded-full bg-[#576A5A]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#181C19]">
                      Billing API integration
                    </span>
                    <span className="text-[#424A43] tabular-nums">76%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#DEE5DD]">
                    <div className="h-full w-3/4 rounded-full bg-[#576A5A]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#181C19]">
                      Workspace permissions
                    </span>
                    <span className="text-[#778078] tabular-nums">45%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[#DEE5DD]">
                    <div className="h-full w-[45%] rounded-full bg-[#181C19]/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const DomainPublishingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const [selectedSlug, setSelectedSlug] =
    useState<ExampleSlug>('your-project');
  const [publishStage, setPublishStage] = useState<PublishStage>('ready');
  const [typedSlugCount, setTypedSlugCount] = useState<number>(0);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const copyResetTimerRef = useRef<number | null>(null);

  const activeExample =
    SUBDOMAIN_EXAMPLES.find((item) => item.slug === selectedSlug) ??
    SUBDOMAIN_EXAMPLES[0];

  // Progressive entrance & illustrative subdomain sequence
  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedSlugCount(SUBDOMAIN_EXAMPLES[0].slug.length);
      setPublishStage('assigned');
      return;
    }

    if (!isInView) return;

    let cancelled = false;
    let timeoutId: number | null = null;
    let rafId: number | null = null;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timeoutId = window.setTimeout(() => {
          timeoutId = null;
          resolve();
        }, ms);
      });

    const animateSlug = (slugLength: number, durationMs: number) =>
      new Promise<void>((resolve) => {
        const start = performance.now();
        let lastLen = 0;
        const tick = (now: number) => {
          if (cancelled) return;
          const progress = Math.min(1, (now - start) / durationMs);
          const next = Math.round(progress * slugLength);
          if (next !== lastLen) {
            lastLen = next;
            setTypedSlugCount(next);
          }
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            rafId = null;
            resolve();
          }
        };
        rafId = window.requestAnimationFrame(tick);
      });

    const runSequence = async () => {
      setPublishStage('ready');
      await wait(280);
      if (cancelled) return;

      setPublishStage('preparing');
      await animateSlug(SUBDOMAIN_EXAMPLES[0].slug.length, 560);
      if (cancelled) return;

      await wait(220);
      if (cancelled) return;

      setPublishStage('assigned');
    };

    runSequence();

    return () => {
      cancelled = true;
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isInView, shouldReduceMotion]);

  useEffect(() => {
    if (publishStage === 'assigned' || shouldReduceMotion) {
      setTypedSlugCount(activeExample.slug.length);
    }
  }, [activeExample.slug, publishStage, shouldReduceMotion]);

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current !== null) {
        window.clearTimeout(copyResetTimerRef.current);
      }
    };
  }, []);

  const displayedSlug =
    publishStage === 'assigned' || shouldReduceMotion
      ? activeExample.slug
      : activeExample.slug.slice(0, typedSlugCount) || activeExample.slug;

  const fullExampleUrl = `https://${displayedSlug}.mavly.xyz`;
  const isAddressAssigned = publishStage === 'assigned' || shouldReduceMotion;

  const handleCopyExample = async () => {
    const urlToCopy = `https://${activeExample.slug}.mavly.xyz`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(urlToCopy);
      }
      setCopiedUrl(true);
      if (copyResetTimerRef.current !== null) {
        window.clearTimeout(copyResetTimerRef.current);
      }
      copyResetTimerRef.current = window.setTimeout(() => {
        copyResetTimerRef.current = null;
        setCopiedUrl(false);
      }, 1800);
    } catch {
      // Clipboard unavailable in restricted context; fail silently without alert
    }
  };

  return (
    <section
      id="website-showcase"
      ref={sectionRef}
      aria-labelledby="domain-publishing-heading"
      className="w-full scroll-mt-[76px] border-t border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Editorial Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={
            isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
          }
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="mx-auto max-w-[640px] text-center"
        >
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#576A5A]">
            YOUR WEBSITE, YOUR IDENTITY
          </p>
          <h2
            id="domain-publishing-heading"
            className="mt-3 text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#181C19]"
          >
            Your website. Your domain.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#424A43] sm:text-[17px]">
            Take your ideas live with a website address that represents your
            brand.
          </p>
        </motion.div>

        {/* Central Domain Stage (Primary Visual Hierarchy Element) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={
            isInView || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }
          }
          transition={{ duration: 0.55, delay: 0.08, ease: easeMinimal }}
          className="mt-14 sm:mt-16"
        >
          <div className="border-b border-[rgba(24,28,25,0.10)] pb-7">
            {/* Top Unboxed Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#778078]">
                <span className="font-medium text-[#424A43]">
                  Illustrative subdomain format
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeExample.categoryLabel}</span>
              </div>

              <div className="inline-flex items-center gap-2 font-medium tabular-nums">
                {isAddressAssigned ? (
                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, ease: easeMinimal }}
                    className="inline-flex items-center gap-1.5 text-[#576A5A]"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                    <span>Preview address ready</span>
                  </motion.span>
                ) : publishStage === 'preparing' ? (
                  <span className="text-[#576A5A]">
                    Preparing preview address...
                  </span>
                ) : (
                  <span className="text-[#778078]">Ready to publish</span>
                )}
              </div>
            </div>

            {/* Large Typographic Domain Display + Example Switcher */}
            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={displayedSlug}
                    initial={shouldReduceMotion ? false : { opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0.45 }}
                    transition={{ duration: 0.18, ease: easeMinimal }}
                    aria-live="polite"
                    className="overflow-x-auto text-[clamp(1.5rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.032em] whitespace-nowrap"
                  >
                    <span className="font-normal text-[#778078]">https://</span>
                    <span className="text-[#181C19]">{displayedSlug}</span>
                    <span className="text-[#576A5A]">.mavly.xyz</span>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleCopyExample}
                  aria-label={`Copy illustrative example address ${fullExampleUrl}`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-2.5 py-1.5 text-[12px] font-medium text-[#424A43] transition-colors duration-150 hover:border-[#576A5A]/55 hover:text-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30"
                >
                  {copiedUrl ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#576A5A]"
                        strokeWidth={2.2}
                      />
                      <span className="text-[#576A5A]">Copied example</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>Copy example</span>
                    </>
                  )}
                </button>
              </div>

              {/* Sliding Forest Green Sample Switcher */}
              <div
                role="tablist"
                aria-label="Illustrative website examples"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0"
              >
                {SUBDOMAIN_EXAMPLES.map((example) => {
                  const isSelected = example.slug === activeExample.slug;
                  return (
                    <button
                      key={example.slug}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setSelectedSlug(example.slug);
                        setCopiedUrl(false);
                      }}
                      className={`relative cursor-pointer pb-2 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]/30 whitespace-nowrap ${
                        isSelected
                          ? 'text-[#181C19]'
                          : 'text-[#778078] hover:text-[#576A5A]'
                      }`}
                    >
                      <span>{example.label}</span>
                      {isSelected && (
                        <motion.span
                          layoutId="domain-example-indicator"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.24, ease: easeMinimal }
                          }
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#576A5A]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Spacious Browser Preview Frame (Largest Visual Element) */}
          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 -bottom-2.5 top-3 rounded-2xl border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/30"
            />

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0.35, clipPath: 'inset(0 0 6% 0)' }
              }
              animate={
                isAddressAssigned
                  ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
                  : { opacity: 0.78, clipPath: 'inset(0 0 2% 0)' }
              }
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      borderColor: 'rgba(87, 106, 90, 0.45)',
                      boxShadow: '0 0 26px rgba(87, 106, 90, 0.06)',
                    }
              }
              transition={{ duration: 0.45, ease: easeMinimal }}
              className="relative overflow-hidden rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] shadow-[0_14px_34px_-22px_rgba(24,28,25,0.12)]"
            >
              {/* Minimal Browser Toolbar */}
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-4 py-3 sm:px-6">
                <div
                  className="hidden items-center gap-1.5 sm:flex"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[rgba(24,28,25,0.16)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[rgba(24,28,25,0.16)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[rgba(24,28,25,0.16)]" />
                </div>

                {/* Synchronized Address Bar */}
                <div className="flex min-w-0 flex-1 items-center justify-center sm:max-w-[440px]">
                  <div
                    className={`flex w-full items-center justify-center gap-2 rounded-lg border bg-[#FFFFFF] px-3.5 py-1.5 text-[12.5px] transition-colors duration-200 ${
                      isAddressAssigned
                        ? 'border-[#576A5A]/35 text-[#181C19]'
                        : 'border-[rgba(24,28,25,0.10)] text-[#778078]'
                    }`}
                  >
                    <Globe
                      className={`h-3.5 w-3.5 shrink-0 transition-colors duration-200 ${
                        isAddressAssigned ? 'text-[#576A5A]' : 'text-[#778078]'
                      }`}
                      strokeWidth={1.8}
                    />
                    <span className="truncate font-medium tracking-[-0.01em]">
                      {displayedSlug}.mavly.xyz
                    </span>
                  </div>
                </div>

                <span className="hidden text-[11.5px] font-medium text-[#778078] sm:inline-block">
                  Illustrative demo
                </span>
              </div>

              {/* Fixed-Min-Height Browser Viewport (Zero Layout Shift on Switch) */}
              <div className="min-h-[410px] lg:h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeExample.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.22, ease: easeMinimal }}
                    className="h-full"
                  >
                    {activeExample.slug === 'your-project' ? (
                      <ArchitectureStudioPreview />
                    ) : activeExample.slug === 'atelier-nord' ? (
                      <AtelierNordPreview />
                    ) : (
                      <PlanflowPreview />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Transparent Implementation Disclosure */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-[#778078]">
            <span>
              Illustrative preview demonstrating Mavly’s{' '}
              <span className="text-[#424A43]">.mavly.xyz</span> subdomain
              structure — not a live customer deployment.
            </span>
            <span className="text-[#424A43]">
              Custom domain workflows are not active in the current release.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
