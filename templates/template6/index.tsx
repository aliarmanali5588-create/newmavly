import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps, TemplateDefinition } from '../types';
import type {
  GalleryCategory,
  MenuCategory,
  SaffronPageRoute,
} from './data/restaurantData';
import { saffronMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { Story } from './pages/Story';
import { Menu } from './pages/Menu';
import { Chef } from './pages/Chef';
import { Experience } from './pages/Experience';
import { Gallery } from './pages/Gallery';
import { Reservations } from './pages/Reservations';
import { Contact } from './pages/Contact';

function normalizeSaffronRoute(value?: string): SaffronPageRoute {
  const lower = (value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (lower === 'story' || lower === 'our story' || lower === 'our-story') {
    return 'story';
  }
  if (lower === 'menu' || lower === 'seasonal menu') return 'menu';
  if (lower === 'chef' || lower === 'our chef' || lower === 'our-chef') {
    return 'chef';
  }
  if (
    lower === 'experience' ||
    lower === 'dining experience' ||
    lower === 'dining-experience'
  ) {
    return 'experience';
  }
  if (lower === 'gallery') return 'gallery';
  if (lower === 'reservations' || lower === 'reservation') {
    return 'reservations';
  }
  if (lower === 'contact') return 'contact';
  return 'home';
}

export const SaffronTableSite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalRoute, setInternalRoute] = useState<SaffronPageRoute>(() =>
    normalizeSaffronRoute(controlledPage)
  );
  const [menuFilter, setMenuFilter] = useState<'All' | MenuCategory>('All');
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('All');
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalRoute(normalizeSaffronRoute(controlledPage));
    }
  }, [controlledPage]);

  const currentRoute =
    controlledPage !== undefined
      ? normalizeSaffronRoute(controlledPage)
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

  const handleNavigateRoute = (nextRoute: SaffronPageRoute) => {
    setInternalRoute(nextRoute);
    onPageChange?.(nextRoute);
    scrollViewportTop();
  };

  return (
    <TemplateLayout className="template6-root min-h-full bg-[#F5F1E8] text-[#252622]">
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
            />
          )}

          {currentRoute === 'story' && (
            <Story
              compact={isCompact}
              onReserve={() => handleNavigateRoute('reservations')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'menu' && (
            <Menu
              selectedCategory={menuFilter}
              onSelectCategory={setMenuFilter}
              onReserveTable={() => handleNavigateRoute('reservations')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'chef' && (
            <Chef
              onReserveTable={() => handleNavigateRoute('reservations')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'experience' && (
            <Experience
              compact={isCompact}
              onReserveTable={() => handleNavigateRoute('reservations')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'gallery' && (
            <Gallery
              selectedCategory={galleryFilter}
              onSelectCategory={setGalleryFilter}
              onReserveTable={() => handleNavigateRoute('reservations')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'reservations' && (
            <Reservations
              onOpenMenu={() => handleNavigateRoute('menu')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'contact' && <Contact />}
        </PageTransition>
      </main>

      <Footer onNavigateRoute={handleNavigateRoute} />
    </TemplateLayout>
  );
};

export const Template6: TemplateDefinition = {
  ...saffronMetadata,
  component: SaffronTableSite,
  heroSceneComponent: HeroScene,
};

export default SaffronTableSite;
