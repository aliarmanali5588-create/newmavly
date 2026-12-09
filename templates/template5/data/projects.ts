import signalImg from '../../../src/assets/images/northstar_signal_001_1796800502456.jpg';
import orbitImg from '../../../src/assets/images/northstar_orbit_002_1796800502540.jpg';
import objectImg from '../../../src/assets/images/northstar_object_003_1796800502295.jpg';
import fieldImg from '../../../src/assets/images/northstar_field_004_1796800503303.jpg';
import signalGridSvg from '../assets/images/signal-grid.svg';
import orbitRingsSvg from '../assets/images/orbit-rings.svg';
import objectPrismSvg from '../assets/images/object-prism.svg';
import fieldWavesSvg from '../assets/images/field-waves.svg';

export type NorthstarWorkCategory =
  | 'All'
  | 'Branding'
  | 'Digital'
  | 'Campaigns'
  | 'Creative Development';

export interface NorthstarProject {
  id: string;
  index: string;
  slug: string;
  title: string;
  disciplineLabel: string;
  filterCategory: Exclude<NorthstarWorkCategory, 'All'>;
  illustrativeNote: string;
  summary: string;
  overview: string;
  creativeChallenge: string;
  artDirection: string;
  visualIdentity: string;
  finalOutcome: string;
  heroImage: string;
  heroAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  deliverables: string[];
  layoutVariant: 'landscape' | 'portrait' | 'wide' | 'split';
  nextSlug: string;
}

export const NORTHSTAR_CATEGORIES: NorthstarWorkCategory[] = [
  'All',
  'Branding',
  'Digital',
  'Campaigns',
  'Creative Development',
];

