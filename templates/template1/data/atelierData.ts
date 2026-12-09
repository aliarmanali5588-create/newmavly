import houseOfLightImg from '../../../src/assets/images/atelier_house_of_light_1796799170714.jpg';
import quietCourtyardImg from '../../../src/assets/images/atelier_quiet_courtyard_1796799170347.jpg';
import materialHouseImg from '../../../src/assets/images/atelier_material_house_1796799170789.jpg';
import philosophySpaceImg from '../../../src/assets/images/atelier_philosophy_space_1796799171773.jpg';
import materialTexturesImg from '../../../src/assets/images/atelier_material_textures_1796799171492.jpg';
import studioGalleryImg from '../../../src/assets/images/atelier_studio_gallery_1796799171797.jpg';
import pavilionCourtyardImg from '../../../src/assets/images/architecture_studio_pavilion_1796755013032.jpg';

export type AtelierPageKey = 'home' | 'about' | 'services' | 'contact';

export interface ArchitecturalProject {
  id: string;
  index: string;
  title: string;
  location: string;
  year: string;
  area: string;
  typology: string;
  summary: string;
  narrative: string;
  daylightStrategy: string;
  materials: string[];
  image: string;
  alt: string;
}

export const ATELIER_IMAGES = {
  houseOfLight: houseOfLightImg,
  quietCourtyard: quietCourtyardImg,
  materialHouse: materialHouseImg,
  philosophySpace: philosophySpaceImg,
  materialTextures: materialTexturesImg,
  studioGallery: studioGalleryImg,
  pavilionCourtyard: pavilionCourtyardImg,
} as const;

export const SELECTED_PROJECTS: ArchitecturalProject[] = [
  {
    id: 'house-of-light',
    index: '01',
    title: 'House of Light',
    location: 'Tisvilde, Denmark',
    year: '2025',
    area: '440 m²',
    typology: 'Coastal Residence',
    summary:
      'A cantilevered limestone and glass dwelling calibrated to trace low Nordic sunlight from dawn across an elevated meadow terrace.',
    narrative:
      'Positioned along a wind-softened coastal ridge, House of Light anchors a deep cantilevered roof slab onto hand-dressed limestone piers. Floor-to-ceiling low-iron glazing dissolves the threshold between living quarters and tall coastal grasses.',
    daylightStrategy:
      'South-east clerestory apertures draw oblique morning sun deep onto honed stone floors while broad eaves shelter the living volume from summer glare.',
    materials: ['Honed Jura Limestone', 'Board-Formed Concrete', 'European Oak', 'Low-Iron Glass'],
    image: houseOfLightImg,
    alt: 'House of Light cantilevered limestone and glass coastal residence in soft Nordic daylight',
  },
  {
    id: 'the-quiet-courtyard',
    index: '02',
    title: 'The Quiet Courtyard',
    location: 'Bygdøy, Oslo',
    year: '2024',
    area: '580 m²',
    typology: 'Courtyard House',
    summary:
      'An inward-facing cloister of pale travertine colonnades framing a still reflecting pool and a single silver birch tree.',
    narrative:
      'Designed as an urban sanctuary sheltered from neighboring streets, four low-slung volumes wrap a central water court. Circulation flows exclusively along open stone loggias where shifting cloud reflections animate the plaster walls.',
    daylightStrategy:
      'Diffused northern sky light reflects upward off the calm dark water basin, bathing the perimeter galleries in tranquil, shadowless illumination.',
    materials: ['Unfilled Roman Travertine', 'Lime Wash Plaster', 'Dark Basalt Basin', 'Brushed Bronze'],
    image: quietCourtyardImg,
    alt: 'The Quiet Courtyard enclosed travertine colonnade around a reflecting pool and birch tree',
  },
  {
    id: 'the-material-house',
    index: '03',
    title: 'The Material House',
    location: 'Lillehammer, Norway',
    year: '2024',
    area: '390 m²',
    typology: 'Forest Pavilion',
    summary:
      'A tactile retreat resting on dry-laid granite and travertine plinths beneath a warm timber soffit in a pine clearing.',
    narrative:
      'Elevated lightly above mossy bedrock, The Material House pairs rugged mineral walls with deeply recessed oak ceilings and slender bronze window mullions. Every joint is expressed cleanly without ornamental trim.',
    daylightStrategy:
      'Triple-aspect glazing captures filtered forest dusk while warm interior hearth masonry anchors the central living pavilion.',
    materials: ['Wire-Brushed Nordic Oak', 'Rough-Cut Travertine', 'Architectural Concrete', 'Patinated Bronze'],
    image: materialHouseImg,
    alt: 'The Material House forest pavilion with timber soffit, concrete walls, and stone plinth in misty pines',
  },
];

