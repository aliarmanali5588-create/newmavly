import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown, List } from 'lucide-react';
import { Navbar, type HomepageSectionId } from './Navbar';
import { Footer, type LegalRoute } from './Footer';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface TermsPageProps {
  onNavigateHome: () => void;
  onNavigateToSection: (sectionId: HomepageSectionId) => void;
  onNavigateToLogin: () => void;
  onNavigateToLegal: (route: LegalRoute) => void;
}

interface TocSectionItem {
  id: string;
  number: string;
  title: string;
}

const TERMS_SECTIONS: TocSectionItem[] = [
  { id: 'introduction', number: '01', title: 'Introduction and Agreement' },
  { id: 'definitions', number: '02', title: 'Definitions' },
  { id: 'eligibility-and-accounts', number: '03', title: 'Eligibility and Account Registration' },
  { id: 'description-of-services', number: '04', title: 'Description of Services' },
  { id: 'ai-generated-content', number: '05', title: 'AI-Generated Content and AI Limitations' },
  { id: 'ownership-and-ip', number: '06', title: 'Ownership and Intellectual Property' },
  { id: 'user-content-license', number: '07', title: 'User Content and Content License' },
  { id: 'acceptable-use', number: '08', title: 'Acceptable Use Policy' },
  { id: 'subscriptions-and-billing', number: '09', title: 'Subscription Plans and Billing' },
  { id: 'credits-and-usage', number: '10', title: 'Credits and Usage-Based Billing' },
  { id: 'byok', number: '11', title: 'BYOK — Bring Your Own Key' },
  { id: 'payments-refunds-taxes', number: '12', title: 'Payments, Refunds, and Taxes' },
  { id: 'deployment-hosting-domains', number: '13', title: 'Website Deployment, Hosting, and Domains' },
  { id: 'third-party-services', number: '14', title: 'Third-Party Services and Integrations' },
  { id: 'privacy-and-data', number: '15', title: 'Privacy and Data Protection' },
  { id: 'service-availability', number: '16', title: 'Service Availability and Modifications' },
  { id: 'suspension-and-termination', number: '17', title: 'Suspension and Termination' },
  { id: 'warranties-disclaimers', number: '18', title: 'Warranties and Disclaimers' },
  { id: 'limitation-of-liability', number: '19', title: 'Limitation of Liability' },
  { id: 'indemnification', number: '20', title: 'Indemnification' },
  { id: 'governing-law', number: '21', title: 'Governing Law and Dispute Resolution' },
  { id: 'changes-to-terms', number: '22', title: 'Changes to These Terms' },
  { id: 'contact-information', number: '23', title: 'Contact Information' },
];

const DEFINITIONS_LIST: Array<{ term: string; definition: string }> = [
  {
    term: 'Mavly',
    definition:
      'Refers to the Mavly web application, platform operator, and associated website-building services ([Legal Entity Name — Pending Owner Confirmation]).',
  },
  {
    term: 'Platform',
    definition:
      'The Mavly web application, user interface, prompt composer, preview environment, documentation, and related tools accessible through Mavly’s official web domain(s).',
  },
  {
    term: 'User',
    definition:
      'Any individual or authorized organizational representative who accesses, browses, registers for, or uses the Platform.',
  },
  {
    term: 'Account',
    definition:
      'A registered user profile established through Mavly’s supported authentication flow (such as Google or GitHub sign-in when enabled) to access Project and Subscription features.',
  },
  {
    term: 'Workspace',
    definition:
      'The organizational or project-editing environment within the Platform where prompts, component files, templates, and previews are arranged.',
  },
  {
    term: 'Project',
    definition:
      'An individual website concept, generated codebase, layout configuration, or set of structured files created or managed within a Workspace.',
  },
  {
    term: 'AI Services',
    definition:
      'Automated natural-language interpretation, layout synthesis, code generation, and content-generation features powered by integrated machine-learning models and APIs.',
  },
  {
    term: 'Generated Content',
    definition:
      'Any website structure, layout, React/TypeScript/CSS source code, text copy, design tokens, or visual output produced through the Platform’s AI Services or synthesis tools.',
  },
  {
    term: 'User Content',
    definition:
      'All prompts, text descriptions, instructions, files, brand assets, configurations, and materials submitted, uploaded, or entered into the Platform by a User.',
  },
  {
    term: 'Website',
    definition:
      'A complete or partial web interface, landing page, application layout, or set of web files authored, previewed, exported, or deployed in connection with a Project.',
  },
  {
    term: 'Credits',
    definition:
      'Usage units or metered allowances—if and when activated by Mavly on your Plan or via credit packs—that measure or limit AI generation and build actions.',
  },
  {
    term: 'Subscription',
    definition:
      'A recurring paid plan tier (such as Starter, Pro, Agency, or Custom) governing access to specified Platform features, workflows, and usage entitlements.',
  },
  {
    term: 'BYOK',
    definition:
      '“Bring Your Own Key” functionality, if and when enabled on the Platform, allowing a User to supply their own third-party AI provider API credentials to power generation requests.',
  },
  {
    term: 'Third-Party Services',
    definition:
      'External software, AI model providers, authentication providers, payment processors, hosting infrastructure, domain registrars, and third-party tools integrated with or accessed alongside the Platform.',
  },
  {
    term: 'Deployment',
    definition:
      'The act of publishing, hosting, exporting, or making a Website publicly or privately accessible over the internet through Mavly or an external hosting provider.',
  },
  {
    term: 'Customer Website',
    definition:
      'Any Website built, customized, exported, published, or operated by or on behalf of a User using outputs or tools from the Platform.',
  },
];

interface PlaceholderTagProps {
  children: React.ReactNode;
}

const LegalConfirmationNote: React.FC<PlaceholderTagProps> = ({ children }) => (
  <span className="font-medium text-[var(--color-accent)]">{children}</span>
);

