import React from 'react';
import type { NorthstarPageRoute } from '../components/Navbar';
import { Hero } from '../sections/Hero';
import { StudioIntroduction } from '../sections/StudioIntroduction';
import { SelectedWork } from '../sections/SelectedWork';
import { CapabilitiesSection } from '../sections/CapabilitiesSection';
import { ManifestoSection } from '../sections/ManifestoSection';
import { VisualExperiment } from '../sections/VisualExperiment';
import { ProcessSection } from '../sections/ProcessSection';
import { StudioSection } from '../sections/StudioSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { ContactCTA } from '../sections/ContactCTA';

export interface HomeProps {
  compact?: boolean;
  onNavigateRoute: (route: NorthstarPageRoute) => void;
  onOpenProject: (slug: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  compact = false,
  onNavigateRoute,
  onOpenProject,
}) => {
  return (
    <div>
      <Hero
        compact={compact}
        onExploreWork={() => onNavigateRoute('work')}
        onContact={() => onNavigateRoute('contact')}
      />

      <StudioIntroduction onDiscoverStudio={() => onNavigateRoute('about')} />

      <SelectedWork
        onOpenProject={onOpenProject}
        onViewAllWork={() => onNavigateRoute('work')}
      />

      <CapabilitiesSection
        onExploreServices={() => onNavigateRoute('services')}
      />

      <ManifestoSection />

      <VisualExperiment compact={compact} />

      <ProcessSection />

      <StudioSection onOpenAbout={() => onNavigateRoute('about')} />

      <TestimonialsSection />

      <ContactCTA
        onStartConversation={() => onNavigateRoute('contact')}
        onExploreWork={() => onNavigateRoute('work')}
      />
    </div>
  );
};

export default Home;
