import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps, TemplateDefinition } from '../types';
import {
  NORTHSTAR_PROJECTS,
  type NorthstarWorkCategory,
} from './data/projects';
import { northstarMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';
import { Navbar, type NorthstarPageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { Work } from './pages/Work';
import { ProjectDetail } from './pages/ProjectDetail';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

function normalizeNorthstarRoute(value?: string): NorthstarPageRoute {
  const lower = (value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (lower === 'work' || lower === 'works') return 'work';
  if (lower === 'services' || lower === 'capabilities') return 'services';
  if (lower === 'about') return 'about';
  if (lower === 'contact') return 'contact';
  if (lower.startsWith('work/')) {
    const slug = lower.slice('work/'.length);
    const exists = NORTHSTAR_PROJECTS.some((p) => p.slug === slug);
    return exists ? (`work/${slug}` as NorthstarPageRoute) : 'work';
  }
  return 'home';
}

export const NorthstarStudioSite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalRoute, setInternalRoute] = useState<NorthstarPageRoute>(() =>
    normalizeNorthstarRoute(controlledPage)
  );
  const [workFilter, setWorkFilter] = useState<NorthstarWorkCategory>('All');
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalRoute(normalizeNorthstarRoute(controlledPage));
    }
  }, [controlledPage]);

  const currentRoute =
    controlledPage !== undefined
      ? normalizeNorthstarRoute(controlledPage)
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

  const handleNavigateRoute = (nextRoute: NorthstarPageRoute) => {
    setInternalRoute(nextRoute);
    onPageChange?.(nextRoute);
    scrollViewportTop();
  };

  const handleOpenProject = (slug: string) => {
    handleNavigateRoute(`work/${slug}` as NorthstarPageRoute);
  };

  const isDetailRoute = currentRoute.startsWith('work/');
  const detailSlug = isDetailRoute ? currentRoute.slice('work/'.length) : '';

  return (
    <TemplateLayout className="template5-root min-h-full bg-[#111315] text-[#F4F2ED]">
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
              onOpenProject={handleOpenProject}
            />
          )}

          {currentRoute === 'work' && (
            <Work
              selectedCategory={workFilter}
              onSelectCategory={setWorkFilter}
              onOpenProject={handleOpenProject}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {isDetailRoute && (
            <ProjectDetail
              projectSlug={detailSlug}
              onBackToWork={() => handleNavigateRoute('work')}
              onOpenProject={handleOpenProject}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'services' && (
            <Services
              compact={isCompact}
              onStartInquiry={() => handleNavigateRoute('contact')}
              onExploreWork={() => handleNavigateRoute('work')}
            />
          )}

          {currentRoute === 'about' && (
            <About
              onContact={() => handleNavigateRoute('contact')}
              onExploreWork={() => handleNavigateRoute('work')}
            />
          )}

          {currentRoute === 'contact' && <Contact />}
        </PageTransition>
      </main>

      <Footer onNavigateRoute={handleNavigateRoute} />
    </TemplateLayout>
  );
};

export const Template5: TemplateDefinition = {
  ...northstarMetadata,
  component: NorthstarStudioSite,
  heroSceneComponent: HeroScene,
};

export default NorthstarStudioSite;
