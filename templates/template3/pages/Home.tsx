import React from 'react';
import type { MonographPageRoute } from '../data/monographData';
import { Hero } from '../sections/Hero';
import { CreativeIntroduction } from '../sections/CreativeIntroduction';
import { SelectedWork } from '../sections/SelectedWork';
import { PhilosophySection } from '../sections/PhilosophySection';
import { ServicesSection } from '../sections/ServicesSection';
import { VisualExperiment } from '../sections/VisualExperiment';
import { CapabilitiesSection } from '../sections/CapabilitiesSection';
import { StudioSection } from '../sections/StudioSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { ContactCTA } from '../sections/ContactCTA';

interface HomeProps {
  compact?: boolean;
  onNavigateRoute: (route: MonographPageRoute) => void;
}

export const Home: React.FC<HomeProps> = ({
  compact = false,
  onNavigateRoute,
}) => {
  const scrollToWork = () => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Hero
        compact={compact}
        onNavigateRoute={onNavigateRoute}
        onScrollToWork={scrollToWork}
      />
      <CreativeIntroduction onNavigateRoute={onNavigateRoute} />
      <SelectedWork onNavigateRoute={onNavigateRoute} />
      <PhilosophySection />
      <ServicesSection onNavigateRoute={onNavigateRoute} />
      <VisualExperiment compact={compact} />
      <CapabilitiesSection />
      <StudioSection onNavigateRoute={onNavigateRoute} />
      <TestimonialsSection />
      <ContactCTA onNavigateRoute={onNavigateRoute} />
    </>
  );
};

export default Home;
