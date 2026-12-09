import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Globe } from 'lucide-react';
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

type DomainType = 'subdomain' | 'custom';

interface DomainExample {
  domain: string;
  type: DomainType;
  namePartLength: number;
}

const DOMAIN_EXAMPLES: readonly DomainExample[] = [
  { domain: 'your-project.mavly.xyz', type: 'subdomain', namePartLength: 12 },
  { domain: 'atelier-nord.mavly.xyz', type: 'subdomain', namePartLength: 12 },
  { domain: 'planflow.mavly.xyz', type: 'subdomain', namePartLength: 8 },
  { domain: 'studio-vale.mavly.xyz', type: 'subdomain', namePartLength: 11 },
  { domain: 'northstar.mavly.xyz', type: 'subdomain', namePartLength: 9 },
  { domain: 'verdant.mavly.xyz', type: 'subdomain', namePartLength: 7 },
  { domain: 'lumen-studio.mavly.xyz', type: 'subdomain', namePartLength: 12 },
  { domain: 'arora.mavly.xyz', type: 'subdomain', namePartLength: 5 },
  { domain: 'arora.com', type: 'custom', namePartLength: 9 },
  { domain: 'ateliernord.com', type: 'custom', namePartLength: 15 },
  { domain: 'planflow.io', type: 'custom', namePartLength: 11 },
  { domain: 'northstarstudio.com', type: 'custom', namePartLength: 19 },
  { domain: 'studiovale.com', type: 'custom', namePartLength: 14 },
  { domain: 'northstar.co', type: 'custom', namePartLength: 12 },
  { domain: 'verdantstudio.com', type: 'custom', namePartLength: 17 },
];

const LONGEST_DOMAIN_EXAMPLE = 'https://lumen-studio.mavly.xyz';

const ArchitectureStudioPreview: React.FC = () => (
  <div className="flex h-full flex-col justify-between bg-[var(--color-surface)] px-4 py-5 sm:px-9 sm:py-7">
    {/* Website Header */}
    <div className="flex items-center justify-between gap-2 border-b border-[var(--color-divider)] pb-3.5">
      <span className="text-[13px] font-semibold tracking-[0.04em] uppercase text-[var(--color-text-primary)]">
        Studio Horizon
      </span>
      <div className="flex items-center gap-5 text-[12px] font-medium text-[var(--color-text-muted)]">
        <span className="hidden sm:inline">Projects</span>
        <span className="hidden sm:inline">Monographs</span>
        <span className="hidden md:inline">Practice</span>
        <span className="rounded-md bg-[var(--color-text-primary)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--color-background)]">
          Inquire
        </span>
      </div>
    </div>

    {/* Editorial Architecture Split */}
    <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
      <div className="lg:col-span-5">
        <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)]">
          Monograph 04 · Zurich
        </p>
        <h3 className="mt-2.5 text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)]">
          Spaces shaped by daylight and calm proportion.
        </h3>
        <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--color-text-secondary)]">
          An independent residential architecture practice crafting timber,
          limestone, and courtyard dwellings for quiet living.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-[12px] font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-[var(--color-accent-contrast)]">
            <span>View Monograph</span>
            <ArrowRight className="h-3 w-3" />
          </span>
          <span className="text-[var(--color-text-secondary)]">Selected Works (12)</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--color-divider)] pt-4 text-[11.5px]">
          <div>
            <span className="block text-[var(--color-text-muted)]">Footprint</span>
            <span className="mt-0.5 block font-medium text-[var(--color-text-primary)] tabular-nums">
              420 m² · Single level
            </span>
          </div>
          <div>
            <span className="block text-[var(--color-text-muted)]">Materiality</span>
            <span className="mt-0.5 block font-medium text-[var(--color-text-primary)]">
              Board concrete &amp; oak
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--color-divider)] bg-[var(--color-accent-tint-soft)]">
          <img
            src={architectureStudioImg}
            alt="Minimalist timber and concrete architectural courtyard pavilion"
            referrerPolicy="no-referrer"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <p className="mt-2 text-[11px] text-[var(--color-text-muted)]">
          Fig. 01 — Courtyard Pavilion, natural morning daylight study.
        </p>
      </div>
    </div>
  </div>
);

