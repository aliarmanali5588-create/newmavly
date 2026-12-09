import type { TemplateMetadata } from '../types';
import { monographTheme } from './theme';
import posterImg from '../../src/assets/images/monograph_poster_3d_1796799898321.jpg';

export const monographMetadata: TemplateMetadata = {
  id: 'template3',
  name: 'Monograph',
  slug: 'monograph',
  category: 'Creative Portfolio',
  styleLabel: 'Editorial Monograph',
  shortDescription:
    'An experimental editorial portfolio featuring dimensional typography, original 3D artwork and sophisticated visual storytelling.',
  detailedDescription:
    'Monograph is an independent creative direction and digital design studio portfolio built in warm ivory, carbon black, warm concrete, and subtle electric chartreuse accents, featuring extruded 3D typography sculptures and multi-page editorial project studies.',
  tags: ['Creative Portfolio', 'Editorial', '3D Typography', 'Art Direction'],
  theme: monographTheme,
  version: '2.0.0',
  previewPoster: posterImg,
  pagesList: ['Home', 'Work', 'About', 'Contact'],
};
