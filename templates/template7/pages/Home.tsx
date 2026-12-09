import React from 'react';
import type { AetherPageRoute, RoomSlug } from '../data/resortData';
import { HeroSection } from '../sections/HeroSection';
import { StayIntroSection } from '../sections/StayIntroSection';
import { FeaturedRoomsSection } from '../sections/FeaturedRoomsSection';
import { ArchitectureSurroundingsSection } from '../sections/ArchitectureSurroundingsSection';
import { SignatureExperiencesSection } from '../sections/SignatureExperiencesSection';
import { EditorialPhotographySection } from '../sections/EditorialPhotographySection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { LocationIntroSection } from '../sections/LocationIntroSection';
import { BookingCTASection } from '../sections/BookingCTASection';

export interface HomeProps {
  compact?: boolean;
  onNavigateRoute: (route: AetherPageRoute) => void;
  onOpenRoom: (slug: RoomSlug) => void;
  onInquireRoom: (slug: RoomSlug) => void;
  onInquireExperience: (title: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  compact = false,
  onNavigateRoute,
  onOpenRoom,
  onInquireRoom,
  onInquireExperience,
}) => {
  return (
    <div>
      <HeroSection
        compact={compact}
        onExploreRooms={() => onNavigateRoute('rooms')}
        onDiscoverExperiences={() => onNavigateRoute('experiences')}
      />

      <StayIntroSection onReadStory={() => onNavigateRoute('about')} />

      <FeaturedRoomsSection
        onOpenRooms={() => onNavigateRoute('rooms')}
        onOpenRoom={onOpenRoom}
        onInquireRoom={onInquireRoom}
      />

      <ArchitectureSurroundingsSection
        onOpenAbout={() => onNavigateRoute('about')}
      />

      <SignatureExperiencesSection
        onOpenExperiences={() => onNavigateRoute('experiences')}
        onInquireExperience={onInquireExperience}
      />

      <EditorialPhotographySection
        onOpenGallery={() => onNavigateRoute('gallery')}
      />

      <TestimonialsSection />

      <LocationIntroSection
        onOpenLocation={() => onNavigateRoute('location')}
      />

      <BookingCTASection
        onBookStay={() => onNavigateRoute('booking')}
        onContactConcierge={() => onNavigateRoute('contact')}
      />
    </div>
  );
};

export default Home;
