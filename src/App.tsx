/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar, type HomepageSectionId } from './components/Navbar';
import { Hero } from './components/Hero';
import { IdeaToWebsite } from './components/IdeaToWebsite';
import { DomainPublishingSection } from './components/DomainPublishingSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DeveloperFriendlyCode } from './components/DeveloperFriendlyCode';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { Skiper39 } from './components/ui/skiper39';
import { Footer, type LegalRoute } from './components/Footer';
import { LegalPage } from './components/LegalPage';
import { TermsPage } from './components/TermsPage';
import { LoginPage } from './components/LoginPage';
import { AuthCallbackPage } from './components/auth/AuthCallbackPage';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import type { DashboardRoute } from './components/dashboard/dashboardData';
import { ProjectWorkspacePage } from './components/workspace/ProjectWorkspacePage';
import { WorkspaceStandalonePreviewPage } from './components/workspace/WorkspaceStandalonePreviewPage';
import {
  PROJECT_WORKSPACE_PREVIEW_ROUTE,
  PROJECT_WORKSPACE_ROUTE,
} from './components/workspace/workspaceData';
import { AdminRouter } from './components/admin/AdminRouter';
import { useAdaptiveFavicon } from './utils/adaptiveFavicon';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

const OBSERVED_SECTION_IDS: HomepageSectionId[] = [
  'website-showcase',
  'features',
  'pricing',
  'faq',
];

function isHomepageSectionId(value: string): value is HomepageSectionId {
  return (OBSERVED_SECTION_IDS as string[]).includes(value);
}

