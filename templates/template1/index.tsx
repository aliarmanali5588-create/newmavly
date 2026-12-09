import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps } from '../types';
import type { AtelierPageKey } from './data/atelierData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { atelierMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';
import type { TemplateDefinition } from '../types';

function normalizeAtelierPage(value?: string): AtelierPageKey {
  const lower = (value ?? '').trim().toLowerCase();
  if (lower === 'about') return 'about';
  if (lower === 'services') return 'services';
  if (lower === 'contact') return 'contact';
  return 'home';
}

export const AtelierNordSite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalPage, setInternalPage] = useState<AtelierPageKey>(() =>
    normalizeAtelierPage(controlledPage)
  );
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalPage(normalizeAtelierPage(controlledPage));
    }
  }, [controlledPage]);

  const currentPage =
    controlledPage !== undefined
      ? normalizeAtelierPage(controlledPage)
      : internalPage;

  const isCompact = viewportMode === 'mobile';

  const scrollViewportTop = () => {
    if (topAnchorRef.current) {
      topAnchorRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0 });
    }
  };

  const handleNavigatePage = (nextPage: AtelierPageKey) => {
    setInternalPage(nextPage);
    onPageChange?.(nextPage);
    scrollViewportTop();
  };

  return (
    <TemplateLayout className="template1-root min-h-full bg-[#F6F4EF] text-[#20231F]">
      <div ref={topAnchorRef} aria-hidden="true" />
      <Navbar
        activePage={currentPage}
        onNavigatePage={handleNavigatePage}
        compact={isCompact}
      />
      <main>
        <PageTransition pageKey={currentPage}>
          {currentPage === 'home' && (
            <Home compact={isCompact} onNavigatePage={handleNavigatePage} />
          )}
          {currentPage === 'about' && (
            <About onNavigatePage={handleNavigatePage} />
          )}
          {currentPage === 'services' && (
            <Services onNavigatePage={handleNavigatePage} />
          )}
          {currentPage === 'contact' && <Contact />}
        </PageTransition>
      </main>
      <Footer
        onNavigatePage={handleNavigatePage}
        onScrollTop={() => {
          if (topAnchorRef.current) {
            topAnchorRef.current.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }
        }}
      />
    </TemplateLayout>
  );
};

export const Template1: TemplateDefinition = {
  ...atelierMetadata,
  component: AtelierNordSite,
  heroSceneComponent: HeroScene,
};

export default AtelierNordSite;