export const TermsPage: React.FC<TermsPageProps> = ({
  onNavigateHome,
  onNavigateToSection,
  onNavigateToLogin,
  onNavigateToLegal,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeSectionId, setActiveSectionId] = useState<string>(
    TERMS_SECTIONS[0].id
  );
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const isManualScrollRef = useRef(false);
  const manualScrollTimerRef = useRef<number | null>(null);

  // Update browser tab title while viewing /terms
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Terms & Conditions — Mavly';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Support deep links to /terms#<section-id> on initial mount
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const match = TERMS_SECTIONS.find((s) => s.id === hash);
    if (!match) return;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(match.id);
      if (target) {
        setActiveSectionId(match.id);
        target.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [shouldReduceMotion]);

  // Track active section in Table of Contents via IntersectionObserver
  useEffect(() => {
    const visibleMap = new Map<string, number>();

    const updateActive = () => {
      if (isManualScrollRef.current) return;

      // If near the very bottom of the document, highlight the final section
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSectionId(TERMS_SECTIONS[TERMS_SECTIONS.length - 1].id);
        return;
      }

      let bestId: string | null = null;
      let bestTop = Infinity;

      for (const item of TERMS_SECTIONS) {
        const ratio = visibleMap.get(item.id) ?? 0;
        if (ratio > 0) {
          const el = document.getElementById(item.id);
          if (el) {
            const topDistance = Math.abs(el.getBoundingClientRect().top - 108);
            if (topDistance < bestTop) {
              bestTop = topDistance;
              bestId = item.id;
            }
          }
        }
      }

      if (bestId) {
        setActiveSectionId(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        updateActive();
      },
      {
        rootMargin: '-96px 0px -55% 0px',
        threshold: [0, 0.15, 0.4, 0.75],
      }
    );

    for (const item of TERMS_SECTIONS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      observer.disconnect();
      if (manualScrollTimerRef.current !== null) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
    };
  }, []);

  const handleSelectSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    setActiveSectionId(id);
    setMobileTocOpen(false);
    isManualScrollRef.current = true;

    if (manualScrollTimerRef.current !== null) {
      window.clearTimeout(manualScrollTimerRef.current);
    }
    manualScrollTimerRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 650);

    window.history.replaceState(null, '', `/terms#${id}`);
    target.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const activeTocItem =
    TERMS_SECTIONS.find((s) => s.id === activeSectionId) ?? TERMS_SECTIONS[0];

  return (
    <div className="min-h-[100dvh] w-full bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <Navbar
        activeSection={null}
        onNavigateToSection={onNavigateToSection}
        onNavigateToLogin={onNavigateToLogin}
        onResetHome={onNavigateHome}
      />

      {/* Editorial Document Header */}
      <header className="w-full border-b border-[var(--color-border)] bg-[var(--color-background)] px-4 py-12 sm:px-10 sm:py-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: easeMinimal }}
          className="mx-auto max-w-[1160px]"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium text-[var(--color-accent)]">
            <span>Legal Documentation</span>
            <span aria-hidden="true" className="text-[var(--color-text-muted)]/60">
              ·
            </span>
            <span className="text-[var(--color-text-muted)] tabular-nums">
              Last updated: December 8, 2026
            </span>
          </div>

          <h1 className="mt-3 max-w-[18ch] text-[clamp(1.85rem,3.8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--color-text-primary)]">
            Terms &amp; Conditions
          </h1>

          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--color-text-secondary)] sm:text-[17px]">
            Please review these terms carefully to understand the conditions
            governing your use of Mavly and its services.
          </p>
        </motion.div>
      </header>

      {/* Main Two-Column Reading Canvas */}
      <main className="mx-auto max-w-[1160px] px-4 py-10 sm:px-10 sm:py-16">
        {/* Mobile Collapsible Table of Contents */}
        <div className="mb-8 lg:hidden">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              aria-expanded={mobileTocOpen}
              aria-controls="mobile-terms-toc"
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <div className="min-w-0">
                <span className="flex items-center gap-2 text-[12px] font-medium text-[var(--color-accent)]">
                  <List className="h-3.5 w-3.5 shrink-0" />
                  <span>Table of contents</span>
                </span>
                <p className="mt-0.5 truncate text-[14px] font-medium text-[var(--color-text-primary)] tabular-nums">
                  {activeTocItem.number}. {activeTocItem.title}
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-transform duration-200 ${
                  mobileTocOpen ? 'rotate-180 text-[var(--color-accent)]' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {mobileTocOpen && (
                <motion.nav
                  id="mobile-terms-toc"
                  aria-label="Terms and Conditions sections"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: 'auto', opacity: 1 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.24, ease: easeMinimal }}
                  className="overflow-hidden border-t border-[var(--color-divider)]"
                >
                  <ol className="max-h-[340px] space-y-1 overflow-y-auto px-3 py-3">
                    {TERMS_SECTIONS.map((item) => {
                      const isActive = item.id === activeSectionId;
                      return (
                        <li key={item.id}>
                          <a
                            href={`/terms#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              handleSelectSection(item.id);
                            }}
                            className={`flex items-baseline gap-2.5 rounded-lg px-3 py-2 text-[13.5px] transition-colors duration-150 ${
                              isActive
                                ? 'bg-[var(--color-accent-tint)] font-medium text-[var(--color-text-primary)]'
                                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-background)] hover:text-[var(--color-accent)]'
                            }`}
                          >
                            <span className="w-5 shrink-0 text-[12px] text-[var(--color-text-muted)] tabular-nums">
                              {item.number}
                            </span>
                            <span className="leading-[1.35]">{item.title}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[270px_minmax(0,1fr)] xl:gap-14">
          {/* Desktop Sticky Table of Contents */}
          <aside className="hidden lg:sticky lg:top-[100px] lg:block">
            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
              <p className="border-b border-[var(--color-divider)] pb-3 text-[12px] font-medium tracking-[0.06em] uppercase text-[var(--color-text-muted)]">
                On this page
              </p>

              <ol className="mt-3 max-h-[calc(100dvh-220px)] space-y-0.5 overflow-y-auto pr-1">
                {TERMS_SECTIONS.map((item) => {
                  const isActive = item.id === activeSectionId;
                  return (
                    <li key={item.id}>
                      <a
                        href={`/terms#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectSection(item.id);
                        }}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-baseline gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                          isActive
                            ? 'bg-[var(--color-accent-tint)] font-medium text-[var(--color-text-primary)]'
                            : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-background)] hover:text-[var(--color-accent)]'
                        }`}
                      >
                        <span
                          className={`w-5 shrink-0 text-[11.5px] tabular-nums ${
                            isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="leading-[1.4]">{item.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>

          {/* Main Legal Document */}
          <article className="min-w-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-10 lg:p-12">
            {/* Legal Review & Implementation Alignment Disclosure */}
            <div className="mb-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-5 sm:p-6">
              <p className="text-[12.5px] font-semibold tracking-[0.02em] text-[var(--color-accent)]">
                Legal Review &amp; Pre-Release Confirmation Notice
              </p>
              <p className="mt-2 max-w-[70ch] text-[14px] leading-[1.65] text-[var(--color-text-secondary)]">
                These Terms &amp; Conditions reflect Mavly’s currently audited
                platform architecture and publicly listed plans. Items marked in
                brackets (such as{' '}
                <LegalConfirmationNote>
                  [Legal Entity Name]
                </LegalConfirmationNote>
                ,{' '}
                <LegalConfirmationNote>
                  [Designated Payment Processor]
                </LegalConfirmationNote>
                , and{' '}
                <LegalConfirmationNote>
                  [Governing Jurisdiction]
                </LegalConfirmationNote>
                ) require formal confirmation from Mavly’s business owner and
                qualified legal counsel before this agreement is relied upon as
                a final commercial contract.
              </p>
            </div>

            <div className="max-w-[70ch] space-y-12 text-[15.5px] leading-[1.72] text-[var(--color-text-secondary)]">
              {/* 01. Introduction and Agreement */}
              <section
                id="introduction"
                aria-labelledby="heading-introduction"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-introduction"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">01.</span>
                  Introduction and Agreement
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Welcome to Mavly. Mavly provides an AI-assisted,
                    prompt-to-website platform designed to help individuals,
                    creators, teams, and developers turn written descriptions
                    and starter templates into structured website concepts,
                    responsive layouts, and clean React and TypeScript project
                    files (collectively, the “Platform” or “Services”).
                  </p>
                  <p>
                    These Terms &amp; Conditions (“Terms”) form a binding legal
                    agreement between you (“User,” “you,” or “your”) and{' '}
                    <LegalConfirmationNote>
                      [Legal Entity Name, e.g., Mavly Inc. / Mavly LLC]
                    </LegalConfirmationNote>{' '}
                    (“Mavly,” “we,” “us,” or “our”). These Terms govern your
                    access to and use of the Platform, including all tools,
                    templates, previews, generated code outputs, subscriptions,
                    and related services we offer.
                  </p>
                  <p>
                    By accessing, browsing, creating an Account, selecting the
                    terms acceptance confirmation at sign-in, or otherwise using
                    any part of the Platform, you acknowledge that you have
                    read, understood, and agree to be bound by these Terms. If
                    you do not agree to these Terms, you must not access or use
                    the Platform.
                  </p>
                  <p>
                    These Terms incorporate and should be read alongside our{' '}
                    <a
                      href="/privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToLegal('/privacy');
                      }}
                      className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
                    >
                      Privacy Policy
                    </a>{' '}
                    and{' '}
                    <a
                      href="/cookies"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToLegal('/cookies');
                      }}
                      className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
                    >
                      Cookie Policy
                    </a>
                    , as well as any supplemental product or enterprise terms
                    that apply to specific features or Custom plans.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 02. Definitions */}
              <section
                id="definitions"
                aria-labelledby="heading-definitions"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-definitions"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">02.</span>
                  Definitions
                </h2>
                <p className="mt-4">
                  For purposes of these Terms, the following capitalized terms
                  carry the meanings below:
                </p>
                <dl className="mt-6 divide-y divide-[var(--color-divider)] border-y border-[var(--color-divider)]">
                  {DEFINITIONS_LIST.map((item) => (
                    <div
                      key={item.term}
                      className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[175px_1fr] sm:gap-5"
                    >
                      <dt className="text-[14.5px] font-semibold text-[var(--color-text-primary)]">
                        {item.term}
                      </dt>
                      <dd className="text-[14.5px] leading-[1.65] text-[var(--color-text-secondary)]">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 03. Eligibility and Account Registration */}
              <section
                id="eligibility-and-accounts"
                aria-labelledby="heading-eligibility"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-eligibility"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">03.</span>
                  Eligibility and Account Registration
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <strong>Minimum Age and Capacity:</strong> Consistent with
                    Mavly’s sign-in eligibility confirmation, you must be at
                    least <strong>18 years of age</strong> (or the age of legal
                    majority in your jurisdiction if higher) and have the legal
                    capacity to enter into a binding agreement to register for
                    an Account or use paid Services. The Platform is not
                    intended for children or minors under 18.
                  </p>
                  <p>
                    <strong>Registration and Accurate Information:</strong>{' '}
                    Certain interactive features—such as the homepage prompt
                    composer and template previews—may be explored without an
                    Account, while saving Projects, accessing full codebases, or
                    subscribing to paid plans requires Account registration when
                    enabled (for example via supported Google or GitHub sign-in
                    methods). You agree to provide accurate, current, and
                    complete information and keep your Account details updated.
                  </p>
                  <p>
                    <strong>Account Security and Activity:</strong> You are
                    solely responsible for safeguarding your login credentials,
                    connected OAuth sessions, and any devices used to access
                    your Account. You accept full responsibility for all
                    activities, prompts, generations, and changes carried out
                    under your Account. You must notify Mavly promptly upon
                    becoming aware of any unauthorized access or suspected
                    security compromise.
                  </p>
                  <p>
                    <strong>No Unauthorized Account Sharing &amp; Business Accounts:</strong>{' '}
                    Individual Accounts are personal to the registered User and
                    may not be shared, sold, or transferred across unrelated
                    third parties. If you register or use Mavly on behalf of a
                    company, agency, or other organization, you represent that
                    you possess legal authority to bind that entity to these
                    Terms, and “you” refers to both you personally and that
                    organization.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 04. Description of Services */}
              <section
                id="description-of-services"
                aria-labelledby="heading-services"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-services"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">04.</span>
                  Description of Services
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Mavly is built to streamline how websites move from an
                    initial idea to structured software. Depending on your
                    selected Subscription tier, enabled product release stage,
                    and regional availability, the Platform covers:
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>Prompt-to-Website Composition:</strong> Interpreting
                      plain-language descriptions into architectural briefs,
                      section hierarchies, and design token directions.
                    </li>
                    <li>
                      <strong>AI-Assisted Website Generation &amp; Editing:</strong>{' '}
                      Generating and refining structured page layouts, modular
                      UI components, and React/TypeScript source structures.
                    </li>
                    <li>
                      <strong>Curated Templates &amp; Showcase Layouts:</strong>{' '}
                      Providing reusable starting points across categories such
                      as portfolio, SaaS, business advisory, and e-commerce
                      storefronts.
                    </li>
                    <li>
                      <strong>Project Workspaces &amp; Source Structure:</strong>{' '}
                      Organizing stylesheets, design tokens, and component trees
                      in a developer-readable format so teams can inspect and
                      extend Projects without starting over.
                    </li>
                    <li>
                      <strong>Visual Previews &amp; Inspection:</strong> Allowing
                      you to preview layouts across desktop and mobile
                      viewports within the Platform interface.
                    </li>
                    <li>
                      <strong>Deployment, Hosting &amp; Integrations (Where Enabled):</strong>{' '}
                      To the extent made available in your Account or Plan,
                      exporting Projects, publishing or deploying Websites, and
                      connecting supported AI model providers or authentication
                      services.
                    </li>
                  </ul>
                  <p>
                    Some workflows currently showcased on Mavly’s marketing and
                    preview interfaces represent staged or illustrative product
                    capabilities. Specific tools, export formats, AI model
                    providers, team workflows, and hosting capabilities depend on
                    your active Subscription plan and the features generally
                    released in production at the time of use.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 05. AI-Generated Content and AI Limitations */}
              <section
                id="ai-generated-content"
                aria-labelledby="heading-ai-content"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-ai-content"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">05.</span>
                  AI-Generated Content and AI Limitations
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Mavly incorporates AI Services and automated synthesis
                    workflows—including integrations with external large
                    language or generative AI model providers when enabled—to
                    propose layouts, source code, copy, design tokens, and
                    related website assets. Because generative AI operates
                    probabilistically, you acknowledge and accept the following
                    fundamental limitations:
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>No Guarantee of Accuracy or Completeness:</strong>{' '}
                      Generated Content (including text, marketing claims,
                      factual statements, pricing tables, legal notices, or
                      sample data) may be inaccurate, incomplete, outdated, or
                      entirely fictitious.
                    </li>
                    <li>
                      <strong>Code Quality, Bugs &amp; Security Risks:</strong>{' '}
                      AI-generated React, TypeScript, CSS, or configuration code
                      may contain logical defects, runtime errors, dependency
                      conflicts, accessibility shortcomings, browser
                      incompatibilities, or security vulnerabilities.
                    </li>
                    <li>
                      <strong>Similarity &amp; Non-Exclusivity:</strong> Due to
                      the nature of machine-learning systems and shared design
                      patterns, other Users who enter similar prompts may receive
                      identical or substantially similar outputs. Mavly does not
                      guarantee that Generated Content is unique or free from
                      third-party rights claims.
                    </li>
                    <li>
                      <strong>Mandatory User Review Before Publishing:</strong>{' '}
                      You are solely responsible for reviewing, verifying,
                      testing, securing, and editing all Generated Content
                      before deploying a Website, collecting user data, or using
                      any output in a commercial or production environment.
                    </li>
                    <li>
                      <strong>No Legal or Commercial Suitability Warranty:</strong>{' '}
                      Mavly makes no representation that Generated Content
                      complies with industry regulations, accessibility
                      standards, privacy laws, intellectual property rules, or
                      business suitability requirements in your jurisdiction.
                    </li>
                    <li>
                      <strong>Third-Party AI Dependencies:</strong> AI output
                      quality, latency, safety filtering, and availability rely
                      in part on underlying third-party AI model providers whose
                      behavior or policies may change over time.
                    </li>
                  </ul>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 06. Ownership and Intellectual Property */}
              <section
                id="ownership-and-ip"
                aria-labelledby="heading-ip"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-ip"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">06.</span>
                  Ownership and Intellectual Property
                </h2>
                <div className="mt-4 space-y-5">
                  <div>
                    <h3 className="text-[16.5px] font-semibold text-[var(--color-text-primary)]">
                      A. Mavly Intellectual Property
                    </h3>
                    <p className="mt-2">
                      Mavly and its licensors retain all right, title, and
                      interest in and to the Platform, including its proprietary
                      source code, prompt-synthesis architecture, user
                      interface, Porcelain and Forest Green design system,
                      trademarks, Mavly name and logos, documentation, and
                      underlying platform templates (excluding User Content and
                      third-party open-source packages). Except for the limited
                      right to use the Platform under these Terms, no license or
                      ownership interest in Mavly’s intellectual property is
                      transferred to you.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[16.5px] font-semibold text-[var(--color-text-primary)]">
                      B. User-Owned Materials
                    </h3>
                    <p className="mt-2">
                      As between you and Mavly, you retain all ownership and
                      intellectual property rights you already hold in your User
                      Content—such as your prompts, original copy, uploaded
                      files, brand assets, photography, and custom source code
                      you author—subject to any third-party rights or licenses
                      embedded in materials you incorporate.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[16.5px] font-semibold text-[var(--color-text-primary)]">
                      C. AI-Generated Materials
                    </h3>
                    <p className="mt-2">
                      To the extent permitted by applicable law and subject to
                      your compliance with these Terms (including applicable
                      payment obligations) and any third-party model or
                      open-source component licenses, Mavly assigns to you
                      whatever rights, title, and interest Mavly may hold in the
                      specific Generated Content output for your Project so you
                      may use, modify, export, and publish your Customer
                      Website. However:
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5">
                      <li>
                        Generated code commonly relies on standard third-party
                        libraries and open-source frameworks (such as React,
                        Tailwind CSS, or icon libraries) governed by their
                        respective licenses.
                      </li>
                      <li>
                        Mavly does not guarantee exclusive ownership,
                        copyrightability, or patentability of AI-generated
                        outputs, as intellectual property protection for
                        machine-generated materials varies by jurisdiction and
                        other Users may receive similar outputs.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 07. User Content and Content License */}
              <section
                id="user-content-license"
                aria-labelledby="heading-user-content"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-user-content"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">07.</span>
                  User Content and Content License
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <strong>Your Permissions and Warranties:</strong> You
                    represent and warrant that you own or hold all necessary
                    licenses, consents, and permissions for any User Content you
                    submit to the Platform, and that your User Content does not
                    infringe third-party copyrights, trademarks, privacy rights,
                    or publicity rights.
                  </p>
                  <p>
                    <strong>Limited Operational License to Mavly:</strong> By
                    submitting User Content to Mavly, you grant Mavly a
                    limited, non-exclusive, worldwide, royalty-free license to
                    host, store, reproduce, process, transmit, display, and
                    format your User Content solely as reasonably necessary to
                    provide, maintain, secure, and operate the Platform—including
                    transmitting prompts and project context to enabled
                    Third-Party Services (such as AI model providers) to
                    generate your requested Website outputs.
                  </p>
                  <p>
                    <strong>No Broader Training Claim Without Disclosure:</strong>{' '}
                    Mavly handles User Content in accordance with our{' '}
                    <a
                      href="/privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToLegal('/privacy');
                      }}
                      className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
                    >
                      Privacy Policy
                    </a>{' '}
                    <LegalConfirmationNote>
                      [Owner / Legal Confirmation Required: Confirm whether User
                      prompts or outputs are ever used for model improvement or
                      strictly excluded]
                    </LegalConfirmationNote>
                    .
                  </p>
                  <p>
                    <strong>Post-Termination Handling:</strong> Upon Account
                    termination or Project deletion, Mavly will cease active
                    display of your stored content and delete or retain records
                    only in accordance with our data-retention policies,
                    technical backup cycles, and applicable legal obligations.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 08. Acceptable Use Policy */}
              <section
                id="acceptable-use"
                aria-labelledby="heading-acceptable-use"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-acceptable-use"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">08.</span>
                  Acceptable Use Policy
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    You agree to use Mavly responsibly and lawfully. You must
                    not use the Platform or any Generated Content to:
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      Engage in or facilitate any illegal activity, regulatory
                      evasion, money laundering, or unlawful trade.
                    </li>
                    <li>
                      Create fraudulent websites, deceptive storefronts, brand
                      impersonations, or phishing and credential-harvesting
                      pages.
                    </li>
                    <li>
                      Generate, host, or distribute malware, ransomware,
                      spyware, exploit kits, or unauthorized tracking scripts.
                    </li>
                    <li>
                      Attempt unauthorized access to Mavly’s infrastructure,
                      other Users’ Workspaces, underlying API keys, or connected
                      Third-Party Services, or probe/scan systems without
                      written authorization.
                    </li>
                    <li>
                      Infringe copyrights, trademarks, trade secrets, or other
                      proprietary rights, or strip attribution/license notices
                      required by open-source software.
                    </li>
                    <li>
                      Publish or synthesize illegal, defamatory, harassing,
                      non-consensual intimate, child-exploitative, violent, or
                      similarly harmful content.
                    </li>
                    <li>
                      Abuse AI Services through automated scraping, prompt
                      flooding, safety-guardrail circumvention, or unauthorized
                      resale of raw API capacity.
                    </li>
                    <li>
                      Commit payment fraud, submit bad-faith chargebacks, or
                      circumvent Subscription tier limits, rate caps, or Credit
                      restrictions (including via duplicate Accounts).
                    </li>
                  </ul>
                  <p>
                    Mavly reserves the right to investigate suspected violations
                    of this Acceptable Use Policy and to take proportionate
                    remedial action—including removing offending content,
                    throttling requests, suspending or terminating Accounts,
                    disabling deployed Customer Websites, and cooperating with
                    law enforcement where legally required.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 09. Subscription Plans and Billing */}
              <section
                id="subscriptions-and-billing"
                aria-labelledby="heading-subscriptions"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-subscriptions"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">09.</span>
                  Subscription Plans and Billing
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <strong>Available Plans:</strong> Based on Mavly’s current
                    pricing schedule, the following subscription plans are
                    presented in USD (supporting Monthly billing or Yearly
                    billing at a 20% annual discount):
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>Starter:</strong> Currently listed at $12/month
                      (or $9.60/month billed $115.20 annually) — prompt-to-website
                      composer, responsive layout synthesis, clean React &amp;
                      TypeScript structure, and starter layout templates.
                    </li>
                    <li>
                      <strong>Pro:</strong> Currently listed at $29/month (or
                      $23.20/month billed $278.40 annually) — includes Starter
                      features plus editable component codebase access, custom
                      design token palettes, and full template library access.
                    </li>
                    <li>
                      <strong>Agency:</strong> Currently listed at $59/month (or
                      $47.20/month billed $566.40 annually) — includes Pro
                      features plus reusable brand system presets, multi-layout
                      architecture workflows, and extended project organization.
                    </li>
                    <li>
                      <strong>Custom:</strong> Custom pricing arranged directly
                      for organizations requiring tailored design token systems,
                      custom component architecture, and dedicated onboarding.
                    </li>
                    <li>
                      <strong>Free / Trial Access:</strong>{' '}
                      <LegalConfirmationNote>
                        [Owner / Legal Confirmation Required: Specify whether a
                        Free plan or limited free preview/trial tier is offered
                        once account billing launches]
                      </LegalConfirmationNote>
                      .
                    </li>
                  </ul>
                  <p>
                    <strong>Activation, Renewal &amp; Payment Authorization:</strong>{' '}
                    Live automated checkout is not yet active in the current
                    preview release. Once paid billing is enabled through{' '}
                    <LegalConfirmationNote>
                      [Designated Payment Processor]
                    </LegalConfirmationNote>
                    , Subscriptions activate upon successful payment
                    authorization and bill per your chosen Monthly or Yearly
                    cycle.{' '}
                    <LegalConfirmationNote>
                      [Owner / Legal Confirmation Required: Specify exact
                      auto-renewal terms, advance renewal reminders where
                      required by law, and cancellation notice timing prior to
                      cycle end]
                    </LegalConfirmationNote>
                    .
                  </p>
                  <p>
                    <strong>Failed Payments, Plan Changes &amp; Cancellations:</strong>{' '}
                    If a recurring charge fails, Mavly may retry collection
                    and temporarily restrict paid features until payment is
                    resolved. Upgrades, downgrades, proration rules, and
                    post-cancellation access through the remainder of an
                    already-paid billing period will be governed by the checkout
                    terms presented at purchase. Mavly may adjust plan features,
                    entitlements, or pricing prospectively with reasonable
                    advance notice; price changes will not alter an active
                    already-paid period retroactively.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 10. Credits and Usage-Based Billing */}
              <section
                id="credits-and-usage"
                aria-labelledby="heading-credits"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-credits"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">10.</span>
                  Credits and Usage-Based Billing
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <em>
                      Implementation Audit Disclosure: An automated credit
                      ledger and top-up billing engine is not yet active in the
                      current build of Mavly. The provisions below apply to the
                      extent Credit-based usage or Credit pack purchases are
                      enabled on your Plan or Account.
                    </em>
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>Types of Credits:</strong> Credits may include
                      promotional or free starter credits, recurring Credits
                      bundled with an active Subscription, or standalone
                      purchased Credit packs. Credits have no cash value and are
                      non-transferable outside your Account.
                    </li>
                    <li>
                      <strong>Consumption &amp; Balances:</strong> Generating
                      websites, running AI agents, or performing metered edits
                      consumes Credits according to the rates displayed inside
                      the Platform at the time of the action. Your available
                      Credit balance must cover an action before it executes.
                    </li>
                    <li>
                      <strong>Failed Generations:</strong> If a generation fails
                      due to a verified Platform-side system error before output
                      is delivered, Credit restoration—where supported—will
                      follow{' '}
                      <LegalConfirmationNote>
                        [Owner / Legal Confirmation Required: Define Credit
                        restoration eligibility for failed AI/system runs]
                      </LegalConfirmationNote>
                      .
                    </li>
                    <li>
                      <strong>Expiration &amp; Rollover:</strong>{' '}
                      <LegalConfirmationNote>
                        [Owner / Legal Confirmation Required: Specify whether
                        Subscription Credits reset at billing cycle end or roll
                        over, and whether purchased Credit packs expire, in
                        compliance with applicable regional gift/prepaid laws]
                      </LegalConfirmationNote>
                      .
                    </li>
                    <li>
                      <strong>Credit System Integrity:</strong> Any attempt to
                      manipulate Credit balances, exploit billing bugs, or
                      create multiple Accounts to harvest free Credits violates
                      these Terms and may result in Credit revocation and
                      Account suspension.
                    </li>
                  </ul>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 11. BYOK — Bring Your Own Key */}
              <section
                id="byok"
                aria-labelledby="heading-byok"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-byok"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">11.</span>
                  BYOK — Bring Your Own Key
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <em>
                      Implementation Audit Disclosure: User-supplied BYOK API
                      key configuration is not yet implemented in the current
                      public frontend release. If and when Mavly makes BYOK
                      functionality available, your use is subject to this
                      section.
                    </em>
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>Your Credentials &amp; Provider Account:</strong>{' '}
                      You are solely responsible for obtaining, maintaining, and
                      authorizing valid API keys from supported third-party AI
                      providers.
                    </li>
                    <li>
                      <strong>Direct Provider Charges &amp; Terms:</strong> All
                      token, compute, and API usage fees incurred via your BYOK
                      credentials are billed directly by your AI provider under
                      your separate agreement with that provider. You must
                      comply with your provider’s acceptable use and rate-limit
                      policies.
                    </li>
                    <li>
                      <strong>Credential Security &amp; Handling:</strong>{' '}
                      <LegalConfirmationNote>
                        [Owner / Engineering Confirmation Required: Disclose
                        exact key-storage/transmission model—such as
                        session-only vs. server-side encrypted storage—once BYOK
                        is implemented; Mavly makes no unsupported storage claims
                        prior to implementation]
                      </LegalConfirmationNote>
                      . You remain responsible for rotating, scoping, and
                      revoking API keys if you suspect compromise or stop using
                      BYOK.
                    </li>
                    <li>
                      <strong>Availability &amp; Rate Limits:</strong> Mavly does
                      not control third-party provider quotas, model
                      deprecations, latency spikes, or outages, and is not
                      liable for charges generated by your Account’s use of your
                      own API keys.
                    </li>
                  </ul>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 12. Payments, Refunds, and Taxes */}
              <section
                id="payments-refunds-taxes"
                aria-labelledby="heading-payments"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-payments"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">12.</span>
                  Payments, Refunds, and Taxes
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <strong>Payment Processing &amp; Currency:</strong> Plan
                    prices displayed on the Platform are denominated in U.S.
                    Dollars (USD). When paid checkout is enabled, payments and
                    supported payment methods will be processed securely through{' '}
                    <LegalConfirmationNote>
                      [Designated Payment Processor, e.g., Stripe / Paddle]
                    </LegalConfirmationNote>
                    . Mavly does not store full raw payment card numbers on its
                    own application servers.
                  </p>
                  <p>
                    <strong>Taxes:</strong> Listed prices exclude applicable
                    sales, use, value-added (VAT), goods and services (GST), or
                    similar transaction taxes unless explicitly stated
                    otherwise at checkout. You are responsible for applicable
                    taxes associated with your purchases.
                  </p>
                  <p>
                    <strong>Billing Errors, Chargebacks &amp; Disputes:</strong>{' '}
                    If you believe you were billed in error or noticed an
                    unauthorized or duplicate transaction, contact Mavly
                    promptly before initiating a payment dispute so we can
                    investigate and resolve the issue. Unwarranted or abusive
                    chargebacks may result in suspension of paid Services while
                    the dispute is investigated.
                  </p>
                  <p>
                    <strong>Refund Eligibility:</strong> Refunds for
                    Subscription fees and any purchased Credit packs are governed
                    by{' '}
                    <LegalConfirmationNote>
                      [Published Refund Policy — Owner / Legal Confirmation
                      Required, e.g., pro-rata or statutory cooling-off rules]
                    </LegalConfirmationNote>
                    . Nothing in these Terms limits or excludes any mandatory
                    right to cancellation or refund granted to consumers under
                    applicable local law.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 13. Website Deployment, Hosting, and Domains */}
              <section
                id="deployment-hosting-domains"
                aria-labelledby="heading-deployment"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-deployment"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">13.</span>
                  Website Deployment, Hosting, and Domains
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Mavly currently showcases interactive browser previews
                    (including illustrative preview labels such as{' '}
                    <code>demo-preview.mavly.site</code>) and React/TypeScript
                    project architectures. To the extent live Deployment,
                    managed hosting, subdomains, or custom domain connections
                    are offered by Mavly:
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>Distinction Between Platform &amp; Customer Websites:</strong>{' '}
                      Mavly’s core Platform interface is separate from individual
                      Customer Websites you export or deploy. You remain solely
                      responsible for the legality, content, accessibility,
                      privacy notices, cookie compliance, and security of every
                      Customer Website you publish or operate.
                    </li>
                    <li>
                      <strong>Hosting &amp; Infrastructure Dependencies:</strong>{' '}
                      Where hosting or deployment pipelines are provided, they
                      rely on underlying third-party cloud and CDN providers.
                      Mavly does not guarantee 100% uninterrupted uptime, zero
                      latency, or immunity from hosting outages or bandwidth
                      limits.
                    </li>
                    <li>
                      <strong>Subdomains &amp; Custom Domains:</strong> Any
                      Mavly-provided subdomain remains subject to these Terms
                      and may be reclaimed upon Account termination or policy
                      violations. Where you connect a third-party custom domain,
                      you remain solely responsible for domain registration,
                      DNS configuration, SSL/TLS validation, and timely domain
                      renewals with your registrar.
                    </li>
                    <li>
                      <strong>Removal or Suspension of Deployed Sites:</strong>{' '}
                      Mavly may disable, unpublish, or suspend hosting of a
                      Customer Website where reasonably necessary to comply with
                      law, respond to valid copyright/takedown notices, address
                      security threats (such as malware or phishing), or enforce
                      these Terms.
                    </li>
                  </ul>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 14. Third-Party Services and Integrations */}
              <section
                id="third-party-services"
                aria-labelledby="heading-third-party"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-third-party"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">14.</span>
                  Third-Party Services and Integrations
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Mavly may integrate with or enable connections to
                    Third-Party Services depending on active platform features,
                    including:
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>
                      <strong>AI Model &amp; Generation Providers:</strong>{' '}
                      Configured AI SDK/API integrations (such as server-side
                      Google Gemini model APIs where enabled in production, and
                      additional providers if added).
                    </li>
                    <li>
                      <strong>Authentication Providers:</strong> Third-party
                      OAuth sign-in options presented on the Platform (Google
                      and GitHub sign-in flows when enabled).
                    </li>
                    <li>
                      <strong>Payments, Hosting, Storage &amp; DNS Providers:</strong>{' '}
                      <LegalConfirmationNote>
                        [Owner Confirmation Required: List active production
                        payment processor, cloud/hosting provider, database
                        provider, and DNS/domain partners once wired]
                      </LegalConfirmationNote>
                      .
                    </li>
                    <li>
                      <strong>External Links:</strong> Outbound links to official
                      social channels (such as LinkedIn, Peerlist, and X) or
                      third-party documentation.
                    </li>
                  </ul>
                  <p>
                    Third-Party Services are governed by their own separate
                    terms of service, privacy policies, pricing, and
                    availability. Mavly does not control and is not responsible
                    for interruptions, policy changes, or data handling
                    practices of independent Third-Party Services once data is
                    legitimately transmitted to them at your direction.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 15. Privacy and Data Protection */}
              <section
                id="privacy-and-data"
                aria-labelledby="heading-privacy"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-privacy"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">15.</span>
                  Privacy and Data Protection
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Your privacy matters to us. Our collection, processing,
                    sharing, retention, and deletion of personal data, Account
                    details, and User Content are governed by Mavly’s{' '}
                    <a
                      href="/privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToLegal('/privacy');
                      }}
                      className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
                    >
                      Privacy Policy
                    </a>{' '}
                    and{' '}
                    <a
                      href="/cookies"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToLegal('/cookies');
                      }}
                      className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]"
                    >
                      Cookie Policy
                    </a>{' '}
                    (note: those dedicated policy pages are currently pending
                    final publication).
                  </p>
                  <p>
                    When you use enabled AI, authentication, or hosting
                    features, relevant inputs may be transmitted to authorized
                    third-party service providers solely to deliver the
                    requested functionality. You must not submit sensitive
                    regulated personal data (such as payment card numbers,
                    government IDs, or protected health records) inside AI
                    prompt inputs or unverified Project templates unless
                    expressly supported and covered by appropriate legal
                    safeguards.
                  </p>
                  <p>
                    Mavly implements reasonable administrative and technical
                    practices designed to protect Platform integrity, though no
                    online service can guarantee absolute security. Upon
                    request for Account deletion, personal information is
                    handled in accordance with our published Privacy Policy and
                    statutory retention duties.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 16. Service Availability and Modifications */}
              <section
                id="service-availability"
                aria-labelledby="heading-availability"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-availability"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">16.</span>
                  Service Availability and Modifications
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Mavly continuously evolves the Platform. We reserve the right
                    to improve, modify, update, suspend, or discontinue specific
                    features, templates, UI workflows, AI model integrations, or
                    Subscription tier capabilities from time to time.
                  </p>
                  <p>
                    The Platform may experience temporary unavailability due to
                    scheduled maintenance, urgent security patches, network
                    interruptions, or upstream AI and infrastructure provider
                    outages. Where we make material modifications that
                    substantially reduce core paid functionality or discontinue
                    a Service, we will endeavor to provide reasonable advance
                    notice to affected active subscribers.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 17. Suspension and Termination */}
              <section
                id="suspension-and-termination"
                aria-labelledby="heading-termination"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-termination"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">17.</span>
                  Suspension and Termination
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <strong>Voluntary Closure by You:</strong> You may stop
                    using the Platform at any time and request closure of your
                    Account or cancellation of an active Subscription in
                    accordance with Section 9.
                  </p>
                  <p>
                    <strong>Suspension or Termination by Mavly:</strong> Mavly
                    may suspend or terminate your access to all or part of the
                    Platform, with or without prior notice where immediate
                    action is warranted, if: (a) you materially breach these
                    Terms or the Acceptable Use Policy; (b) we detect fraudulent
                    activity, unpaid balances, or payment abuse; (c) your use
                    creates a security threat or risk of harm to Mavly, other
                    Users, or third parties; or (d) we are required to do so to
                    comply with applicable law or court order.
                  </p>
                  <p>
                    <strong>Effect of Termination:</strong> Upon termination,
                    your right to access the Platform ends, and access to stored
                    Projects, Workspaces, or hosted Websites may be deactivated.
                    Before voluntary closure, you are encouraged to export or
                    back up any Project files you wish to keep. Treatment of any
                    remaining prepaid Subscription periods or Credit balances
                    upon termination will follow our published billing/refund
                    policies and applicable mandatory consumer protection laws
                    (and will not result in unlawful forfeiture).
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 18. Warranties and Disclaimers */}
              <section
                id="warranties-disclaimers"
                aria-labelledby="heading-warranties"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-warranties"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">18.</span>
                  Warranties and Disclaimers
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    To the maximum extent permitted by applicable law, the
                    Platform, AI Services, Templates, Generated Content, and
                    previews are provided on an “as is” and “as available”
                    basis, without warranties of any kind—whether express,
                    implied, or statutory—including implied warranties of
                    merchantability, fitness for a particular purpose, title,
                    quiet enjoyment, or non-infringement.
                  </p>
                  <p>
                    Without limiting the foregoing, Mavly does not warrant that:
                    (a) AI outputs or generated code will be error-free, secure,
                    accessible, or compatible with all third-party browsers,
                    packages, or hosting stacks; (b) the Platform or any
                    Customer Website will operate without interruption or
                    security incidents; or (c) Third-Party Services will remain
                    available or accurate. You remain responsible for verifying
                    and testing all generated Websites prior to launch.
                  </p>
                  <p>
                    Some jurisdictions do not permit the exclusion of certain
                    statutory consumer warranties or conditions. Nothing in this
                    section excludes or limits any warranty or legal right that
                    cannot lawfully be excluded under applicable law.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 19. Limitation of Liability */}
              <section
                id="limitation-of-liability"
                aria-labelledby="heading-liability"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-liability"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">19.</span>
                  Limitation of Liability
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    To the fullest extent permitted by applicable law, Mavly and
                    its officers, directors, employees, contractors, and
                    licensors will not be liable for any indirect, incidental,
                    special, consequential, or punitive damages, or for any loss
                    of profits, revenue, goodwill, data, or business
                    interruption arising out of or relating to your use of (or
                    inability to use) the Platform, Generated Content, Customer
                    Websites, or Third-Party Services, even if advised of the
                    possibility of such damages.
                  </p>
                  <p>
                    <strong>Aggregate Liability Cap:</strong>{' '}
                    <LegalConfirmationNote>
                      [Legal Counsel Confirmation Required: Insert enforceable
                      aggregate liability cap aligned with governing law and paid
                      fees—e.g., fees paid during a defined lookback period—subject
                      to statutory consumer carve-outs]
                    </LegalConfirmationNote>
                    .
                  </p>
                  <p>
                    Nothing in these Terms limits or excludes liability for
                    fraud, willful misconduct, gross negligence, death or personal
                    injury caused by negligence, or any other liability that
                    cannot be limited or excluded under mandatory applicable law.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 20. Indemnification */}
              <section
                id="indemnification"
                aria-labelledby="heading-indemnification"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-indemnification"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">20.</span>
                  Indemnification
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    To the extent permitted by applicable law, you agree to
                    defend, indemnify, and hold harmless Mavly and its
                    affiliates, officers, employees, and agents from and against
                    third-party claims, damages, liabilities, reasonable legal
                    fees, and costs arising out of or related to:
                  </p>
                  <ul className="list-disc space-y-1.5 pl-5">
                    <li>
                      Your User Content or any materials you upload, submit, or
                      incorporate into a Project;
                    </li>
                    <li>
                      Any Customer Website you publish, host, operate, or
                      distribute using outputs from the Platform;
                    </li>
                    <li>
                      Your misuse of the Platform, AI Services, or BYOK
                      credentials;
                    </li>
                    <li>
                      Your actual or alleged infringement of third-party
                      intellectual property, privacy, or publicity rights; or
                    </li>
                    <li>
                      Your breach of these Terms or violation of applicable law.
                    </li>
                  </ul>
                  <p>
                    Mavly will promptly notify you of any indemnifiable claim and
                    will not settle a claim imposing non-monetary obligations or
                    admission of fault on you without reasonable consultation.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 21. Governing Law and Dispute Resolution */}
              <section
                id="governing-law"
                aria-labelledby="heading-governing-law"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-governing-law"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">21.</span>
                  Governing Law and Dispute Resolution
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    <strong>Applicable Law &amp; Venue:</strong> These Terms and
                    any dispute or claim arising out of or in connection with
                    them or the Platform shall be governed by and construed in
                    accordance with the laws of{' '}
                    <LegalConfirmationNote>
                      [Governing Jurisdiction — State / Country to be confirmed
                      by Legal Counsel]
                    </LegalConfirmationNote>
                    , without regard to conflict-of-law principles. Subject to
                    mandatory local rules, disputes shall be resolved exclusively
                    in{' '}
                    <LegalConfirmationNote>
                      [Designated Courts or Dispute Resolution Forum — Legal
                      Confirmation Required]
                    </LegalConfirmationNote>
                    .
                  </p>
                  <p>
                    <strong>Informal Resolution First:</strong> Before initiating
                    formal proceedings, you and Mavly agree to first make a
                    good-faith effort to resolve any dispute informally by
                    contacting us in writing with a clear description of the
                    issue.
                  </p>
                  <p>
                    <strong>Mandatory Consumer Protections:</strong> If you use
                    the Platform as an individual consumer, nothing in this
                    section deprives you of mandatory statutory protections or
                    the right to bring claims in your local courts where
                    protected by the laws of your country or state of residence.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 22. Changes to These Terms */}
              <section
                id="changes-to-terms"
                aria-labelledby="heading-changes"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-changes"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">22.</span>
                  Changes to These Terms
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    Mavly may update these Terms periodically to reflect changes
                    in our Services, integrated providers, pricing structure, or
                    applicable legal requirements. When we update these Terms,
                    we will revise the “Last updated” date at the top of this
                    page.
                  </p>
                  <p>
                    For material updates affecting your rights or obligations,
                    we will provide reasonable advance notice—such as through a
                    notice on the Platform or email to your registered Account
                    address where available—before the updated Terms take
                    effect. Your continued access to or use of the Platform
                    after the effective date of updated Terms constitutes
                    acceptance of those updates, without waiving any
                    non-waivable statutory rights under applicable law. If you
                    do not agree to revised Terms, you should discontinue use of
                    the Platform.
                  </p>
                </div>
              </section>

              <hr className="border-[var(--color-divider)]" />

              {/* 23. Contact Information */}
              <section
                id="contact-information"
                aria-labelledby="heading-contact"
                className="scroll-mt-[96px]"
              >
                <h2
                  id="heading-contact"
                  className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-[23px]"
                >
                  <span className="mr-2.5 text-[var(--color-accent)] tabular-nums">23.</span>
                  Contact Information
                </h2>
                <div className="mt-4 space-y-4">
                  <p>
                    For questions regarding these Terms &amp; Conditions, legal
                    notices, or Account inquiries, please contact Mavly using
                    the verified details below once finalized by the company:
                  </p>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-5 text-[14.5px]">
                    <dl className="space-y-2.5">
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[175px_1fr]">
                        <dt className="font-medium text-[var(--color-text-primary)]">
                          Legal Entity
                        </dt>
                        <dd>
                          <LegalConfirmationNote>
                            [Registered Business / Legal Entity Name]
                          </LegalConfirmationNote>
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[175px_1fr]">
                        <dt className="font-medium text-[var(--color-text-primary)]">
                          Registered Address
                        </dt>
                        <dd>
                          <LegalConfirmationNote>
                            [Official Street Address, City, State/Province,
                            Postal Code, Country]
                          </LegalConfirmationNote>
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[175px_1fr]">
                        <dt className="font-medium text-[var(--color-text-primary)]">
                          Registration / Tax ID
                        </dt>
                        <dd>
                          <LegalConfirmationNote>
                            [Company Registration Number, if applicable]
                          </LegalConfirmationNote>
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[175px_1fr]">
                        <dt className="font-medium text-[var(--color-text-primary)]">
                          Legal &amp; Support Email
                        </dt>
                        <dd>
                          <LegalConfirmationNote>
                            [Official Legal / Support Email Address]
                          </LegalConfirmationNote>
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[175px_1fr]">
                        <dt className="font-medium text-[var(--color-text-primary)]">
                          Official Channels
                        </dt>
                        <dd className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--color-text-secondary)]">
                          <a
                            href="https://www.linkedin.com/in/founderofmavly/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] hover:underline"
                          >
                            <span>LinkedIn</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href="https://peerlist.io/founderofmavly"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] hover:underline"
                          >
                            <span>Peerlist</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href="https://x.com/ashad_llc"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] hover:underline"
                          >
                            <span>X</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </section>
            </div>

            {/* Related Legal Documents Navigation */}
            <div className="mt-14 border-t border-[var(--color-border)] pt-8">
              <p className="text-[12px] font-medium tracking-[0.06em] uppercase text-[var(--color-text-muted)]">
                Related legal documents
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToLegal('/privacy');
                  }}
                  className="group flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-5 py-4 transition-colors duration-150 hover:border-[var(--color-accent)]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <div>
                    <p className="text-[14.5px] font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                      Privacy Policy
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                      How Mavly handles data and privacy commitments
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-colors duration-150 group-hover:text-[var(--color-accent)]" />
                </a>

                <a
                  href="/cookies"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToLegal('/cookies');
                  }}
                  className="group flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-5 py-4 transition-colors duration-150 hover:border-[var(--color-accent)]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <div>
                    <p className="text-[14.5px] font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                      Cookie Policy
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                      Details on browser storage and cookie usage
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-colors duration-150 group-hover:text-[var(--color-accent)]" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </main>

      <Footer
        onResetHome={onNavigateHome}
        onNavigateToSection={onNavigateToSection}
        onNavigateToLegal={onNavigateToLegal}
      />
    </div>
  );
};