function AppRoutes() {
  useAdaptiveFavicon();

  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [search, setSearch] = useState(() =>
    typeof window !== 'undefined' ? window.location.search : ''
  );
  const [prompt, setPrompt] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [activeSection, setActiveSection] = useState<HomepageSectionId | null>(
    null
  );
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;
  const pendingSectionRef = useRef<HomepageSectionId | null>(null);
  const handledInitialHashRef = useRef(false);

  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const isHomePage = normalizedPath === '/';

  const scrollToSectionElement = useCallback(
    (sectionId: HomepageSectionId, instant = false) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      target.scrollIntoView({
        behavior: instant || prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    []
  );

  // Sync popstate & hash navigation across browser history without side effects in state updaters
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      const hashId = window.location.hash.replace(/^#/, '');
      const onHomeAfterPop = nextPath === '/' || nextPath === '';
      const wasHome =
        pathnameRef.current === '/' || pathnameRef.current === '';

      if (onHomeAfterPop && isHomepageSectionId(hashId)) {
        if (wasHome) {
          window.requestAnimationFrame(() => {
            scrollToSectionElement(hashId);
          });
        } else {
          pendingSectionRef.current = hashId;
        }
      }

      setPathname(nextPath);
      setSearch(window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToSectionElement]);

  // Scroll to hash on initial deep-link mount or explicit cross-page section navigation only
  useEffect(() => {
    if (!isHomePage) {
      handledInitialHashRef.current = false;
      return;
    }

    const hashId = window.location.hash.replace(/^#/, '');
    let targetSection: HomepageSectionId | null = pendingSectionRef.current;

    if (!targetSection && !handledInitialHashRef.current && isHomepageSectionId(hashId)) {
      targetSection = hashId;
    }

    handledInitialHashRef.current = true;
    pendingSectionRef.current = null;

    if (!targetSection) return;

    const frame = window.requestAnimationFrame(() => {
      scrollToSectionElement(targetSection as HomepageSectionId);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isHomePage, scrollToSectionElement]);

  // IntersectionObserver for automatic active section detection while scrolling
  useEffect(() => {
    if (!isHomePage) {
      setActiveSection(null);
      return;
    }

    const visibleRatios = new Map<HomepageSectionId, number>();

    const updateActiveFromVisibility = () => {
      if (window.scrollY < 160) {
        setActiveSection(null);
        return;
      }

      let bestId: HomepageSectionId | null = null;
      let bestRatio = 0;

      for (const id of OBSERVED_SECTION_IDS) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
        return;
      }

      // Clear active highlight when scrolled outside observed sections (e.g. Hero or Footer)
      const inAnyObserved = OBSERVED_SECTION_IDS.some((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.65 && rect.bottom > 90;
      });
      if (!inAnyObserved) {
        setActiveSection(null);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as HomepageSectionId;
          if (isHomepageSectionId(id)) {
            visibleRatios.set(
              id,
              entry.isIntersecting ? entry.intersectionRatio : 0
            );
          }
        }
        updateActiveFromVisibility();
      },
      {
        rootMargin: '-80px 0px -35% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    for (const id of OBSERVED_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const handleScrollTopCheck = () => {
      if (window.scrollY < 160) {
        setActiveSection(null);
      }
    };
    window.addEventListener('scroll', handleScrollTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTopCheck);
    };
  }, [isHomePage]);

  const navigateTo = (targetPath: string) => {
    const currentFull =
      window.location.pathname + window.location.search + window.location.hash;
    if (currentFull !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setPathname(window.location.pathname);
    setSearch(window.location.search);
    window.scrollTo({ top: 0 });
  };

  const replacePathTo = useCallback((targetPath: string) => {
    const currentFull =
      window.location.pathname + window.location.search + window.location.hash;
    if (currentFull !== targetPath) {
      window.history.replaceState({}, '', targetPath);
    }
    setPathname(window.location.pathname);
    setSearch(window.location.search);
  }, []);

  const navigateToSection = (sectionId: HomepageSectionId) => {
    const targetUrl = `/#${sectionId}`;
    if (isHomePage) {
      if (window.location.hash !== `#${sectionId}`) {
        window.history.pushState({}, '', targetUrl);
      }
      setActiveSection(sectionId);
      scrollToSectionElement(sectionId);
      return;
    }

    pendingSectionRef.current = sectionId;
    window.history.pushState({}, '', targetUrl);
    setPathname('/');
    setSearch('');
  };

  if (normalizedPath === '/auth/callback') {
    return (
      <MotionConfig reducedMotion="user">
        <AuthCallbackPage />
      </MotionConfig>
    );
  }

  if (normalizedPath === '/login') {
    return (
      <MotionConfig reducedMotion="user">
        <LoginPage
          onNavigateHome={() => navigateTo('/')}
          onNavigateDashboard={() => navigateTo('/dashboard')}
          onNavigatePath={navigateTo}
        />
      </MotionConfig>
    );
  }

  if (normalizedPath === '/terms') {
    return (
      <MotionConfig reducedMotion="user">
        <TermsPage
          onNavigateHome={() => navigateTo('/')}
        />
      </MotionConfig>
    );
  }

  if (normalizedPath === '/privacy' || normalizedPath === '/cookies') {
    return (
      <MotionConfig reducedMotion="user">
        <LegalPage
          route={normalizedPath as LegalRoute}
          onNavigateHome={() => navigateTo('/')}
          onNavigateLegal={(route) => navigateTo(route)}
        />
      </MotionConfig>
    );
  }

  const DASHBOARD_ROUTES: DashboardRoute[] = [
    '/dashboard',
    '/dashboard/templates',
    '/dashboard/websites',
    '/dashboard/chat',
    '/dashboard/credits',
    '/dashboard/pricing',
    '/dashboard/settings/account',
    '/dashboard/settings/domains',
    '/dashboard/settings/billing',
    '/dashboard/settings/invoices',
    '/dashboard/invite',
    '/dashboard/docs',
    '/dashboard/community',
  ];

  if (
    normalizedPath === '/dashboard' ||
    normalizedPath.startsWith('/dashboard/')
  ) {
    const resolvedDashboardRoute: DashboardRoute =
      normalizedPath === '/dashboard/settings'
        ? '/dashboard/settings/account'
        : normalizedPath.startsWith('/dashboard/templates/') &&
            normalizedPath.length > '/dashboard/templates/'.length
          ? (normalizedPath as DashboardRoute)
          : (DASHBOARD_ROUTES as string[]).includes(normalizedPath)
            ? (normalizedPath as DashboardRoute)
            : '/dashboard';

    return (
      <MotionConfig reducedMotion="user">
        <DashboardLayout
          activeRoute={resolvedDashboardRoute}
          onNavigate={navigateTo}
        />
      </MotionConfig>
    );
  }

  if (normalizedPath === PROJECT_WORKSPACE_PREVIEW_ROUTE) {
    return (
      <MotionConfig reducedMotion="user">
        <WorkspaceStandalonePreviewPage />
      </MotionConfig>
    );
  }

  if (normalizedPath === PROJECT_WORKSPACE_ROUTE) {
    const workspaceSearchParams = new URLSearchParams(search);
    const liveProjectId = workspaceSearchParams.get('project')?.trim() || null;

    return (
      <MotionConfig reducedMotion="user">
        <ProjectWorkspacePage
          onNavigate={navigateTo}
          liveProjectId={liveProjectId}
        />
      </MotionConfig>
    );
  }

  if (normalizedPath === '/adminsh' || normalizedPath.startsWith('/adminsh/')) {
    return (
      <MotionConfig reducedMotion="user">
        <AdminRouter
          normalizedPath={normalizedPath}
          onNavigate={navigateTo}
          onReplacePath={replacePathTo}
        />
      </MotionConfig>
    );
  }

  const handleSelectPromptPreset = (presetText: string) => {
    setPrompt(presetText);
    setFocusTrigger((prev) => prev + 1);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleResetHome = () => {
    if (window.location.hash) {
      window.history.pushState({}, '', '/');
    }
    setActiveSection(null);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-[100dvh] w-full bg-[var(--color-background)] text-[var(--color-text-primary)]"
      >
        <Navbar
          activeSection={activeSection}
          onNavigateToSection={navigateToSection}
          onNavigateToLogin={() => navigateTo('/login')}
          onResetHome={handleResetHome}
        />

        <Hero
          prompt={prompt}
          onPromptChange={setPrompt}
          focusTrigger={focusTrigger}
          onNavigateToLogin={() => navigateTo('/login')}
        />

        <IdeaToWebsite />

        <DomainPublishingSection />

        <FeaturesSection onUsePrompt={handleSelectPromptPreset} />

        <DeveloperFriendlyCode />

        <PricingSection onNavigateToLogin={() => navigateTo('/login')} />

        <FAQSection />

        <Skiper39
          onNavigateToLogin={() => navigateTo('/login')}
          onExploreFeatures={() => navigateToSection('features')}
        />

        <Footer
          onResetHome={handleResetHome}
          onNavigateToSection={navigateToSection}
          onNavigateToLegal={(route) => navigateTo(route)}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  );
}
