import { TemplateMetadata } from '../types';
import { formaflowTheme } from './theme';
import posterImg from '../../src/assets/images/formaflow_poster_3d_1796799532915.jpg';

export const formaflowMetadata: TemplateMetadata = {
  id: 'template2',
  name: 'FormaFlow',
  slug: 'formaflow',
  category: 'SaaS & Technology',
  styleLabel: 'Obsidian 3D Workspace',
  shortDescription:
    'A premium SaaS website template with immersive dimensional product showcases and sophisticated workflow visuals.',
  detailedDescription:
    'FormaFlow is a modern Obsidian-themed SaaS product website featuring an interactive 3D productivity workspace hero, layered live product mockups, interactive workflow & analytics views, and five complete pages.',
  tags: ['SaaS', 'Technology', 'Workflow', 'Obsidian UI', '3D Workspace'],
  theme: formaflowTheme,
  version: '2.0.0',
  previewPoster: posterImg,
  pagesList: ['Home', 'Product', 'Solutions', 'Pricing', 'Contact'],
};
