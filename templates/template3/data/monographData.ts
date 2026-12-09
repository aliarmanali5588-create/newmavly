import posterArtImg from '../../../src/assets/images/monograph_poster_3d_1796799898321.jpg';
import objectImg from '../../../src/assets/images/monograph_object_001_1796799898664.jpg';
import formImg from '../../../src/assets/images/monograph_form_002_1796799899837.jpg';
import afterimageImg from '../../../src/assets/images/monograph_afterimage_003_1796799899103.jpg';
import studioImg from '../../../src/assets/images/monograph_studio_004_1796799899452.jpg';
import atelierImg from '../../../src/assets/images/monograph_atelier_space_1796799900782.jpg';

export type MonographPageRoute =
  | 'home'
  | 'work'
  | 'about'
  | 'contact'
  | `work/${string}`;

export const MONOGRAPH_IMAGES = {
  posterArt: posterArtImg,
  object001: objectImg,
  form002: formImg,
  afterimage003: afterimageImg,
  studio004: studioImg,
  atelierSpace: atelierImg,
} as const;

export type WorkFilterCategory =
  | 'All'
  | 'Branding'
  | 'Digital'
  | 'Art Direction'
  | 'Experiments';

export interface MonographProjectSpec {
  slug: 'object-001' | 'form-002' | 'afterimage-003' | 'studio-004';
  index: string;
  codeTitle: string;
  subtitle: string;
  filterCategory: Exclude<WorkFilterCategory, 'All'>;
  categoryLabel: string;
  year: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  layoutVariant: 'full-width' | 'horizontal' | 'narrow' | 'asymmetric';
  introduction: string;
  challenge: string;
  designDirection: string;
  visualIdentity: string;
  outcome: string;
  paletteSwatches: Array<{ name: string; hex: string }>;
  specimenNotes: string[];
}

