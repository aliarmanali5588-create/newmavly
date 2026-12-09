export const PROJECT_WORKSPACE_ROUTE = '/projectworkspace';
export const PROJECT_WORKSPACE_PREVIEW_ROUTE = '/projectworkspace/preview';
export const WORKSPACE_PREVIEW_STORAGE_KEY = 'mavly_workspace_preview_snapshot';

export type WorkspaceMode = 'preview' | 'dashboard';
export type WorkspaceDashboardTab =
  | 'database'
  | 'domains'
  | 'analytics'
  | 'code'
  | 'connectors'
  | 'settings';
export type LeftPanelView = 'conversation' | 'style';
export type StyleSubScreen = 'overview' | 'theme' | 'color' | 'fonts';
export type PreviewDevice = 'desktop' | 'tablet' | 'mobile';
export type PreviewPageId = 'home' | 'about' | 'services' | 'contact';

export interface WorkspaceMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachmentName?: string;
  includesVisualDirection?: boolean;
  isDemoResponse?: boolean;
}

export interface PaletteSwatch {
  label: string;
  hex: string;
}

export interface ColorPalettePreset {
  id: string;
  name: string;
  description: string;
  background: string;
  surface: string;
  accent: string;
  accentContrast: string;
  text: string;
  muted: string;
  softSurface: string;
  border: string;
  swatches: readonly PaletteSwatch[];
}

export interface ThemePreset {
  id: string;
  name: string;
  subtitle: string;
  radiusClass: string;
  buttonRadiusClass: string;
  headingTracking: string;
  borderWidthClass: string;
  surfaceTint: string;
}

export interface FontPreset {
  id: string;
  label: string;
  headingFont: string;
  bodyFont: string;
  headingFamily: string;
  bodyFamily: string;
}

export interface SiteStructurePageNode {
  id: PreviewPageId;
  title: string;
  sections: readonly string[];
}

export interface WorkspaceDomainDraft {
  id: string;
  domain: string;
  target: 'project' | 'account';
  statusLabel: string;
}

export interface WorkspaceSiteSettings {
  siteTitle: string;
  siteDescription: string;
  showAttribution: boolean;
  faviconDataUrl: string | null;
  socialImageDataUrl: string | null;
}

export interface IllustrativeDbColumn {
  name: string;
  type: string;
  nullable: boolean;
  isPrimary?: boolean;
}

export interface IllustrativeDbTable {
  id: string;
  name: string;
  description: string;
  columns: readonly IllustrativeDbColumn[];
  rows: readonly Record<string, string>[];
}

export interface IllustrativeCodeFile {
  path: string;
  name: string;
  folder: string;
  language: 'tsx' | 'css';
  content: string;
}

export interface ProjectConnectorItem {
  id: string;
  name: string;
  category: string;
  status: 'Not connected' | 'Preview';
  summary: string;
  configNote: string;
  envHint: string;
}

export const INITIAL_USER_PROMPT =
  'Create a modern website for my business.';

export const INITIAL_WORKSPACE_MESSAGES: WorkspaceMessage[] = [
  {
    id: 'msg-user-1',
    role: 'user',
    content: INITIAL_USER_PROMPT,
    timestamp: 'Sample prompt',
  },
  {
    id: 'msg-assistant-1',
    role: 'assistant',
    content:
      "I'll help you build a refined website for your business. Here's the proposed visual direction and site structure.",
    timestamp: 'Preview direction',
    includesVisualDirection: true,
  },
];

