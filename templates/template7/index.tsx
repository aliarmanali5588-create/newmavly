import React, { useEffect, useRef, useState } from 'react';
import './styles.css';
import { TemplateLayout } from '../shared/TemplateLayout';
import type { TemplateComponentProps, TemplateDefinition } from '../types';
import {
  AETHER_ROOMS,
  type AetherPageRoute,
  type GalleryCategory,
  type RoomSlug,
} from './data/resortData';
import { aetherMetadata } from './metadata';
import { HeroScene } from './scenes/HeroScene';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { Rooms } from './pages/Rooms';
import { RoomDetail } from './pages/RoomDetail';
import { Experiences } from './pages/Experiences';
import { Gallery } from './pages/Gallery';
import { Location } from './pages/Location';
import { Booking } from './pages/Booking';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

function normalizeAetherRoute(value?: string): AetherPageRoute {
  const lower = (value ?? '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (lower === 'rooms') return 'rooms';
  if (lower.startsWith('rooms/')) {
    const slug = lower.slice('rooms/'.length);
    const valid = AETHER_ROOMS.some((r) => r.slug === slug);
    return valid ? (`rooms/${slug}` as AetherPageRoute) : 'rooms';
  }
  if (lower === 'experiences') return 'experiences';
  if (lower === 'gallery') return 'gallery';
  if (lower === 'location') return 'location';
  if (lower === 'booking' || lower === 'book') return 'booking';
  if (lower === 'about' || lower === 'our story' || lower === 'our-story') {
    return 'about';
  }
  if (lower === 'contact') return 'contact';
  return 'home';
}

export const AetherStaySite: React.FC<TemplateComponentProps> = ({
  viewportMode = 'desktop',
  activePage: controlledPage,
  onPageChange,
}) => {
  const [internalRoute, setInternalRoute] = useState<AetherPageRoute>(() =>
    normalizeAetherRoute(controlledPage)
  );
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('All');
  const [selectedRoomForBooking, setSelectedRoomForBooking] =
    useState<RoomSlug>('garden-suite');
  const [bookingInquiryNote, setBookingInquiryNote] = useState<string>('');
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (controlledPage !== undefined) {
      setInternalRoute(normalizeAetherRoute(controlledPage));
    }
  }, [controlledPage]);

  const currentRoute =
    controlledPage !== undefined
      ? normalizeAetherRoute(controlledPage)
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

  const handleNavigateRoute = (nextRoute: AetherPageRoute) => {
    setInternalRoute(nextRoute);
    onPageChange?.(nextRoute);
    scrollViewportTop();
  };

  const handleOpenRoom = (slug: RoomSlug) => {
    handleNavigateRoute(`rooms/${slug}` as AetherPageRoute);
  };

  const handleInquireRoom = (slug: RoomSlug) => {
    setSelectedRoomForBooking(slug);
    setBookingInquiryNote('');
    handleNavigateRoute('booking');
  };

  const handleInquireExperience = (experienceTitle: string) => {
    setBookingInquiryNote(`Interested in arranging: ${experienceTitle}`);
    handleNavigateRoute('booking');
  };

  const isRoomDetail = currentRoute.startsWith('rooms/');
  const roomDetailSlug = (
    isRoomDetail ? currentRoute.slice('rooms/'.length) : 'garden-suite'
  ) as RoomSlug;

  return (
    <TemplateLayout className="template7-root min-h-full bg-[#E9E1D3] text-[#292C28]">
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
              onOpenRoom={handleOpenRoom}
              onInquireRoom={handleInquireRoom}
              onInquireExperience={handleInquireExperience}
            />
          )}

          {currentRoute === 'rooms' && (
            <Rooms
              onOpenRoom={handleOpenRoom}
              onInquireRoom={handleInquireRoom}
              onBookStay={() => handleNavigateRoute('booking')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {isRoomDetail && (
            <RoomDetail
              roomSlug={roomDetailSlug}
              onBackToRooms={() => handleNavigateRoute('rooms')}
              onOpenRoom={handleOpenRoom}
              onInquireRoom={handleInquireRoom}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'experiences' && (
            <Experiences
              onInquireExperience={handleInquireExperience}
              onBookStay={() => handleNavigateRoute('booking')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'gallery' && (
            <Gallery
              selectedCategory={galleryFilter}
              onSelectCategory={setGalleryFilter}
              onBookStay={() => handleNavigateRoute('booking')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'location' && (
            <Location
              onBookStay={() => handleNavigateRoute('booking')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'booking' && (
            <Booking
              initialRoomSlug={selectedRoomForBooking}
              initialNote={bookingInquiryNote}
              onOpenRooms={() => handleNavigateRoute('rooms')}
              onContact={() => handleNavigateRoute('contact')}
            />
          )}

          {currentRoute === 'about' && (
            <About
              compact={isCompact}
              onBookStay={() => handleNavigateRoute('booking')}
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

export const Template7: TemplateDefinition = {
  ...aetherMetadata,
  component: AetherStaySite,
  heroSceneComponent: HeroScene,
};

export default AetherStaySite;
