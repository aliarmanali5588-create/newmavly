import type { TemplateMetadata } from '../types';
import { saffronTheme } from './theme';
import posterImg from '../../src/assets/images/saffron_poster_table_1796800978996.jpg';

export const saffronMetadata: TemplateMetadata = {
  id: 'template6',
  name: 'Saffron Table',
  slug: 'saffron-table',
  category: 'Restaurant',
  styleLabel: 'Olive, Cream & Terracotta Dining',
  shortDescription:
    'A refined fine-dining website with immersive 3D culinary visuals, editorial layouts and elegant reservation experiences.',
  detailedDescription:
    'Saffron Table presents contemporary fine dining through Warm Cream editorial layouts, an interactive 3D plated dining-table centerpiece, seasonal menus, chef narrative, gallery filters, and local reservation validation.',
  tags: ['Restaurant', 'Fine Dining', 'Hospitality', '3D Culinary'],
  theme: saffronTheme,
  version: '2.0.0',
  previewPoster: posterImg,
  pagesList: [
    'Home',
    'Our Story',
    'Menu',
    'Our Chef',
    'Experience',
    'Gallery',
    'Reservations',
    'Contact',
  ],
};
