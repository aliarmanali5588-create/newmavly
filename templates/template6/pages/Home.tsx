import React from 'react';
import type { SaffronPageRoute } from '../data/restaurantData';
import { HeroSection } from '../sections/HeroSection';
import { RestaurantIntroSection } from '../sections/RestaurantIntroSection';
import { SignatureDishesSection } from '../sections/SignatureDishesSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { ChefIntroSection } from '../sections/ChefIntroSection';
import { DiningExperienceSection } from '../sections/DiningExperienceSection';
import { EditorialGallerySection } from '../sections/EditorialGallerySection';
import { ReservationCTASection } from '../sections/ReservationCTASection';
import { LocationHoursSection } from '../sections/LocationHoursSection';

export interface HomeProps {
  compact?: boolean;
  onNavigateRoute: (route: SaffronPageRoute) => void;
}

export const Home: React.FC<HomeProps> = ({
  compact = false,
  onNavigateRoute,
}) => {
  return (
    <div>
      <HeroSection
        compact={compact}
        onExploreMenu={() => onNavigateRoute('menu')}
        onReserveTable={() => onNavigateRoute('reservations')}
      />

      <RestaurantIntroSection onReadStory={() => onNavigateRoute('story')} />

      <SignatureDishesSection
        onOpenMenu={() => onNavigateRoute('menu')}
        onReserveTable={() => onNavigateRoute('reservations')}
      />

      <PhilosophySection />

      <ChefIntroSection onOpenChefPage={() => onNavigateRoute('chef')} />

      <DiningExperienceSection
        onOpenExperience={() => onNavigateRoute('experience')}
        onReserve={() => onNavigateRoute('reservations')}
      />

      <EditorialGallerySection
        onOpenGallery={() => onNavigateRoute('gallery')}
      />

      <ReservationCTASection
        onReserveTable={() => onNavigateRoute('reservations')}
        onContactConcierge={() => onNavigateRoute('contact')}
      />

      <LocationHoursSection onOpenContact={() => onNavigateRoute('contact')} />
    </div>
  );
};

export default Home;