export const COLOR_PALETTE_PRESETS: readonly ColorPalettePreset[] = [
  {
    id: 'verdant-sage',
    name: 'Verdant Sage',
    description: 'Porcelain canvas balanced with restrained forest tones',
    background: '#FAFAF8',
    surface: '#FFFFFF',
    accent: '#576A5A',
    accentContrast: '#FFFFFF',
    text: '#181C19',
    muted: '#6E776F',
    softSurface: '#DEE5DD',
    border: 'rgba(24, 28, 25, 0.11)',
    swatches: [
      { label: 'Canvas', hex: '#FAFAF8' },
      { label: 'Surface', hex: '#FFFFFF' },
      { label: 'Accent', hex: '#576A5A' },
      { label: 'Ink', hex: '#181C19' },
      { label: 'Tint', hex: '#DEE5DD' },
    ],
  },
  {
    id: 'nordic-slate',
    name: 'Nordic Slate',
    description: 'Architectural mist with deep coastal slate highlights',
    background: '#F6F8F9',
    surface: '#FFFFFF',
    accent: '#344E5C',
    accentContrast: '#FFFFFF',
    text: '#162026',
    muted: '#64727A',
    softSurface: '#DCE5E9',
    border: 'rgba(22, 32, 38, 0.11)',
    swatches: [
      { label: 'Canvas', hex: '#F6F8F9' },
      { label: 'Surface', hex: '#FFFFFF' },
      { label: 'Accent', hex: '#344E5C' },
      { label: 'Ink', hex: '#162026' },
      { label: 'Tint', hex: '#DCE5E9' },
    ],
  },
  {
    id: 'terracotta-linen',
    name: 'Terracotta Linen',
    description: 'Warm gallery linen paired with kiln-fired clay',
    background: '#FAF7F3',
    surface: '#FFFFFF',
    accent: '#8D4F3E',
    accentContrast: '#FFFFFF',
    text: '#231A17',
    muted: '#7B6B65',
    softSurface: '#EFE2DA',
    border: 'rgba(35, 26, 23, 0.11)',
    swatches: [
      { label: 'Canvas', hex: '#FAF7F3' },
      { label: 'Surface', hex: '#FFFFFF' },
      { label: 'Accent', hex: '#8D4F3E' },
      { label: 'Ink', hex: '#231A17' },
      { label: 'Tint', hex: '#EFE2DA' },
    ],
  },
  {
    id: 'espresso-stone',
    name: 'Espresso Stone',
    description: 'Editorial parchment anchored by warm umber contrast',
    background: '#F8F6F2',
    surface: '#FFFFFF',
    accent: '#594838',
    accentContrast: '#FFFFFF',
    text: '#1D1814',
    muted: '#736A61',
    softSurface: '#E8E1D8',
    border: 'rgba(29, 24, 20, 0.11)',
    swatches: [
      { label: 'Canvas', hex: '#F8F6F2' },
      { label: 'Surface', hex: '#FFFFFF' },
      { label: 'Accent', hex: '#594838' },
      { label: 'Ink', hex: '#1D1814' },
      { label: 'Tint', hex: '#E8E1D8' },
    ],
  },
  {
    id: 'midnight-indigo',
    name: 'Midnight Indigo',
    description: 'Crisp studio paper with measured Prussian indigo',
    background: '#F7F8FA',
    surface: '#FFFFFF',
    accent: '#3B456B',
    accentContrast: '#FFFFFF',
    text: '#141724',
    muted: '#666B7D',
    softSurface: '#DFE3EE',
    border: 'rgba(20, 23, 36, 0.11)',
    swatches: [
      { label: 'Canvas', hex: '#F7F8FA' },
      { label: 'Surface', hex: '#FFFFFF' },
      { label: 'Accent', hex: '#3B456B' },
      { label: 'Ink', hex: '#141724' },
      { label: 'Tint', hex: '#DFE3EE' },
    ],
  },
];

export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: 'architectural-porcelain',
    name: 'Architectural Porcelain',
    subtitle: 'Measured 1px borders and balanced editorial radii',
    radiusClass: 'rounded-xl',
    buttonRadiusClass: 'rounded-lg',
    headingTracking: '-0.028em',
    borderWidthClass: 'border',
    surfaceTint: 'default',
  },
  {
    id: 'editorial-sharp',
    name: 'Editorial Sharp',
    subtitle: 'Crisp geometric framing with minimal corner rounding',
    radiusClass: 'rounded-sm',
    buttonRadiusClass: 'rounded-sm',
    headingTracking: '-0.032em',
    borderWidthClass: 'border',
    surfaceTint: 'contrast',
  },
  {
    id: 'soft-atelier',
    name: 'Soft Atelier',
    subtitle: 'Generous corner softness and gentle surface warmth',
    radiusClass: 'rounded-2xl',
    buttonRadiusClass: 'rounded-xl',
    headingTracking: '-0.02em',
    borderWidthClass: 'border',
    surfaceTint: 'tinted',
  },
  {
    id: 'structured-mono',
    name: 'Structured Grid',
    subtitle: 'Clean modular blocks with pronounced hairline grid lines',
    radiusClass: 'rounded-md',
    buttonRadiusClass: 'rounded-md',
    headingTracking: '-0.024em',
    borderWidthClass: 'border-[1.5px]',
    surfaceTint: 'default',
  },
];

