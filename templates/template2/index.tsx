import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps, TemplateDefinition } from '../types';
import type { FormaFlowPageKey } from './data/formaflowData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { Product } from './pages/Product';
import { Solutions } from './pages/Solutions';
import { Pricing } from './pages/Pricing';
import { Contact } from './pages/Contact';
import { formaflowMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';

function normalizeFormaFlowPage(value?: string): FormaFlowPageKey {
  const lower = (value ?? '').trim().toLowerCase();
  if (lower === 'product') return 'product';
  if (lower === 'solutions') return 'solutions';
  if (lower === 'pricing') return 'pricing';
  if (lower === 'contact') return 'contact';
  return 'home';
}

export const FormaFlowSite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalPage, setInternalPage] = useState<FormaFlowPageKey>(() =>
    normalizeFormaFlowPage(controlledPage)
  );
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalPage(normalizeFormaFlowPage(controlledPage));
    }
  }, [controlledPage]);

  const currentPage =
    controlledPage !== undefined
      ? normalizeFormaFlowPage(controlledPage)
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

  const handleNavigatePage = (nextPage: FormaFlowPageKey) => {
    setInternalPage(nextPage);
    onPageChange?.(nextPage);
    scrollViewportTop();
  };

  return (
    <TemplateLayout className="template2-root min-h-full bg-[#101114] text-[#F5F5F3]">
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
          {currentPage === 'product' && (
            <Product compact={isCompact} onNavigatePage={handleNavigatePage} />
          )}
          {currentPage === 'solutions' && (
            <Solutions onNavigatePage={handleNavigatePage} />
          )}
          {currentPage === 'pricing' && (
            <Pricing onNavigatePage={handleNavigatePage} />
          )}
          {currentPage === 'contact' && <Contact />}
        </PageTransition>
      </main>
      <Footer onNavigatePage={handleNavigatePage} />
    </TemplateLayout>
  );
};

export const Template2: TemplateDefinition = {
  ...formaflowMetadata,
  component: FormaFlowSite,
  heroSceneComponent: HeroScene,
};

export default FormaFlowSite;
