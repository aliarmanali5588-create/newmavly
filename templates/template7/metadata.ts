import type { TemplateMetadata } from '../types';
import { aetherTheme } from './theme';
import heroResortImg from '../../src/assets/images/aether_hero_resort_1796801988045.jpg';

export const aetherMetadata: TemplateMetadata = {
  id: 'template7',
  name: 'Aether Stay',
  slug: 'aether-stay',
  category: 'Hotel',
  styleLabel: 'Warm Sand, Stone & Forest Architecture',
  shortDescription:
    'An immersive boutique hotel website featuring architectural 3D visuals, luxury room showcases and refined booking inquiries.',
  detailedDescription:
    'Aether Stay pairs Warm Sand and Soft Ivory editorial layouts with a real-time 3D architectural resort diorama, four distinctive suites with individual detail pages, curated nature experiences, filtered gallery with lightbox, and locally validated booking inquiries.',
  tags: ['Hotel', 'Boutique Resort', 'Architecture', '3D Diorama'],
  theme: aetherTheme,
  version: '2.0.0',
  previewPoster: heroResortImg,
  pagesList: [
    'Stay',
    'Rooms',
    'Experiences',
    'Gallery',
    'Location',
    'Booking',
    'Our Story',
    'Contact',
  ],
};