export const FONT_PRESETS: readonly FontPreset[] = [
  {
    id: 'dm-sans-inter',
    label: 'DM Sans + Inter',
    headingFont: 'DM Sans',
    bodyFont: 'Inter',
    headingFamily: "'DM Sans', sans-serif",
    bodyFamily: "'Inter', sans-serif",
  },
  {
    id: 'inter-open-sans',
    label: 'Inter + Open Sans',
    headingFont: 'Inter',
    bodyFont: 'Open Sans',
    headingFamily: "'Inter', sans-serif",
    bodyFamily: "'Open Sans', sans-serif",
  },
  {
    id: 'manrope-dm-sans',
    label: 'Manrope + DM Sans',
    headingFont: 'Manrope',
    bodyFont: 'DM Sans',
    headingFamily: "'Manrope', sans-serif",
    bodyFamily: "'DM Sans', sans-serif",
  },
  {
    id: 'public-sans-inter',
    label: 'Public Sans + Inter',
    headingFont: 'Public Sans',
    bodyFont: 'Inter',
    headingFamily: "'Public Sans', sans-serif",
    bodyFamily: "'Inter', sans-serif",
  },
  {
    id: 'dm-sans-pair',
    label: 'DM Sans + DM Sans',
    headingFont: 'DM Sans',
    bodyFont: 'DM Sans',
    headingFamily: "'DM Sans', sans-serif",
    bodyFamily: "'DM Sans', sans-serif",
  },
];

export const SITE_STRUCTURE_NODES: readonly SiteStructurePageNode[] = [
  {
    id: 'home',
    title: 'Home',
    sections: ['Hero', 'About', 'Features', 'Contact'],
  },
  {
    id: 'about',
    title: 'About',
    sections: ['Studio Story', 'Principles', 'Leadership'],
  },
  {
    id: 'services',
    title: 'Services',
    sections: ['Capabilities', 'Engagement Model', 'FAQ'],
  },
  {
    id: 'contact',
    title: 'Contact',
    sections: ['Direct Inquiry', 'Office Hours', 'Location'],
  },
];

