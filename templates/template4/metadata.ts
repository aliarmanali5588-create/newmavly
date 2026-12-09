import type { TemplateMetadata } from '../types';
import { maisonTheme } from './theme';
import posterImg from '../../src/assets/images/maison_poster_luxury_1796800161024.jpg';

export const maisonMetadata: TemplateMetadata = {
  id: 'template4',
  name: 'Maison Élan',
  slug: 'maison-elan',
  category: 'E-commerce',
  styleLabel: 'Warm Ivory Editorial Luxury',
  shortDescription:
    'Architectural beauty and skincare storefront with interactive 3D cosmetic packaging and shopping bag experience.',
  detailedDescription:
    'Maison Élan is a refined botanical skincare e-commerce experience pairing editorial typography, tactile 3D glass serum and ceramic jar vessels, interactive product variant selection, local search, and a persistent shopping bag drawer.',
  tags: ['E-commerce', 'Beauty', 'Skincare', '3D Product'],
  theme: maisonTheme,
  version: '2.0.0',
  previewPoster: posterImg,
  pagesList: ['Home', 'Shop', 'Collections', 'About', 'Contact'],
};