const AtelierNordPreview: React.FC = () => (
  <div className="flex h-full flex-col justify-between bg-[var(--color-surface-subtle)] px-4 py-5 sm:px-9 sm:py-7">
    {/* Botanical Commerce Header */}
    <div className="flex items-center justify-between border-b border-[var(--color-divider)] pb-3.5">
      <div className="flex items-center gap-6">
        <span className="text-[14px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
          Atelier Nord
        </span>
        <div className="hidden items-center gap-4 text-[12px] font-medium text-[var(--color-text-muted)] sm:flex">
          <span className="text-[var(--color-text-primary)]">Formulations</span>
          <span>Botanicals</span>
          <span>Refills</span>
        </div>
      </div>
      <div className="flex items-center gap-4 text-[12px] font-medium text-[var(--color-text-secondary)]">
        <span className="hidden sm:inline text-[var(--color-text-muted)]">Journal</span>
        <span className="tabular-nums text-[var(--color-accent)]">Bag (02)</span>
      </div>
    </div>

    {/* Product Showcase Split */}
    <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--color-divider)] bg-[var(--color-accent-tint-soft)]">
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
        <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--color-accent)]">
          <span>Edition No. 08</span>
          <span aria-hidden="true" className="text-[var(--color-text-muted)]">
            ·
          </span>
          <span className="text-[var(--color-text-muted)]">Cold-Pressed Series</span>
        </div>

        <h3 className="mt-2.5 text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)]">
          Barrier Renewal Botanical Set
        </h3>

        <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--color-text-secondary)]">
          Two small-batch oil serums paired with a whipped ceramide balm to
          restore moisture and calm sensitive skin.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-6 border-y border-[var(--color-divider)] py-3.5 text-[12px]">
          <div>
            <span className="block text-[var(--color-text-muted)]">Volume</span>
            <span className="mt-0.5 block font-medium text-[var(--color-text-primary)] tabular-nums">
              30 ml · 30 ml · 50 g
            </span>
          </div>
          <div>
            <span className="block text-[var(--color-text-muted)]">Set price</span>
            <span className="mt-0.5 block font-semibold text-[var(--color-text-primary)] tabular-nums">
              $94 USD
            </span>
          </div>
          <div>
            <span className="block text-[var(--color-text-muted)]">Origin</span>
            <span className="mt-0.5 block font-medium text-[var(--color-accent)]">
              Refillable glass
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-[12px] font-medium text-[var(--color-accent-contrast)]">
            <span>Add set to bag</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-medium text-[var(--color-text-muted)]">
            Full ingredient index
          </span>
        </div>
      </div>
    </div>
  </div>
);