export const MONOGRAPH_PROJECTS: MonographProjectSpec[] = [
  {
    slug: 'object-001',
    index: '01',
    codeTitle: 'OBJECT / 001',
    subtitle: 'Art Direction & Digital Identity',
    filterCategory: 'Art Direction',
    categoryLabel: 'Art Direction & Digital Identity',
    year: '2026 (Illustrative)',
    summary:
      'An illustrative study exploring monolithic basalt and plaster forms across a calm architectural exhibition guide and digital monograph.',
    heroImage: MONOGRAPH_IMAGES.object001,
    heroAlt:
      'Brutalist black basalt and warm plaster sculptural installation in sunlit gallery',
    layoutVariant: 'full-width',
    introduction:
      'OBJECT / 001 is an illustrative exhibition identity built around tactile permanence—translating heavy mineral forms into a spacious digital reading environment.',
    challenge:
      'Most digital cultural archives compress three-dimensional installations into repetitive grid thumbnails. The aim was to preserve architectural scale, daylight rhythm, and silence on screen.',
    designDirection:
      'We paired uncropped spatial gallery photography with oversized Cormorant Garamond index numerals and rigid concrete margin rules.',
    visualIdentity:
      'High-contrast carbon black type set across warm ivory plates, punctuated solely by understated chartreuse coordinate markers referencing exhibition floor plans.',
    outcome:
      'An illustrative multi-chapter exhibition identity balancing sculptural photography with calm, long-form curatorial essays.',
    paletteSwatches: [
      { name: 'Basalt', hex: '#111111' },
      { name: 'Plaster', hex: '#F4F1EA' },
      { name: 'Gallery Slate', hex: '#77746D' },
    ],
    specimenNotes: [
      '01 — Spatial Grid Study: 12-column asymmetrical plates',
      '02 — Exhibition Wayfinding Index & Coordinate Typography',
      '03 — Tactile Material Contrast: Honed Stone vs. Soft Paper',
    ],
  },
  {
    slug: 'form-002',
    index: '02',
    codeTitle: 'FORM / 002',
    subtitle: 'Brand System & Visual Language',
    filterCategory: 'Branding',
    categoryLabel: 'Brand System & Visual Language',
    year: '2026 (Illustrative)',
    summary:
      'An editorial print and modular typography system combining cotton specimen sheets, geometric metal blocks, and disciplined Swiss proportion.',
    heroImage: MONOGRAPH_IMAGES.form002,
    heroAlt:
      'Swiss graphic design monograph book beside archival paper sheets and matte black metal blocks',
    layoutVariant: 'horizontal',
    introduction:
      'FORM / 002 investigates how classical letterpress clarity and modular typographic proportions adapt fluidly between printed monographs and responsive web layouts.',
    challenge:
      'Unifying tactile paper craftsmanship with dynamic screen-scale typography without falling back on sterile templates or ornamental UI borders.',
    designDirection:
      'Constructed a dual-register typographic system: sharp geometric sans specifications paired with authoritative editorial titles and exact baseline rhythms.',
    visualIdentity:
      'Uncoated soft paper textures, deep carbon-ink solids, and precise hairline dividers that echo physical folding lines on archival press proofs.',
    outcome:
      'An illustrative cohesive visual language uniting monograph publishing, specimen indexing, and digital identity guidelines.',
    paletteSwatches: [
      { name: 'Carbon Ink', hex: '#171717' },
      { name: 'Cotton Ivory', hex: '#FBFAF7' },
      { name: 'Concrete', hex: '#E7E3DA' },
    ],
    specimenNotes: [
      '01 — Dual Type Specimen: Serif Display + Technical Mono',
      '02 — Modular 8pt Baseline Proportion Matrix',
      '03 — Blind-Deboss Print & Screen Composition Standards',
    ],
  },
  {
    slug: 'afterimage-003',
    index: '03',
    codeTitle: 'AFTERIMAGE / 003',
    subtitle: 'Interactive Digital Experience',
    filterCategory: 'Digital',
    categoryLabel: 'Interactive Digital Experience',
    year: '2025 (Illustrative)',
    summary:
      'A nocturnal spatial light choreography rendered through interactive browser geometry, deep carbon contrast, and hairline chartreuse vectors.',
    heroImage: MONOGRAPH_IMAGES.afterimage003,
    heroAlt:
      'Dark exhibition room illuminated by geometric ivory and fine lime light planes',
    layoutVariant: 'narrow',
    introduction:
      'AFTERIMAGE / 003 examines perception in darkened gallery rooms—where minimal luminous lines define volume far more powerfully than dense imagery.',
    challenge:
      'Creating an interactive web experience inside deep black environments while preserving crisp editorial typography legibility and responsive smoothness.',
    designDirection:
      'Built an exhibition-paced sequence of dark charcoal spaces interrupted by single-pixel electric chartreuse horizons and restrained Motion reveals.',
    visualIdentity:
      'Stark carbon backdrops (`#111111`) contrasted against sharp luminous ivory beams and micro-scale technical coordinates.',
    outcome:
      'An illustrative interactive spatial web prototype demonstrating how light geometry and sound typography coexist calmly in the browser.',
    paletteSwatches: [
      { name: 'Void Carbon', hex: '#111111' },
      { name: 'Deep Charcoal', hex: '#20201F' },
      { name: 'Electric Chartreuse', hex: '#C6E56B' },
    ],
    specimenNotes: [
      '01 — Pointer-Driven Light Plane Calibration',
      '02 — Low-Luminance Exhibition Typography Contrast',
      '03 — Scroll-Synchronized Perspective Frames',
    ],
  },
  {
    slug: 'studio-004',
    index: '04',
    codeTitle: 'STUDIO / 004',
    subtitle: 'Campaign & Creative Direction',
    filterCategory: 'Experiments',
    categoryLabel: 'Campaign & Creative Direction',
    year: '2025 (Illustrative)',
    summary:
      'An illustrative sculptural silhouette study photographed against raw architectural concrete, pairing monumental portrait crops with measured silence.',
    heroImage: MONOGRAPH_IMAGES.studio004,
    heroAlt:
      'Sculptural charcoal wool coat editorial silhouette against concrete studio wall',
    layoutVariant: 'asymmetric',
    introduction:
      'STUDIO / 004 explores garment structure as living sculpture—treating wool folds, shadows, and raw concrete grain as equal protagonists in a seasonal campaign.',
    challenge:
      'Resisting fast-cut seasonal advertising tropes in favor of slow, painterly still imagery surrounded by generous warm concrete whitespace.',
    designDirection:
      'Vertical 3:4 portrait framing anchored by bold asymmetrical headlines, quiet metadata markers, and restrained clip-path reveals.',
    visualIdentity:
      'Monochrome tonal gradation across slate wool, concrete shadow, and raw paper margins.',
    outcome:
      'An illustrative campaign direction study combining slow editorial pacing with bold typographic proportion.',
    paletteSwatches: [
      { name: 'Charcoal Wool', hex: '#20201F' },
      { name: 'Stone Gray', hex: '#77746D' },
      { name: 'Warm Ivory', hex: '#F4F1EA' },
    ],
    specimenNotes: [
      '01 — Portrait-First Asymmetric Editorial Framing',
      '02 — Monochrome Shadow & Grain Calibration',
      '03 — Quiet Type-to-Image Negative Space Ratio',
    ],
  },
];

