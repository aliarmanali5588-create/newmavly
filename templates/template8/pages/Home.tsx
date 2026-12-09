import React from 'react';
import type {
  CaseStudySlug,
  InsightSlug,
  MeridianPageRoute,
  ServiceSlug,
} from '../data/corporateData';
import { HeroSection } from '../sections/HeroSection';
import { CompanyIntroSection } from '../sections/CompanyIntroSection';
import { BusinessExpertiseSection } from '../sections/BusinessExpertiseSection';
import { ServicesOverviewSection } from '../sections/ServicesOverviewSection';
import { IndustriesServedSection } from '../sections/IndustriesServedSection';
import { ApproachSection } from '../sections/ApproachSection';
import { FeaturedCaseStudiesSection } from '../sections/FeaturedCaseStudiesSection';
import { BusinessInsightsSection } from '../sections/BusinessInsightsSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface HomeProps {
  compact?: boolean;
  onNavigateRoute: (route: MeridianPageRoute) => void;
  onOpenService: (slug: ServiceSlug) => void;
  onOpenStudy: (slug: CaseStudySlug) => void;
  onOpenArticle: (slug: InsightSlug) => void;
}

export const Home: React.FC<HomeProps> = ({
  compact = false,
  onNavigateRoute,
  onOpenService,
  onOpenStudy,
  onOpenArticle,
}) => {
  return (
    <div>
      <HeroSection
        compact={compact}
        onExploreExpertise={() => onNavigateRoute('services')}
        onTalkToTeam={() => onNavigateRoute('consultation')}
      />

      <CompanyIntroSection onOpenAbout={() => onNavigateRoute('about')} />

      <BusinessExpertiseSection />

      <ServicesOverviewSection
        onOpenService={onOpenService}
        onViewAllServices={() => onNavigateRoute('services')}
      />

      <IndustriesServedSection
        onViewIndustries={() => onNavigateRoute('industries')}
        onExploreService={onOpenService}
      />

      <ApproachSection
        onOpenLeadership={() => onNavigateRoute('leadership')}
      />

      <FeaturedCaseStudiesSection
        onOpenStudy={onOpenStudy}
        onViewAllStudies={() => onNavigateRoute('case-studies')}
      />

      <BusinessInsightsSection
        onOpenArticle={onOpenArticle}
        onViewAllInsights={() => onNavigateRoute('insights')}
      />

      <TestimonialsSection />

      <ConsultationCTASection
        onConsult={() => onNavigateRoute('consultation')}
        onSecondaryAction={() => onNavigateRoute('case-studies')}
      />
    </div>
  );
};
