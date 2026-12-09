import { TemplateMetadata } from '../types';
import { atelierTheme } from './theme';
import posterImg from '../../src/assets/images/atelier_house_of_light_1796799170714.jpg';

export const atelierMetadata: TemplateMetadata = {
  id: 'template1',
  name: 'Atelier Nord',
  slug: 'atelier-nord',
  category: 'Architecture',
  styleLabel: 'Architectural Editorial',
  shortDescription:
    'Serene architectural studio website crafted in soft ivory, limestone, natural travertine, and interactive 3D spatial geometry.',
  detailedDescription:
    'Atelier Nord is an architectural editorial website featuring an interactive 3D cantilevered limestone pavilion, multi-page navigation across Home, About, Services, and Contact, interactive material studies, and calm editorial rhythm.',
  tags: ['Architecture', 'Interiors', 'Limestone', '3D Pavilion'],
  theme: atelierTheme,
  version: '2.0.0',
  previewPoster: posterImg,
  pagesList: ['Home', 'About', 'Services', 'Contact'],
};