export interface ArchitecturalService {
  index: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export const ARCHITECTURAL_SERVICES: ArchitecturalService[] = [
  {
    index: '01',
    title: 'Architecture Design',
    shortDesc:
      'Full-scope residential, cultural, and pavilion architecture shaped around topography, natural daylight, and enduring proportion.',
    fullDesc:
      'From initial site observation and volumetric studies through structural coordination and construction documentation, we craft calm buildings calibrated to climate, orientation, and permanence.',
    deliverables: [
      'Site topography & solar orientation analysis',
      'Volumetric massing & 3D spatial modeling',
      'Building permit & technical construction drawings',
      'On-site architectural stewardship through handover',
    ],
    image: houseOfLightImg,
    imageAlt: 'Cantilevered architectural limestone residence study',
  },
  {
    index: '02',
    title: 'Interior Architecture',
    shortDesc:
      'Cohesive interior volumes integrating custom millwork, mineral plaster walls, stone thresholds, and quiet acoustic control.',
    fullDesc:
      'We treat interiors as an uninterrupted extension of the architectural shell—designing fitted oak joinery, stone kitchen monoliths, concealed lighting coves, and tactile surface transitions.',
    deliverables: [
      'Custom architectural joinery & cabinetry detailing',
      'Mineral plaster, stone & timber specification',
      'Architectural daylighting & warm evening lighting plans',
      'Bespoke furniture & hardware curation',
    ],
    image: studioGalleryImg,
    imageAlt: 'Sculptural plaster staircase and travertine interior threshold',
  },
  {
    index: '03',
    title: 'Spatial Planning',
    shortDesc:
      'Measured circulation sequences, sightline choreography, and flexible program zoning for sanctuaries of daily ritual.',
    fullDesc:
      'Before selecting a single finish, we refine how light, air, and human movement traverse a floor plan—balancing communal openness with quiet moments of retreat and acoustic privacy.',
    deliverables: [
      'Circulation & visual axis choreography',
      'Indoor-outdoor threshold & courtyard integration',
      'Acoustic zoning & natural ventilation planning',
      'Multi-generational & adaptive layout strategies',
    ],
    image: quietCourtyardImg,
    imageAlt: 'Courtyard colonnade circulation and reflecting pool sightline',
  },
  {
    index: '04',
    title: 'Concept Development',
    shortDesc:
      'Feasibility monographs, early spatial visions, and tactile material boards for discerning landowners and cultural patrons.',
    fullDesc:
      'Ideal for complex coastal, alpine, or heritage sites requiring thoughtful exploration prior to full commissioning. We translate constraints into clear architectural thesis booklets and physical models.',
    deliverables: [
      'Site feasibility & zoning constraint synthesis',
      'Architectural thesis narrative & diagramming',
      'Physical material sample boxes & mood boards',
      'Preliminary cost & phasing framework',
    ],
    image: materialHouseImg,
    imageAlt: 'Architectural concept study set in misty Nordic pine landscape',
  },
];

export interface MaterialStudyItem {
  id: 'travertine' | 'limestone' | 'oak' | 'glass' | 'concrete';
  name: string;
  origin: string;
  finish: string;
  patina: string;
  description: string;
  swatchHex: string;
  roughness: number;
  metalness: number;
  isGlass?: boolean;
}

export const MATERIAL_STUDIES: MaterialStudyItem[] = [
  {
    id: 'travertine',
    name: 'Travertine',
    origin: 'Tivoli Quarry · Unfilled Vein-Cut',
    finish: 'Honed matte with open sedimentary pores',
    patina: 'Softens subtly around thresholds and footsteps over decades',
    description:
      'Stratified sedimentary warmth whose natural cavities catch low afternoon light, grounding courtyards and plinths in quiet geological rhythm.',
    swatchHex: '#C1B8A9',
    roughness: 0.78,
    metalness: 0.03,
  },
  {
    id: 'limestone',
    name: 'Natural limestone',
    origin: 'Nordic & Jura Quarries',
    finish: 'Sandblasted & brushed tactile grain',
    patina: 'Weathers gracefully with lichen and coastal salt air',
    description:
      'Dense pale mineral slabs bearing faint fossilized markings, selected for monolithic exterior walls and continuous indoor-outdoor flooring.',
    swatchHex: '#D8D1C5',
    roughness: 0.72,
    metalness: 0.04,
  },
  {
    id: 'oak',
    name: 'Oak',
    origin: 'FSC European White Oak',
    finish: 'Soap-treated & wire-brushed raw timber',
    patina: 'Deepens into warm honeyed amber without synthetic lacquer',
    description:
      'Quarter-sawn boards bringing acoustic warmth and tactile softness to recessed ceilings, library joinery, and hand-shaped door pulls.',
    swatchHex: '#A28162',
    roughness: 0.62,
    metalness: 0.05,
  },
  {
    id: 'glass',
    name: 'Glass',
    origin: 'Low-Iron Architectural Glazing',
    finish: 'Frameless structural miter & fluted interior partitions',
    patina: 'Unchanged optical clarity framing shifting seasonal skies',
    description:
      'Ultra-clear structural glass removes green tint distortion so coastal horizons, mist, and interior plaster tones remain true.',
    swatchHex: '#DCE5E1',
    roughness: 0.06,
    metalness: 0.08,
    isGlass: true,
  },
  {
    id: 'concrete',
    name: 'Concrete',
    origin: 'Site-Cast Mineral Aggregate',
    finish: 'Narrow spruce board-formed texture',
    patina: 'Calms into soft limestone-gray mineral stillness',
    description:
      'Cast in untreated timber formwork to transfer subtle wood grain onto structural cantilevers, retaining crisp shadow lines.',
    swatchHex: '#9C988F',
    roughness: 0.85,
    metalness: 0.04,
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  project: string;
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const PROJECT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Curved Plaster & Travertine Stair',
    project: 'The Quiet Courtyard · Oslo',
    caption: 'Hand-troweled lime plaster balustrade curving beneath a north-facing oculus.',
    image: studioGalleryImg,
    alt: 'Curved plaster staircase with travertine treads under overhead skylight',
    spanClass: 'md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto',
  },
  {
    id: 'gal-2',
    title: 'Cantilevered South Terrace',
    project: 'House of Light · Tisvilde',
    caption: 'Deep board-formed soffit framing horizontal views toward the Kattegat.',
    image: houseOfLightImg,
    alt: 'Cantilevered concrete roof over glazed limestone villa terrace',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'gal-3',
    title: 'Garden Colonnade & Deck',
    project: 'Atelier Garden Wing · Aarhus',
    caption: 'Cedar clerestory and sheltered limestone courtyard planted with coastal herbs.',
    image: pavilionCourtyardImg,
    alt: 'Minimalist concrete and timber pavilion framing a quiet garden courtyard',
    spanClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Clerestory Studio Light',
    project: 'Copenhagen Practice · Bredgade',
    caption: 'High timber-framed apertures casting quiet diagonal daylight across oak worktables.',
    image: philosophySpaceImg,
    alt: 'Sunlit architectural studio with plaster partitions and oak bench',
    spanClass: 'md:col-span-3 aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Stone, Timber & Bronze Sample Study',
    project: 'Material Archive · Studio Nord',
    caption: 'Paired tactile specifications tested under changing Nordic sky conditions.',
    image: materialTexturesImg,
    alt: 'Architectural material samples of travertine, limestone, oak, fluted glass, and bronze',
    spanClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Dusk Pine Clearing Pavilion',
    project: 'The Material House · Lillehammer',
    caption: 'Warm hearth glow balanced against cool evening mist and raw stone steps.',
    image: materialHouseImg,
    alt: 'Timber and concrete pavilion glowing softly in a misty pine forest',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'Atelier Nord approached our coastal plot with extraordinary patience. Rather than imposing a form onto the landscape, they arranged walls and openings so morning light quietly guides every hour of our day.',
    author: 'Henrik & Astrid Lindholm',
    role: 'Private Residence Patrons · Tisvilde (Illustrative)',
  },
  {
    quote:
      'Their mastery of tactile restraint—raw travertine, brushed oak, and effortless acoustic calm—gave our cultural foundation a sanctuary that feels both contemporary and timeless.',
    author: 'Maren Solberg',
    role: 'Director, Nordisk Kunsthus · Oslo (Illustrative)',
  },
] as const;

export const STUDIO_TEAM = [
  {
    name: 'Søren Lindqvist',
    role: 'Founding Partner · Principal Architect MAA',
    location: 'Copenhagen',
    bio: 'Leads conceptual architecture and site integration, with twenty years shaping coastal residences and quiet cultural spaces across Scandinavia.',
  },
  {
    name: 'Ingrid Halvorsen',
    role: 'Partner · Director of Interior Architecture',
    location: 'Oslo',
    bio: 'Oversees tactile material curation, custom oak joinery, and acoustic spatial detailing across every residential and gallery commission.',
  },
  {
    name: 'Kasper Nørgaard',
    role: 'Associate · Technical & Daylight Lead',
    location: 'Copenhagen',
    bio: 'Directs passive daylight modeling, monolithic stone detailing, and close collaboration with Nordic master craftspeople on site.',
  },
] as const;

export const DESIGN_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Observation & Listening',
    duration: 'Weeks 1–4',
    summary:
      'Walking the terrain across varying light and wind conditions while listening closely to how you wish to inhabit each room and season.',
  },
  {
    step: '02',
    title: 'Volumetric Massing & Daylight Studies',
    duration: 'Weeks 5–12',
    summary:
      'Testing architectural proportions through 3D spatial models, sun-path studies, and physical limestone and timber massing mockups.',
  },
  {
    step: '03',
    title: 'Material Curation & Detailing',
    duration: 'Months 3–6',
    summary:
      'Drawing every stone threshold, shadow gap, bronze mullion, and custom cabinet joint to ensure quiet continuity from structure to touch.',
  },
  {
    step: '04',
    title: 'Craft Execution & Stewardship',
    duration: 'Construction Phase',
    summary:
      'Working shoulder-to-shoulder with specialist stonemasons, carpenters, and site engineers so built reality honors the original intention.',
  },
] as const;