export const NORTHSTAR_PROJECTS: NorthstarProject[] = [
  {
    id: 'proj-signal',
    index: '01',
    slug: 'signal-001',
    title: 'SIGNAL / 001',
    disciplineLabel: 'Brand Identity & Art Direction',
    filterCategory: 'Branding',
    illustrativeNote: 'Illustrative Studio Exploration · Fictional Concept',
    summary:
      'Brutalist typographic system, tactile monograph print specimens, and modular directional marks for a speculative acoustics hardware lab.',
    overview:
      'SIGNAL / 001 explores how industrial print architecture translates to digital hardware manuals. Rather than softening engineering technicality, the visual language treats exposed paper stock, strict Swiss rules, and a solitary signal-orange index band as primary navigation cues.',
    creativeChallenge:
      'Unifying physical aluminum packaging sleeves, desktop software documentation, and exhibition posters under one assertive typographic voice without introducing visual clutter.',
    artDirection:
      'Directed against raw poured concrete with hard architectural raking sunlight. High-contrast uncoated ivory grid sheets anchor heavy matte charcoal casebound editions.',
    visualIdentity:
      'Grotesque bold titling paired with tabular technical numerals and asymmetric margin alignments anchored by a recurring #FF613F directional hairline.',
    finalOutcome:
      'An illustrative multi-surface brand specimen kit demonstrating print cohesion, modular grid discipline, and industrial wayfinding.',
    heroImage: signalImg,
    heroAlt:
      'SIGNAL / 001 charcoal identity monographs and typography specimen sheets on brutalist concrete',
    gallery: [
      {
        src: signalImg,
        alt: 'Monolithic charcoal design books wrapped with Signal Orange belly band',
        caption: '01 — Monolith Monograph & Typographic Specimen',
      },
      {
        src: signalGridSvg,
        alt: 'Geometric grid modular typographic system board',
        caption: '02 — Modular Grid Proportion System',
      },
    ],
    deliverables: [
      'Identity Architecture',
      'Typographic Specimen',
      'Packaging System',
      'Print Direction',
    ],
    layoutVariant: 'landscape',
    nextSlug: 'orbit-002',
  },
  {
    id: 'proj-orbit',
    index: '02',
    slug: 'orbit-002',
    title: 'ORBIT / 002',
    disciplineLabel: 'Digital Experience & Interactive Design',
    filterCategory: 'Digital',
    illustrativeNote: 'Illustrative Studio Exploration · Fictional Concept',
    summary:
      'Spatial web interface and smoked-glass optical ring sculpture built around continuous orbital navigation.',
    overview:
      'ORBIT / 002 reimagines nonlinear archive browsing as a quiet dark-gallery totem. Visitors traverse audio-visual essays through concentric rotational rings rather than conventional nested dropdown trees.',
    creativeChallenge:
      'Communicating layered depth and spatial orientation across both large studio monitors and compact mobile touchscreens without motion disorientation.',
    artDirection:
      'Obsidian glass planes catch subtle warm ring reflections across deep graphite floors, emphasizing contrast between crisp metallic rims and darkened negative space.',
    visualIdentity:
      'Fine concentric hairlines paired with restrained warm-ivory labels and soft-coral micro-telemetry cursors.',
    finalOutcome:
      'An illustrative interactive design study connecting WebGL sculptural navigation with accessible keyboard and reduced-motion fallbacks.',
    heroImage: orbitImg,
    heroAlt:
      'ORBIT / 002 smoked glass totem suspending illuminated metallic and signal-orange rings',
    gallery: [
      {
        src: orbitImg,
        alt: 'Obsidian spatial glass totem sculpture with suspended light rings',
        caption: '01 — Obsidian Gallery Totem Study',
      },
      {
        src: orbitRingsSvg,
        alt: 'Concentric orbital ring alignment and coordinate wireframe',
        caption: '02 — Rotational Interface Coordinate Diagram',
      },
    ],
    deliverables: [
      'Spatial Interface Design',
      'Motion Choreography',
      '3D Prototype Study',
      'Interaction Spec',
    ],
    layoutVariant: 'portrait',
    nextSlug: 'object-003',
  },
  {
    id: 'proj-object',
    index: '03',
    slug: 'object-003',
    title: 'OBJECT / 003',
    disciplineLabel: 'Campaign & Visual Systems',
    filterCategory: 'Campaigns',
    illustrativeNote: 'Illustrative Studio Exploration · Fictional Concept',
    summary:
      'Material-first campaign art direction pitting precision-milled brushed aluminum against warm concrete and an anodized prism.',
    overview:
      'OBJECT / 003 frames industrial form studies as seasonal campaign imagery. By stripping away lifestyle props, attention settles strictly on milled grain directions, chamfered shadows, and the focal tension of a single signal-orange geometric wedge.',
    creativeChallenge:
      'Creating campaign key art memorable enough for outdoor posters and digital lookbooks while relying solely on pure geometry and tactile lighting.',
    artDirection:
      'Diagonal natural daylight sweeping across raw architectural aggregate creates sharp, rhythmic shadow blocks linking cylinders, rectangular ingots, and inclined planes.',
    visualIdentity:
      'Warm light concrete ground balanced with stark ink-black editorial headlines and single geometric cutaways.',
    finalOutcome:
      'An illustrative campaign system showing how material honesty and asymmetric staging carry a product launch visually.',
    heroImage: objectImg,
    heroAlt:
      'OBJECT / 003 precision brushed aluminum blocks, dark cylinders, and signal-orange prism on concrete',
    gallery: [
      {
        src: objectImg,
        alt: 'Precision machined aluminum blocks and anodized orange prism still life',
        caption: '01 — Material Still-Life Campaign Key Visual',
      },
      {
        src: objectPrismSvg,
        alt: 'Abstract geometric composition study for OBJECT / 003 campaign',
        caption: '02 — Asymmetric Form & Cutaway Composition',
      },
    ],
    deliverables: [
      'Campaign Direction',
      'Set Design Concept',
      'Key Visual System',
      'Editorial Layout',
    ],
    layoutVariant: 'wide',
    nextSlug: 'field-004',
  },
  {
    id: 'proj-field',
    index: '04',
    slug: 'field-004',
    title: 'FIELD / 004',
    disciplineLabel: 'Creative Development & Digital Storytelling',
    filterCategory: 'Creative Development',
    illustrativeNote: 'Illustrative Studio Exploration · Fictional Concept',
    summary:
      'Architectural projection study and real-time procedural wave canvas translating acoustic frequencies into calm light striations.',
    overview:
      'FIELD / 004 bridges physical gallery installation architecture with real-time browser graphics. Structured ivory wave contours respond continuously to ambient velocity while split cleanly across a single vibrant horizon beam.',
    creativeChallenge:
      'Maintaining silky 60fps shader and vertex performance across GPU-constrained devices without sacrificing crisp geometric line fidelity.',
    artDirection:
      'Raw concrete gallery walls absorb soft warm projection spill while architectural sightlines center viewers directly on the horizontal datum line.',
    visualIdentity:
      'Custom procedural waveform geometry paired with calm typographic annotations and graphite spatial framing.',
    finalOutcome:
      'An illustrative creative engineering exploration pairing spatial projection aesthetics with lightweight browser WebGL craft.',
    heroImage: fieldImg,
    heroAlt:
      'FIELD / 004 architectural concrete gallery projecting warm ivory light waves and single orange beam',
    gallery: [
      {
        src: fieldImg,
        alt: 'Architectural concrete gallery wall lit with warm ivory waveforms and horizon line',
        caption: '01 — Real-Time Projection Architecture Study',
      },
      {
        src: fieldWavesSvg,
        alt: 'Procedural wave contour plot and signal datum diagram',
        caption: '02 — Harmonic Striation Path Study',
      },
    ],
    deliverables: [
      'Creative Engineering',
      'Real-Time Graphics',
      'Interactive Story',
      'Spatial Typography',
    ],
    layoutVariant: 'split',
    nextSlug: 'signal-001',
  },
];

export function getNorthstarProjectBySlug(
  slug: string
): NorthstarProject | undefined {
  return NORTHSTAR_PROJECTS.find((p) => p.slug === slug);
}
