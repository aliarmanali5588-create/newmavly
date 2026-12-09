import React from 'react';
import type { FormaFlowPageKey } from '../data/formaflowData';
import { Hero } from '../sections/Hero';
import { ProductShowcase } from '../sections/ProductShowcase';
import { FeaturesSection } from '../sections/FeaturesSection';
import { WorkflowSection } from '../sections/WorkflowSection';
import { AnalyticsSection } from '../sections/AnalyticsSection';
import { IntegrationsSection } from '../sections/IntegrationsSection';
import { SolutionsSection } from '../sections/SolutionsSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { PricingSection } from '../sections/PricingSection';
import { FAQSection } from '../sections/FAQSection';
import { FinalCTA } from '../sections/FinalCTA';

interface HomeProps {
  compact?: boolean;
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

export const Home: React.FC<HomeProps> = ({
  compact = false,
  onNavigatePage,
}) => {
  const scrollToSection = (sectionId: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Hero
        compact={compact}
        onExplorePlatform={() => scrollToSection('product-showcase')}
        onSeeHowItWorks={() => scrollToSection('workflow')}
        onNavigatePage={onNavigatePage}
      />
      <ProductShowcase compact={compact} />
      <FeaturesSection onNavigatePage={onNavigatePage} />
      <WorkflowSection />
      <AnalyticsSection compact={compact} />
      <IntegrationsSection />
      <SolutionsSection onNavigatePage={onNavigatePage} />
      <TestimonialsSection />
      <PricingSection onNavigatePage={onNavigatePage} />
      <FAQSection />
      <FinalCTA onNavigatePage={onNavigatePage} />
    </>
  );
};

export default Home;
