import React from 'react';

export type TemplateCategory =
  | 'All'
  | 'Business'
  | 'SaaS'
  | 'SaaS & Technology'
  | 'Portfolio'
  | 'Creative Portfolio'
  | 'E-commerce'
  | 'Agency'
  | 'Restaurant'
  | 'Architecture'
  | 'Hotel';

export interface TemplateTheme {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  fontFamily: string;
}

export interface TemplateMetadata {
  id: string;
  name: string;
  slug: string;
  category: TemplateCategory;
  styleLabel: string;
  shortDescription: string;
  detailedDescription: string;
  tags: string[];
  theme: TemplateTheme;
  version: string;
  previewPoster: string;
  pagesList: string[];
}

export interface TemplateComponentProps {
  viewportMode?: 'desktop' | 'mobile';
  activePage?: string;
  onPageChange?: (page: string) => void;
}

export interface TemplateDefinition extends TemplateMetadata {
  component: React.ComponentType<TemplateComponentProps>;
  heroSceneComponent: React.ComponentType<{ interactive?: boolean; compact?: boolean }>;
}

export interface LazyTemplateEntry extends TemplateMetadata {
  loadTemplate: () => Promise<{ default: React.ComponentType<TemplateComponentProps> }>;
  loadHeroScene?: () => Promise<{ default: React.ComponentType<{ interactive?: boolean; compact?: boolean }> }>;
}
