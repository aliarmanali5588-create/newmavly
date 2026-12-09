import React from 'react';
import { Hero } from '../sections/Hero';
import { AboutSection } from '../sections/AboutSection';
import { SelectedProjects } from '../sections/SelectedProjects';
import { ServicesSection } from '../sections/ServicesSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { MaterialSection } from '../sections/MaterialSection';
import { ProjectGallery } from '../sections/ProjectGallery';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { ContactCTA } from '../sections/ContactCTA';
import type { AtelierPageKey } from '../data/atelierData';

interface HomePageProps {
  compact?: boolean;
  onNavigatePage: (page: AtelierPageKey) => void;
}

export const Home: React.FC<HomePageProps> = ({
  compact = false,
  onNavigatePage,
}) => {
  const handleExploreWork = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div>
      <Hero
        compact={compact}
        onExploreWork={handleExploreWork}
        onNavigatePage={onNavigatePage}
      />
      <AboutSection onNavigatePage={onNavigatePage} />
      <SelectedProjects onNavigatePage={onNavigatePage} />
      <ServicesSection onNavigatePage={onNavigatePage} />
      <PhilosophySection />
      <MaterialSection compact={compact} />
      <ProjectGallery />
      <TestimonialsSection />
      <ContactCTA onNavigatePage={onNavigatePage} />
    </div>
  );
};

export default Home;
