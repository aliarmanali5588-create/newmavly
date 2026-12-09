import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps, TemplateDefinition } from '../types';
import {
  MONOGRAPH_PROJECTS,
  type MonographPageRoute,
  type WorkFilterCategory,
} from './data/monographData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { Work } from './pages/Work';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { ProjectDetail } from './pages/ProjectDetail';
import { monographMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';

function normalizeMonographRoute(value?: string): MonographPageRoute {
  const lower = (value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (lower === 'work' || lower === 'works') return 'work';
  if (lower === 'about') return 'about';
  if (lower === 'contact') return 'contact';
  if (lower.startsWith('work/')) {
    const slug = lower.slice('work/'.length);
    const valid = MONOGRAPH_PROJECTS.some((p) => p.slug === slug);
    return valid ? (`work/${slug}` as MonographPageRoute) : 'work';
  }
  return 'home';
}

export const MonographSite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalRoute, setInternalRoute] = useState<MonographPageRoute>(() =>
    normalizeMonographRoute(controlledPage)
  );
  const [workFilter, setWorkFilter] = useState<WorkFilterCategory>('All');
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalRoute(normalizeMonographRoute(controlledPage));
    }
  }, [controlledPage]);

  const currentRoute =
    controlledPage !== undefined
      ? normalizeMonographRoute(controlledPage)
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

  const handleNavigateRoute = (nextRoute: MonographPageRoute) => {
    setInternalRoute(nextRoute);
    onPageChange?.(nextRoute);
    scrollViewportTop();
  };

  const isDetailRoute = currentRoute.startsWith('work/');
  const detailSlug = isDetailRoute ? currentRoute.slice('work/'.length) : '';

  return (
    <TemplateLayout className="template3-root min-h-full bg-[#F4F1EA] text-[#171717]">
      <div ref={topAnchorRef} aria-hidden="true" />
      <Navbar
        activeRoute={currentRoute}
        onNavigateRoute={handleNavigateRoute}
        compact={isCompact}
      />
      <main>
        <PageTransition pageKey={currentRoute}>
          {currentRoute === 'home' && (
            <Home compact={isCompact} onNavigateRoute={handleNavigateRoute} />
          )}
          {currentRoute === 'work' && (
            <Work
              activeFilter={workFilter}
              onFilterChange={setWorkFilter}
              onNavigateRoute={handleNavigateRoute}
            />
          )}
          {isDetailRoute && (
            <ProjectDetail
              projectSlug={detailSlug}
              onNavigateRoute={handleNavigateRoute}
            />
          )}
          {currentRoute === 'about' && (
            <About compact={isCompact} onNavigateRoute={handleNavigateRoute} />
          )}
          {currentRoute === 'contact' && <Contact />}
        </PageTransition>
      </main>
      <Footer onNavigateRoute={handleNavigateRoute} />
    </TemplateLayout>
  );
};

export const Template3: TemplateDefinition = {
  ...monographMetadata,
  component: MonographSite,
  heroSceneComponent: HeroScene,
};

export default MonographSite;