export const MONOGRAPH_SERVICES = [
  {
    index: '01',
    title: 'Visual Identity',
    description:
      'Enduring marks, typographic architectures, and cohesive systems built to carry weight across print and screen.',
  },
  {
    index: '02',
    title: 'Art Direction',
    description:
      'Conceptual framing, photographic direction, and sculptural set composition crafted with editorial restraint.',
  },
  {
    index: '03',
    title: 'Digital Experiences',
    description:
      'Exhibition-grade websites and digital monographs uniting narrative structure with responsive precision.',
  },
  {
    index: '04',
    title: 'Interactive Design',
    description:
      'Deliberate spatial interfaces and micro-interactions engineered to feel tactile, calm, and intentional.',
  },
  {
    index: '05',
    title: 'Creative Development',
    description:
      'Real-time WebGL sculptures, custom shaders, and performance-conscious frontend engineering.',
  },
  {
    index: '06',
    title: 'Motion & Visual Systems',
    description:
      'Choreographed kinetic typography rules, scroll transitions, and cohesive motion languages.',
  },
] as const;

export const MONOGRAPH_APPROACH_STEPS = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'Immerse in cultural context, material references, and the core idea before sketching any form.',
  },
  {
    step: '02',
    title: 'Conceptualize',
    summary:
      'Distill disparate observations into a singular editorial thesis and distinct visual tension.',
  },
  {
    step: '03',
    title: 'Create',
    summary:
      'Sculpt typography, imagery, 3D structures, and interactive choreography in tight tandem.',
  },
  {
    step: '04',
    title: 'Refine',
    summary:
      'Strip away ornament until every proportion, pause, and surface feels inevitable.',
  },
] as const;

export const MONOGRAPH_CAPABILITIES = [
  'Creative Direction',
  'Editorial Web Design',
  '3D Typography & WebGL',
  'Brand Architecture',
  'Print Monographs',
  'Exhibition Identity',
  'Motion Choreography',
  'Design Systems',
] as const;

export const MONOGRAPH_PERSPECTIVES = [
  {
    quote:
      'Monograph approaches digital space the way a curator approaches an exhibition room—every pause, proportion, and material texture serves the work rather than competing with it.',
    author: 'Lukas Lindner',
    role: 'Editorial Director, Kunstforum Atelier (Illustrative Sample)',
  },
  {
    quote:
      'Instead of defaulting to predictable layout formulas, they shaped a typographic and 3D language that felt unmistakably ours from the very first prototype.',
    author: 'Maren Solberg',
    role: 'Founder, Form & Press (Illustrative Sample)',
  },
] as const;