const PlanflowPreview: React.FC = () => (
  <div className="flex h-full flex-col justify-between bg-[var(--color-surface)] px-4 py-5 sm:px-9 sm:py-7">
    {/* SaaS Product Header */}
    <div className="flex items-center justify-between border-b border-[var(--color-divider)] pb-3.5">
      <div className="flex items-center gap-6">
        <span className="text-[14px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
          Planflow
        </span>
        <div className="hidden items-center gap-4 text-[12px] font-medium text-[var(--color-text-muted)] sm:flex">
          <span className="text-[var(--color-text-primary)]">Product</span>
          <span>Workflows</span>
          <span>Changelog</span>
          <span>Pricing</span>
        </div>
      </div>
      <div className="flex items-center gap-3 text-[12px] font-medium">
        <span className="hidden sm:inline text-[var(--color-text-secondary)]">Log in</span>
        <span className="rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--color-accent-contrast)]">
          Start workspace
        </span>
      </div>
    </div>

    {/* SaaS Copy + Embedded Dashboard Product UI */}
    <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--color-accent)]">
          Product planning SaaS
        </p>
        <h3 className="mt-2.5 text-[clamp(1.35rem,2.1vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)]">
          Clarity for every milestone and release.
        </h3>
        <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--color-text-secondary)]">
          Replace scattered spreadsheets with structured cycles, clear owners,
          and live roadmap visibility across engineering and design.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-[12px] font-medium">
          <span className="rounded-md bg-[var(--color-text-primary)] px-3.5 py-2 text-[var(--color-background)]">
            Create workspace
          </span>
          <span className="text-[var(--color-accent)]">Explore workflows</span>
        </div>
      </div>

      {/* Dashboard-Style Product Interface Preview */}
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
          {/* Dashboard Header Bar */}
          <div className="flex items-center justify-between border-b border-[var(--color-divider)] bg-[var(--color-surface)] px-4 py-2.5 text-[11.5px]">
            <span className="font-semibold text-[var(--color-text-primary)]">
              Q4 Release Cycle
            </span>
            <span className="font-medium text-[var(--color-accent)] tabular-nums">
              14 days remaining
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[126px_1fr]">
            {/* Mini Sidebar */}
            <div className="hidden border-r border-[var(--color-divider)] bg-[var(--color-surface-subtle)] p-3 text-[11.5px] sm:block">
              <div className="space-y-1">
                <div className="rounded-md bg-[var(--color-accent-tint)] px-2.5 py-1.5 font-medium text-[var(--color-text-primary)]">
                  Roadmap
                </div>
                <div className="px-2.5 py-1.5 text-[var(--color-text-muted)]">Active Sprints</div>
                <div className="px-2.5 py-1.5 text-[var(--color-text-muted)]">Milestones</div>
                <div className="px-2.5 py-1.5 text-[var(--color-text-muted)]">Handoffs</div>
              </div>
            </div>

            {/* Dashboard Metrics & Trackers */}
            <div className="space-y-3.5 bg-[var(--color-surface)] p-3.5 sm:p-4">
              <div className="grid grid-cols-1 gap-2.5 border-b border-[var(--color-divider)] pb-3 text-[11px] tabular-nums min-[380px]:grid-cols-3">
                <div>
                  <span className="block text-[var(--color-text-muted)]">Active tasks</span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-[var(--color-text-primary)]">
                    38
                  </span>
                </div>
                <div>
                  <span className="block text-[var(--color-text-muted)]">Completed</span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-[var(--color-accent)]">
                    84%
                  </span>
                </div>
                <div>
                  <span className="block text-[var(--color-text-muted)]">Cycle health</span>
                  <span className="mt-0.5 block text-[15px] font-semibold text-[var(--color-text-primary)]">
                    On track
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-[11.5px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[var(--color-text-primary)]">
                      Design token system
                    </span>
                    <span className="text-[var(--color-accent)] tabular-nums">100%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[var(--color-accent-tint)]">
                    <div className="h-full w-full rounded-full bg-[var(--color-accent)]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[var(--color-text-primary)]">
                      Billing API integration
                    </span>
                    <span className="text-[var(--color-text-secondary)] tabular-nums">76%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[var(--color-accent-tint)]">
                    <div className="h-full w-3/4 rounded-full bg-[var(--color-accent)]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[var(--color-text-primary)]">
                      Workspace permissions
                    </span>
                    <span className="text-[var(--color-text-muted)] tabular-nums">45%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-[var(--color-accent-tint)]">
                    <div className="h-full w-[45%] rounded-full bg-[var(--color-text-muted)]" />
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
  const [isPreviewReady, setIsPreviewReady] = useState<boolean>(false);
  const [domainIndex, setDomainIndex] = useState<number>(0);
  const [charCount, setCharCount] = useState<number>(0);
  const [isHolding, setIsHolding] = useState<boolean>(false);

  const activeExample =
    SUBDOMAIN_EXAMPLES.find((item) => item.slug === selectedSlug) ??
    SUBDOMAIN_EXAMPLES[0];

  const activeDomain = shouldReduceMotion
    ? DOMAIN_EXAMPLES[0]
    : DOMAIN_EXAMPLES[domainIndex];

  // Preserve initial browser preview reveal animation
  useEffect(() => {
    if (shouldReduceMotion) {
      setIsPreviewReady(true);
      return;
    }

    if (!isInView) return;

    const timer = window.setTimeout(() => {
      setIsPreviewReady(true);
    }, 840);

    return () => window.clearTimeout(timer);
  }, [isInView, shouldReduceMotion]);

  // Continuous typewriter animation across all 15 illustrative domains
  useEffect(() => {
    if (shouldReduceMotion) {
      setDomainIndex(0);
      setCharCount(DOMAIN_EXAMPLES[0].domain.length);
      setIsHolding(false);
      return;
    }

    if (!isInView) return;

    let cancelled = false;
    let timeoutId: number | null = null;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timeoutId = window.setTimeout(() => {
          timeoutId = null;
          resolve();
        }, ms);
      });

    const getTypeDelay = (char: string, index: number) => {
      if (char === '.' || char === '-') return 96;
      const cadence = [54, 66, 48, 60, 72, 52];
      return cadence[index % cadence.length];
    };

    const runTypewriterLoop = async () => {
      let currentIdx = 0;

      setDomainIndex(0);
      setCharCount(0);
      setIsHolding(true);
      await wait(280);

      while (!cancelled) {
        const entry = DOMAIN_EXAMPLES[currentIdx];
        setDomainIndex(currentIdx);
        setIsHolding(false);

        // Type domain progressively character by character
        for (let i = 1; i <= entry.domain.length; i++) {
          if (cancelled) return;
          setCharCount(i);
          await wait(getTypeDelay(entry.domain[i - 1], i));
        }

        if (cancelled) return;

        // Pause ~1.75s after completion with blinking cursor
        setIsHolding(true);
        await wait(1750);
        if (cancelled) return;

        // Delete domain smoothly character by character
        setIsHolding(false);
        for (let i = entry.domain.length - 1; i >= 0; i--) {
          if (cancelled) return;
          setCharCount(i);
          await wait(28);
        }

        if (cancelled) return;

        // Brief pause at empty before starting next domain
        setIsHolding(true);
        await wait(260);
        if (cancelled) return;

        currentIdx = (currentIdx + 1) % DOMAIN_EXAMPLES.length;
      }
    };

    runTypewriterLoop();

    return () => {
      cancelled = true;
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [isInView, shouldReduceMotion]);

  const visibleDomainText = shouldReduceMotion
    ? DOMAIN_EXAMPLES[0].domain
    : activeDomain.domain.slice(0, charCount);

  const visibleNamePart = visibleDomainText.slice(
    0,
    activeDomain.namePartLength
  );
  const visibleSuffixPart =
    activeDomain.type === 'subdomain'
      ? visibleDomainText.slice(activeDomain.namePartLength)
      : '';

  const isAddressAssigned = isPreviewReady || shouldReduceMotion;

  return (
    <section
      id="website-showcase"
      ref={sectionRef}
      aria-labelledby="domain-publishing-heading"
      className="w-full scroll-mt-[68px] sm:scroll-mt-[76px] border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 py-16 sm:px-10 sm:py-32"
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
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)]">
            YOUR WEBSITE, YOUR IDENTITY
          </p>
          <h2
            id="domain-publishing-heading"
            className="mt-3 text-[clamp(1.68rem,3.6vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[var(--color-text-primary)]"
          >
            Your website. Your domain.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[var(--color-text-secondary)] sm:text-[17px]">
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
          <div className="border-b border-[var(--color-border)] pb-7">
            {/* Top Unboxed Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[var(--color-text-muted)]">
                <div className="inline-grid h-[18px] items-center whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none text-[11.5px] font-medium tracking-[0.08em] uppercase leading-[18px]"
                  >
                    MAVLY SUBDOMAIN
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeDomain.type}
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.2, ease: easeMinimal }}
                      className={`col-start-1 row-start-1 text-[11.5px] font-medium tracking-[0.08em] uppercase leading-[18px] ${
                        activeDomain.type === 'subdomain'
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text-secondary)]'
                      }`}
                    >
                      {activeDomain.type === 'subdomain'
                        ? 'MAVLY SUBDOMAIN'
                        : 'CUSTOM DOMAIN'}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span aria-hidden="true">·</span>
                <span>{activeExample.categoryLabel}</span>
              </div>

              <div className="inline-flex items-center gap-2 font-medium tabular-nums">
                {activeDomain.type === 'subdomain' ? (
                  <span className="text-[var(--color-accent)]">Illustrative subdomain</span>
                ) : (
                  <span className="text-[var(--color-text-muted)]">Illustrative example</span>
                )}
              </div>
            </div>

            {/* Large Typographic Domain Display + Example Switcher */}
            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="min-w-0 flex-1">
                <div
                  aria-label="Illustrative domain address examples"
                  className="inline-grid h-[1.24em] max-w-full items-baseline overflow-hidden text-[clamp(0.84rem,3.15vw,2.65rem)] font-semibold leading-[1.24] tracking-[-0.032em] whitespace-nowrap"
                >
                  {/* Fixed width and height reservation for the longest domain */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none whitespace-nowrap pr-[6px]"
                  >
                    {LONGEST_DOMAIN_EXAMPLE}
                  </span>

                  {/* Stationary typewriter domain line */}
                  <div
                    aria-hidden="true"
                    className="col-start-1 row-start-1 inline-flex items-baseline whitespace-nowrap"
                  >
                    <span className="font-normal text-[var(--color-text-muted)]">https://</span>
                    <span className="text-[var(--color-text-primary)]">{visibleNamePart}</span>
                    {visibleSuffixPart && (
                      <span className="text-[var(--color-accent)]">
                        {visibleSuffixPart}
                      </span>
                    )}
                    {!shouldReduceMotion && (
                      <motion.span
                        animate={
                          isHolding
                            ? { opacity: [1, 1, 0, 0] }
                            : { opacity: 1 }
                        }
                        transition={
                          isHolding
                            ? {
                                duration: 1.0,
                                repeat: Infinity,
                                times: [0, 0.49, 0.5, 1],
                                ease: 'linear',
                              }
                            : { duration: 0.08 }
                        }
                        className="ml-[2px] inline-block h-[0.86em] w-[2px] shrink-0 bg-[var(--color-accent)]"
                      />
                    )}
                  </div>
                </div>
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
                      }}
                      className={`relative cursor-pointer pb-2 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30 whitespace-nowrap ${
                        isSelected
                          ? 'text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-accent)]'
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
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--color-accent)]"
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
              className="pointer-events-none absolute inset-x-5 -bottom-2.5 top-3 rounded-2xl border border-[var(--color-divider)] bg-[var(--color-accent-tint-soft)]"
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
              transition={{ duration: 0.45, ease: easeMinimal }}
              className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--color-shadow-card)] transition-colors duration-200 hover:border-[var(--color-accent)]/50"
            >
              {/* Minimal Browser Toolbar */}
              <div className="flex items-center justify-between gap-4 border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-4 py-3 sm:px-6">
                <div
                  className="hidden items-center gap-1.5 sm:flex"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
                </div>

                {/* Synchronized Address Bar */}
                <div className="flex min-w-0 flex-1 items-center justify-center sm:max-w-[440px]">
                  <div
                    className={`flex w-full items-center justify-center gap-2 rounded-lg border bg-[var(--color-surface)] px-3.5 py-1.5 text-[12.5px] transition-colors duration-200 ${
                      isAddressAssigned
                        ? 'border-[var(--color-accent)]/40 text-[var(--color-text-primary)]'
                        : 'border-[var(--color-border)] text-[var(--color-text-muted)]'
                    }`}
                  >
                    <Globe
                      className={`h-3.5 w-3.5 shrink-0 transition-colors duration-200 ${
                        isAddressAssigned
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text-muted)]'
                      }`}
                      strokeWidth={1.8}
                    />
                    <span className="truncate font-medium tracking-[-0.01em]">
                      {activeExample.slug}.mavly.xyz
                    </span>
                  </div>
                </div>

                <span className="hidden text-[11.5px] font-medium text-[var(--color-text-muted)] sm:inline-block">
                  Illustrative demo
                </span>
              </div>

              {/* Fixed-Min-Height Browser Viewport (Zero Layout Shift on Switch) */}
              <div className="min-h-[340px] sm:min-h-[410px] lg:h-[420px]">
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
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-[var(--color-text-muted)]">
            <span>
              Illustrative preview demonstrating Mavly’s{' '}
              <span className="text-[var(--color-text-secondary)]">.mavly.xyz</span> subdomain
              structure — not a live customer deployment.
            </span>
            <span className="text-[var(--color-text-secondary)]">
              Custom domain workflows are not active in the current release.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
