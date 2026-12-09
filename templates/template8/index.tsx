import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps, TemplateDefinition } from '../types';
import {
  MERIDIAN_CASE_STUDIES,
  MERIDIAN_INSIGHTS,
  MERIDIAN_SERVICES,
  type CaseStudyCategory,
  type CaseStudySlug,
  type InsightCategory,
  type InsightSlug,
  type MeridianPageRoute,
  type ServiceSlug,
} from './data/corporateData';
import { meridianMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { Industries } from './pages/Industries';
import { CaseStudies } from './pages/CaseStudies';
import { CaseStudyDetail } from './pages/CaseStudyDetail';
import { Insights } from './pages/Insights';
import { InsightDetail } from './pages/InsightDetail';
import { Leadership } from './pages/Leadership';
import { Contact } from './pages/Contact';
import { Consultation } from './pages/Consultation';

function normalizeMeridianRoute(value?: string): MeridianPageRoute {
  const lower = (value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (lower === 'about') return 'about';
  if (lower === 'services') return 'services';
  if (lower.startsWith('services/')) {
    const slug = lower.slice('services/'.length);
    const valid = MERIDIAN_SERVICES.some((s) => s.slug === slug);
    return valid ? (`services/${slug}` as MeridianPageRoute) : 'services';
  }
  if (lower === 'industries') return 'industries';
  if (lower === 'case-studies') return 'case-studies';
  if (lower.startsWith('case-studies/')) {
    const slug = lower.slice('case-studies/'.length);
    const valid = MERIDIAN_CASE_STUDIES.some((c) => c.slug === slug);
    return valid ? (`case-studies/${slug}` as MeridianPageRoute) : 'case-studies';
  }
  if (lower === 'insights') return 'insights';
  if (lower.startsWith('insights/')) {
    const slug = lower.slice('insights/'.length);
    const valid = MERIDIAN_INSIGHTS.some((a) => a.slug === slug);
    return valid ? (`insights/${slug}` as MeridianPageRoute) : 'insights';
  }
  if (lower === 'leadership') return 'leadership';
  if (lower === 'contact') return 'contact';
  if (
    lower === 'consultation' ||
    lower === 'consult' ||
    lower === 'lets-talk'
  ) {
    return 'consultation';
  }
  return 'home';
}

export const MeridianPartnersSite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalRoute, setInternalRoute] = useState<MeridianPageRoute>(() =>
    normalizeMeridianRoute(controlledPage)
  );
  const [caseStudyFilter, setCaseStudyFilter] =
    useState<CaseStudyCategory>('All');
  const [insightFilter, setInsightFilter] = useState<InsightCategory>('All');
  const [consultService, setConsultService] =
    useState<string>('Business Strategy');
  const [consultIndustry, setConsultIndustry] = useState<string>('Technology');
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalRoute(normalizeMeridianRoute(controlledPage));
    }
  }, [controlledPage]);

  const currentRoute =
    controlledPage !== undefined
      ? normalizeMeridianRoute(controlledPage)
      : internalRoute;
  const isCompact = viewportMode === 'mobile';

  const scrollViewportTop = () => {
    if (topAnchorRef.current) {
      topAnchorRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0 });
    }
  };

  const handleNavigateRoute = (nextRoute: MeridianPageRoute) => {
    setInternalRoute(nextRoute);
    onPageChange?.(nextRoute);
    scrollViewportTop();
  };

  const handleOpenService = (slug: ServiceSlug) => {
    handleNavigateRoute(`services/${slug}` as MeridianPageRoute);
  };

  const handleOpenStudy = (slug: CaseStudySlug) => {
    handleNavigateRoute(`case-studies/${slug}` as MeridianPageRoute);
  };

  const handleOpenArticle = (slug: InsightSlug) => {
    handleNavigateRoute(`insights/${slug}` as MeridianPageRoute);
  };

  const handleRequestServiceConsultation = (serviceName: string) => {
    setConsultService(serviceName);
    handleNavigateRoute('consultation');
  };

  const handleConsultIndustry = (industryName: string) => {
    setConsultIndustry(industryName);
    handleNavigateRoute('consultation');
  };

  const isServiceDetail = currentRoute.startsWith('services/');
  const serviceDetailSlug = (
    isServiceDetail
      ? currentRoute.slice('services/'.length)
      : 'business-strategy'
  ) as ServiceSlug;

  const isStudyDetail = currentRoute.startsWith('case-studies/');
  const studyDetailSlug = (
    isStudyDetail
      ? currentRoute.slice('case-studies/'.length)
      : MERIDIAN_CASE_STUDIES[0].slug
  ) as CaseStudySlug;

  const isInsightDetail = currentRoute.startsWith('insights/');
  const insightDetailSlug = (
    isInsightDetail
      ? currentRoute.slice('insights/'.length)
      : MERIDIAN_INSIGHTS[0].slug
  ) as InsightSlug;

  return (
    <TemplateLayout className="template8-root min-h-full bg-[#F7F7F3] text-[#172B3A]">
      <div ref={topAnchorRef} aria-hidden="true" />
      <Navbar
        activeRoute={currentRoute}
        onNavigateRoute={handleNavigateRoute}
        compact={isCompact}
      />

      <main>
        <PageTransition pageKey={currentRoute}>
          {currentRoute === 'home' && (
            <Home
              compact={isCompact}
              onNavigateRoute={handleNavigateRoute}
              onOpenService={handleOpenService}
              onOpenStudy={handleOpenStudy}
              onOpenArticle={handleOpenArticle}
            />
          )}

          {currentRoute === 'about' && (
            <About
              onNavigateHome={() => handleNavigateRoute('home')}
              onOpenLeadership={() => handleNavigateRoute('leadership')}
              onConsult={() => handleNavigateRoute('consultation')}
              onExploreStudies={() => handleNavigateRoute('case-studies')}
            />
          )}

          {currentRoute === 'services' && (
            <Services
              onNavigateHome={() => handleNavigateRoute('home')}
              onOpenService={handleOpenService}
              onConsult={() => handleNavigateRoute('consultation')}
              onExploreIndustries={() => handleNavigateRoute('industries')}
            />
          )}

          {isServiceDetail && (
            <ServiceDetail
              serviceSlug={serviceDetailSlug}
              onNavigateHome={() => handleNavigateRoute('home')}
              onBackToServices={() => handleNavigateRoute('services')}
              onOpenService={handleOpenService}
              onRequestServiceConsultation={handleRequestServiceConsultation}
            />
          )}

          {currentRoute === 'industries' && (
            <Industries
              onNavigateHome={() => handleNavigateRoute('home')}
              onExploreService={handleOpenService}
              onConsultIndustry={handleConsultIndustry}
              onExploreStudies={() => handleNavigateRoute('case-studies')}
            />
          )}

          {currentRoute === 'case-studies' && (
            <CaseStudies
              selectedCategory={caseStudyFilter}
              onSelectCategory={setCaseStudyFilter}
              onNavigateHome={() => handleNavigateRoute('home')}
              onOpenStudy={handleOpenStudy}
              onConsult={() => handleNavigateRoute('consultation')}
            />
          )}

          {isStudyDetail && (
            <CaseStudyDetail
              studySlug={studyDetailSlug}
              onNavigateHome={() => handleNavigateRoute('home')}
              onBackToStudies={() => handleNavigateRoute('case-studies')}
              onOpenStudy={handleOpenStudy}
              onConsultIndustry={handleConsultIndustry}
            />
          )}

          {currentRoute === 'insights' && (
            <Insights
              selectedCategory={insightFilter}
              onSelectCategory={setInsightFilter}
              onNavigateHome={() => handleNavigateRoute('home')}
              onOpenArticle={handleOpenArticle}
              onConsult={() => handleNavigateRoute('consultation')}
            />
          )}

          {isInsightDetail && (
            <InsightDetail
              articleSlug={insightDetailSlug}
              onNavigateHome={() => handleNavigateRoute('home')}
              onBackToInsights={() => handleNavigateRoute('insights')}
              onOpenArticle={handleOpenArticle}
              onConsult={() => handleNavigateRoute('consultation')}
            />
          )}

          {currentRoute === 'leadership' && (
            <Leadership
              onNavigateHome={() => handleNavigateRoute('home')}
              onConsult={() => handleNavigateRoute('consultation')}
              onExploreAbout={() => handleNavigateRoute('about')}
            />
          )}

          {currentRoute === 'contact' && (
            <Contact
              onNavigateHome={() => handleNavigateRoute('home')}
              onConsult={() => handleNavigateRoute('consultation')}
            />
          )}

          {currentRoute === 'consultation' && (
            <Consultation
              initialService={consultService}
              initialIndustry={consultIndustry}
              onNavigateHome={() => handleNavigateRoute('home')}
              onExploreServices={() => handleNavigateRoute('services')}
            />
          )}
        </PageTransition>
      </main>

      <Footer onNavigateRoute={handleNavigateRoute} />
    </TemplateLayout>
  );
};

export const Template8: TemplateDefinition = {
  ...meridianMetadata,
  component: MeridianPartnersSite,
  heroSceneComponent: HeroScene,
};

export default MeridianPartnersSite;
