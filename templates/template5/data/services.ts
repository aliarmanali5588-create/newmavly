export interface NorthstarCapability {
  number: string;
  name: string;
  summary: string;
  detail: string;
  tags: string[];
}

export interface NorthstarProcessStage {
  stage: string;
  title: string;
  summary: string;
  focus: string;
}

export const NORTHSTAR_CAPABILITIES: NorthstarCapability[] = [
  {
    number: '01',
    name: 'Brand Strategy',
    summary:
      'Clear positioning frameworks, competitive distinction, and sharp verbal foundations built before a single layout begins.',
    detail:
      'We strip away redundant category cliches to establish what makes a product, studio, or cultural platform unmistakably itself.',
    tags: ['Positioning', 'Narrative Architecture', 'Editorial Voice'],
  },
  {
    number: '02',
    name: 'Visual Identity',
    summary:
      'Distinctive typographic hierarchies, bespoke symbols, color economies, and scalable graphic systems.',
    detail:
      'Every identity system is engineered to remain sharp across small software controls, tactile print monographs, and large-scale spatial screens.',
    tags: ['Typography Systems', 'Logomarks', 'Design Guidelines'],
  },
  {
    number: '03',
    name: 'Art Direction',
    summary:
      'Intentional photography pacing, architectural still life, lighting philosophy, and 3D sculptural visual worlds.',
    detail:
      'From studio prop materiality to stark shadow geometry, we shape photographic and digital assets that feel cohesive at first glance.',
    tags: ['Campaign Direction', '3D Visual Systems', 'Spatial Curation'],
  },
  {
    number: '04',
    name: 'Digital Experiences',
    summary:
      'Expressive flagship websites, interactive storytelling narratives, and bespoke editorial flagship platforms.',
    detail:
      'Asymmetric layouts, responsive precision across desktop and mobile, and calm hierarchy that rewards close attention.',
    tags: ['Flagship Web', 'Editorial Platforms', 'Interactive Narratives'],
  },
  {
    number: '05',
    name: 'Creative Development',
    summary:
      'Production frontend craft blending React, TypeScript, real-time WebGL, and smooth layout engineering.',
    detail:
      'Creative direction succeeds only when engineering respects micro-timing, accessibility, keyboard navigation, and GPU performance budgets.',
    tags: ['WebGL / Three.js', 'Frontend Architecture', 'Performance Tuning'],
  },
  {
    number: '06',
    name: 'Motion & Interactive Systems',
    summary:
      'Choreographed page transitions, kinetic typography, scroll-linked spatial depth, and micro-interaction restraint.',
    detail:
      'Motion amplifies hierarchy rather than distracting from it — complete with full reduced-motion accessibility sensitivity.',
    tags: ['Motion Grammar', 'Scroll Choreography', 'Interactive Prototypes'],
  },
];

export const NORTHSTAR_PROCESS: NorthstarProcessStage[] = [
  {
    stage: '01',
    title: 'Discover',
    summary:
      'Interrogate category conventions, archive visual references, and uncover what audience nuance others overlook.',
    focus: 'Context Audit · Creative Inquiry',
  },
  {
    stage: '02',
    title: 'Define',
    summary:
      'Establish the governing conceptual thesis — the core tension linking typography, material sensibility, and spatial rhythm.',
    focus: 'Thesis Alignment · System Architecture',
  },
  {
    stage: '03',
    title: 'Design',
    summary:
      'Sculpt visual languages, custom 3D artifacts, layout asymmetry, and interactive prototypes through rapid studio critiques.',
    focus: 'Art Direction · Prototyping',
  },
  {
    stage: '04',
    title: 'Deliver',
    summary:
      'Ship polished production code, modular component libraries, motion timing specs, and resilient cross-device builds.',
    focus: 'Creative Engineering · Launch Craft',
  },
];
