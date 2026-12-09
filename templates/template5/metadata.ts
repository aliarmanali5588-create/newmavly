import type { TemplateMetadata } from '../types';
import { northstarTheme } from './theme';
import posterImg from '../../src/assets/images/northstar_studio_poster_1796800500605.jpg';

export const northstarMetadata: TemplateMetadata = {
  id: 'template5',
  name: 'Northstar Studio',
  slug: 'northstar-studio',
  category: 'Agency',
  styleLabel: 'Bold Charcoal & Signal Orange',
  shortDescription:
    'An expressive digital creative agency website featuring original 3D sculpture, bold editorial typography and immersive visual storytelling.',
  detailedDescription:
    'Northstar Studio pairs custom procedural Three.js artwork with stark charcoal-and-warm-white editorial architecture, interactive Work filtering, four multi-section project studies, and validated concierge inquiry tools.',
  tags: ['Agency', 'Creative Direction', '3D Sculpture', 'Editorial'],
  theme: northstarTheme,
  version: '2.0.0',
  previewPoster: posterImg,
  pagesList: ['Home', 'Work', 'Services', 'About', 'Contact'],
};
