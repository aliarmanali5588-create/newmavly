import type { TemplateMetadata } from '../types';
import { meridianTheme } from './theme';
import posterHqImg from '../../src/assets/images/meridian_poster_hq_1796802288681.jpg';

export const meridianMetadata: TemplateMetadata = {
  id: 'template8',
  name: 'Meridian Partners',
  slug: 'meridian-partners',
  category: 'Business',
  styleLabel: 'Navy, Porcelain & Executive Precision',
  shortDescription:
    'A premium corporate consulting website featuring architectural 3D visuals, professional business services, case studies and consultation inquiries.',
  detailedDescription:
    'Meridian Partners presents an established corporate advisory website with an interactive 3D architectural sculpture, six structured consulting service detail routes, industry capabilities, filtered case studies and insights, leadership profiles, and locally validated consultation intake.',
  tags: [
    'Business',
    'Consulting',
    'Corporate',
    'Professional Services',
    'Strategy',
    'B2B',
  ],
  theme: meridianTheme,
  version: '1.0.0',
  previewPoster: posterHqImg,
  pagesList: [
    'Home',
    'About',
    'Services',
    'Industries',
    'Case Studies',
    'Insights',
    'Leadership',
    'Contact',
    'Consultation',
  ],
};
