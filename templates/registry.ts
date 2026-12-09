import type { LazyTemplateEntry, TemplateMetadata } from './types';
import { atelierMetadata } from './template1/metadata';
import { formaflowMetadata } from './template2/metadata';
import { monographMetadata } from './template3/metadata';
import { maisonMetadata } from './template4/metadata';
import { northstarMetadata } from './template5/metadata';
import { saffronMetadata } from './template6/metadata';
import { aetherMetadata } from './template7/metadata';
import { meridianMetadata } from './template8/metadata';

export const templatesRegistry: Record<string, LazyTemplateEntry> = {
  template1: {
    ...atelierMetadata,
    loadTemplate: () => import('./template1/index'),
    loadHeroScene: () => import('./template1/scenes/HeroScene'),
  },
  template2: {
    ...formaflowMetadata,
    loadTemplate: () => import('./template2/index'),
    loadHeroScene: () => import('./template2/scenes/HeroScene'),
  },
  template3: {
    ...monographMetadata,
    loadTemplate: () => import('./template3/index'),
    loadHeroScene: () => import('./template3/scenes/HeroScene'),
  },
  template4: {
    ...maisonMetadata,
    loadTemplate: () => import('./template4/index'),
    loadHeroScene: () => import('./template4/scenes/HeroScene'),
  },
  template5: {
    ...northstarMetadata,
    loadTemplate: () => import('./template5/index'),
    loadHeroScene: () => import('./template5/scenes/HeroScene'),
  },
  template6: {
    ...saffronMetadata,
    loadTemplate: () => import('./template6/index'),
    loadHeroScene: () => import('./template6/scenes/HeroScene'),
  },
  template7: {
    ...aetherMetadata,
    loadTemplate: () => import('./template7/index'),
    loadHeroScene: () => import('./template7/scenes/HeroScene'),
  },
  template8: {
    ...meridianMetadata,
    loadTemplate: () => import('./template8/index'),
    loadHeroScene: () => import('./template8/scenes/HeroScene'),
  },
};

export const getAllTemplates = (): LazyTemplateEntry[] => {
  return Object.values(templatesRegistry);
};

export const getTemplateById = (id: string): LazyTemplateEntry | undefined => {
  return templatesRegistry[id];
};

export const getTemplateMetadataById = (id: string): TemplateMetadata | undefined => {
  return templatesRegistry[id];
};