export const PREVIEW_PAGES: readonly { id: PreviewPageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const INITIAL_SITE_SETTINGS: WorkspaceSiteSettings = {
  siteTitle: 'Atelier Nord Advisory',
  siteDescription:
    'Independent strategy and architectural design studio helping modern teams build lasting digital products.',
  showAttribution: true,
  faviconDataUrl: null,
  socialImageDataUrl: null,
};

export const ILLUSTRATIVE_PREVIEW_URL =
  'https://atelier-nord-preview.mavly.xyz';

export const ILLUSTRATIVE_DB_TABLES: readonly IllustrativeDbTable[] = [
  {
    id: 'pages',
    name: 'site_pages',
    description: 'Illustrative page slugs, titles, and publishing structure.',
    columns: [
      { name: 'id', type: 'uuid', nullable: false, isPrimary: true },
      { name: 'slug', type: 'text', nullable: false },
      { name: 'title', type: 'text', nullable: false },
      { name: 'updated_at', type: 'timestamptz', nullable: false },
    ],
    rows: [
      {
        id: 'pg_01',
        slug: '/',
        title: 'Home',
        updated_at: 'Sample record',
      },
      {
        id: 'pg_02',
        slug: '/about',
        title: 'About',
        updated_at: 'Sample record',
      },
      {
        id: 'pg_03',
        slug: '/services',
        title: 'Services',
        updated_at: 'Sample record',
      },
      {
        id: 'pg_04',
        slug: '/contact',
        title: 'Contact',
        updated_at: 'Sample record',
      },
    ],
  },
  {
    id: 'services',
    name: 'service_offerings',
    description: 'Illustrative advisory engagements displayed on the Services page.',
    columns: [
      { name: 'id', type: 'uuid', nullable: false, isPrimary: true },
      { name: 'name', type: 'text', nullable: false },
      { name: 'category', type: 'text', nullable: false },
      { name: 'featured', type: 'boolean', nullable: false },
    ],
    rows: [
      {
        id: 'srv_01',
        name: 'Digital Flagship & Web Architecture',
        category: 'Architecture',
        featured: 'true',
      },
      {
        id: 'srv_02',
        name: 'Product Interface Refinement',
        category: 'Design Systems',
        featured: 'true',
      },
    ],
  },
  {
    id: 'inquiries',
    name: 'contact_inquiries',
    description: 'Submissions captured once live backend storage is connected.',
    columns: [
      { name: 'id', type: 'uuid', nullable: false, isPrimary: true },
      { name: 'full_name', type: 'text', nullable: false },
      { name: 'work_email', type: 'text', nullable: false },
      { name: 'created_at', type: 'timestamptz', nullable: false },
    ],
    rows: [],
  },
];

export const ILLUSTRATIVE_CODE_FILES: readonly IllustrativeCodeFile[] = [
  {
    path: 'src/App.tsx',
    name: 'App.tsx',
    folder: 'src',
    language: 'tsx',
    content: `import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import './styles/theme.css';

export function App() {
  const [activePage, setActivePage] = useState<'home' | 'about' | 'services' | 'contact'>('home');

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <Navbar activePage={activePage} onSelectPage={setActivePage} />
      <main>
        <HomePage />
      </main>
    </div>
  );
}

export default App;`,
  },
  {
    path: 'src/components/Navbar.tsx',
    name: 'Navbar.tsx',
    folder: 'src/components',
    language: 'tsx',
    content: `import React from 'react';

interface NavbarProps {
  activePage: string;
  onSelectPage: (page: 'home' | 'about' | 'services' | 'contact') => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ activePage, onSelectPage }) => (
  <header className="border-b border-[var(--border-subtle)] bg-white px-6 py-4">
    <div className="mx-auto flex max-w-5xl items-center justify-between">
      <span className="text-sm font-semibold tracking-tight">
        Atelier Nord Advisory
      </span>
      <nav className="flex items-center gap-6">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPage(item.id)}
            className={activePage === item.id ? 'font-semibold text-[var(--accent)]' : 'text-[var(--ink-muted)]'}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  </header>
);`,
  },
  {
    path: 'src/pages/HomePage.tsx',
    name: 'HomePage.tsx',
    folder: 'src/pages',
    language: 'tsx',
    content: `import React from 'react';

export const HomePage: React.FC = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <span className="inline-block rounded-lg bg-[var(--tint-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
        Architectural Strategy & Design
      </span>
      <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight">
        Measured digital clarity for modern teams.
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--ink-muted)]">
        Independent strategy and architectural design studio helping modern
        teams build lasting digital products.
      </p>
    </section>
  );
};`,
  },
  {
    path: 'src/styles/theme.css',
    name: 'theme.css',
    folder: 'src/styles',
    language: 'css',
    content: `:root {
  --bg-canvas: #FAFAF8;
  --surface-card: #FFFFFF;
  --ink-primary: #181C19;
  --ink-muted: #778078;
  --accent: #576A5A;
  --tint-soft: #DEE5DD;
  --border-subtle: rgba(24, 28, 25, 0.10);
}

body {
  background-color: var(--bg-canvas);
  color: var(--ink-primary);
  font-family: 'DM Sans', sans-serif;
}`,
  },
];

export const PROJECT_CONNECTOR_ITEMS: readonly ProjectConnectorItem[] = [
  {
    id: 'gemini-api',
    name: 'Google Gemini API',
    category: 'AI Generation Capability',
    status: 'Preview',
    summary:
      'Configured for server-side generation workflows once workspace AI actions are enabled.',
    configNote:
      'Live generation calls are disabled in this frontend workspace prototype. Backend integration will read GEMINI_API_KEY from server environment variables.',
    envHint: 'GEMINI_API_KEY (server-side)',
  },
  {
    id: 'google-oauth',
    name: 'Google OAuth',
    category: 'Authentication Provider',
    status: 'Not connected',
    summary:
      'Enables "Continue with Google" user sign-in and workspace session verification.',
    configNote:
      'OAuth client authorization and session callbacks are not connected in this frontend-only preview.',
    envHint: 'Google OAuth 2.0 Client',
  },
  {
    id: 'github-oauth',
    name: 'GitHub',
    category: 'Authentication & Repository Sync',
    status: 'Not connected',
    summary:
      'Supports "Continue with GitHub" sign-in and future source export workflows.',
    configNote:
      'Repository linking and GitHub OAuth tokens are not active in this frontend prototype.',
    envHint: 'GitHub OAuth App',
  },
  {
    id: 'domains-ssl',
    name: 'Custom Domain & SSL',
    category: 'Hosting & DNS Routing',
    status: 'Not connected',
    summary:
      'Manages DNS verification, SSL/TLS certificates, and custom domain publishing.',
    configNote:
      'Manage local domain drafts in the Domains tab. Live DNS verification and certificate provisioning require hosting backend setup.',
    envHint: 'Project Hosting & DNS',
  },
];

