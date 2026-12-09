import heroResortImg from '../../../src/assets/images/aether_hero_resort_1796801988045.jpg';
import gardenSuiteImg from '../../../src/assets/images/aether_garden_suite_1796801987605.jpg';
import forestResidenceImg from '../../../src/assets/images/aether_forest_residence_1796801988727.jpg';
import horizonVillaImg from '../../../src/assets/images/aether_horizon_villa_1796801988084.jpg';
import poolRetreatImg from '../../../src/assets/images/aether_pool_retreat_1796801989346.jpg';
import natureDiningImg from '../../../src/assets/images/aether_nature_dining_1796801990273.jpg';
import architecturePlanSvg from '../assets/architecture-plan.svg';
import valleyContoursSvg from '../assets/valley-contours.svg';
import materialStudySvg from '../assets/material-study.svg';

export type RoomSlug =
  | 'garden-suite'
  | 'forest-residence'
  | 'horizon-villa'
  | 'private-pool-retreat';

export type AetherPageRoute =
  | 'home'
  | 'rooms'
  | `rooms/${RoomSlug}`
  | 'experiences'
  | 'gallery'
  | 'location'
  | 'booking'
  | 'about'
  | 'contact';

export type GalleryCategory =
  | 'All'
  | 'Architecture'
  | 'Rooms'
  | 'Nature'
  | 'Dining'
  | 'Experiences';

export interface HotelRoom {
  slug: RoomSlug;
  name: string;
  tagline: string;
  size: string;
  capacity: string;
  bedConfig: string;
  nightlyRate: number;
  viewType: string;
  shortDescription: string;
  overview: string;
  heroImage: string;
  heroAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  amenities: string[];
  specifications: { label: string; value: string }[];
}

export interface HotelExperience {
  id: string;
  number: string;
  category: string;
  title: string;
  duration: string;
  seasonality: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
}

export interface HotelGalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
}

export interface GuestReflection {
  id: string;
  quote: string;
  guestName: string;
  origin: string;
  stayContext: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Architecture',
  'Rooms',
  'Nature',
  'Dining',
  'Experiences',
];

export const AETHER_ROOMS: HotelRoom[] = [
  {
    slug: 'garden-suite',
    name: 'Garden Suite',
    tagline: 'Ground-level timber sanctuary opening onto wild woodland ferns.',
    size: '68 m² Interior · 24 m² Moss Terrace',
    capacity: 'Up to 2 Guests',
    bedConfig: '1 California King Platform Bed',
    nightlyRate: 540,
    viewType: 'Fern Courtyard & Cedar Grove',
    shortDescription:
      'Framed in pale oiled oak and honed travertine, with double steel-mullioned doors stepping straight onto damp garden moss.',
    overview:
      'Conceived for quiet morning rituals, the Garden Suite removes the boundary between indoor warmth and shaded woodland floor. Warm Belgian linen drapes frame mossy boulders, ferns, and hand-carved limestone soaking vessels.',
    heroImage: gardenSuiteImg,
    heroAlt:
      'Minimalist Garden Suite bedroom in pale oak opening onto woodland fern courtyard',
    gallery: [
      {
        src: gardenSuiteImg,
        alt: 'Garden Suite main sleeping sanctuary with open terrace doors',
        caption: 'Morning light across wide-plank European oak flooring',
      },
      {
        src: natureDiningImg,
        alt: 'Herbal morning tea laid out on limestone courtyard table',
        caption: 'Private courtyard herbal tea service',
      },
      {
        src: materialStudySvg,
        alt: 'Natural limestone, cedar, sage linen, and slate material finish study',
        caption: 'Material palette: honed limestone and kiln-dried cedar',
      },
    ],
    amenities: [
      'Private moss garden terrace',
      'Honed limestone rain shower',
      'Belgian linen bedding & wool throws',
      'In-suite herbal apothecary bar',
      'Radiant hydronic floor heating',
      'Complimentary morning garden tea',
    ],
    specifications: [
      { label: 'Floor Area', value: '68 m² interior + 24 m² garden' },
      { label: 'Occupancy', value: '2 Adults' },
      { label: 'Bedding', value: '1 King (Organic Wool & Linen)' },
      { label: 'Bath', value: 'Walk-in limestone rain room' },
      { label: 'Exposure', value: 'East sunrise woodland garden' },
    ],
  },
  {
    slug: 'forest-residence',
    name: 'Forest Residence',
    tagline: 'Double-height timber pavilion anchored by a monolithic stone hearth.',
    size: '112 m² Interior · 32 m² Woodland Balcony',
    capacity: 'Up to 4 Guests',
    bedConfig: '1 King Bed + Convertible Daybed Lounge',
    nightlyRate: 780,
    viewType: 'Old-Growth Pine Canopy',
    shortDescription:
      'High cedar rafters, a wood-burning stacked stone hearth, and panoramic forest glazing tailored for unhurried multi-night stays.',
    overview:
      'Positioned deeper within the tall pine canopy, the Forest Residence separates living lounge and sleeping quarters with generous timber volumes. When mist rolls through the valley, the stacked granite fireplace warms the residence effortlessly.',
    heroImage: forestResidenceImg,
    heroAlt:
      'Forest Residence interior with exposed timber rafters, stone fireplace, and pine canopy glazing',
    gallery: [
      {
        src: forestResidenceImg,
        alt: 'Forest Residence lounge with stone hearth and sage linen sofa',
        caption: 'Double-height timber living pavilion',
      },
      {
        src: heroResortImg,
        alt: 'Main resort pavilion beside misty pine trees at dawn',
        caption: 'Immediate footpath access to pine woodland trails',
      },
      {
        src: architecturePlanSvg,
        alt: 'Architectural elevation diagram of timber pavilion wing',
        caption: 'Structural grid and private terrace orientation',
      },
    ],
    amenities: [
      'Stacked granite wood-burning hearth',
      'Dedicated reading & writing desk',
      'Deep cedar soaking tub',
      'Private covered forest balcony',
      'Curated vinyl & acoustic turntable',
      'Dedicated mountain guide dispatch',
    ],
    specifications: [
      { label: 'Floor Area', value: '112 m² interior + 32 m² balcony' },
      { label: 'Occupancy', value: 'Up to 3 Adults or 2 Adults + 2 Children' },
      { label: 'Bedding', value: '1 King + Lounge Daybed' },
      { label: 'Heating', value: 'Stone hearth & underfloor hydronic' },
      { label: 'Exposure', value: 'West pine canopy & mist corridor' },
    ],
  },
  {
    slug: 'horizon-villa',
    name: 'Horizon Villa',
    tagline: 'Cantilevered limestone residence suspended above the alpine ridge.',
    size: '148 m² Interior · 54 m² Cantilevered Terrace',
    capacity: 'Up to 4 Guests',
    bedConfig: '2 King Suites (Split Wing Layout)',
    nightlyRate: 1180,
    viewType: '180° Ridge & Alpine Valley Vista',
    shortDescription:
      'Architectural cantilevered concrete and travertine geometry jutting gracefully toward unbroken twilight horizons.',
    overview:
      'Our flagship two-wing architectural residence projects outward above the ridgeline so guests experience unobstructed valley air and evening starlight. Minimal interior lighting washes brushed walnut joinery in soft amber warmth.',
    heroImage: horizonVillaImg,
    heroAlt:
      'Cantilevered stone and glass Horizon Villa overlooking misty alpine valley at twilight',
    gallery: [
      {
        src: horizonVillaImg,
        alt: 'Horizon Villa exterior cantilevered terrace illuminated at twilight',
        caption: 'Evening glow across the cantilevered stone deck',
      },
      {
        src: heroResortImg,
        alt: 'Still architectural reflection pool overlooking mountain ridge',
        caption: 'Architectural reflection edge facing the valley floor',
      },
      {
        src: architecturePlanSvg,
        alt: 'Architectural section and pavilion plan drawing',
        caption: 'Split-wing layout preserving visual privacy',
      },
    ],
    amenities: [
      '180° wrap-around cantilevered deck',
      'Two en-suite limestone bathrooms',
      'Private dining alcove for six',
      'Telescope & stargazing field deck',
      'In-villa private dining pantry',
      'Complimentary thermal sanctuary access',
    ],
    specifications: [
      { label: 'Floor Area', value: '148 m² interior + 54 m² terrace' },
      { label: 'Occupancy', value: 'Up to 4 Adults' },
      { label: 'Bedding', value: '2 California King Beds' },
      { label: 'Architecture', value: 'Cantilevered travertine & steel frame' },
      { label: 'Exposure', value: 'South-West panoramic valley sunset' },
    ],
  },
  {
    slug: 'private-pool-retreat',
    name: 'Private Pool Retreat',
    tagline: 'Walled sandstone courtyard with heated mineral plunge pool.',
    size: '104 m² Interior · 65 m² Walled Pool Courtyard',
    capacity: 'Up to 2 Guests',
    bedConfig: '1 King Canopy Bed',
    nightlyRate: 960,
    viewType: 'Private Mineral Courtyard & Meadow Ridge',
    shortDescription:
      'Complete architectural seclusion featuring dry-stacked sandstone walls, cedar screening, and a year-round heated emerald plunge pool.',
    overview:
      'Designed around water and absolute stillness, the Private Pool Retreat surrounds guests with weathered cedar louvers, lavender planters, and a mineral-rich thermal plunge basin fed by gentle cascading stone channels.',
    heroImage: poolRetreatImg,
    heroAlt:
      'Private stone plunge pool courtyard with cedar privacy fence and linen sun lounger',
    gallery: [
      {
        src: poolRetreatImg,
        alt: 'Heated sandstone plunge pool and sun lounger courtyard',
        caption: 'Heated 36°C mineral plunge pool at midday',
      },
      {
        src: gardenSuiteImg,
        alt: 'Minimalist sunlit linen sleeping pavilion',
        caption: 'Connecting oak-lined sleeping quarters',
      },
      {
        src: natureDiningImg,
        alt: 'Private stone table dining beside herbal planters',
        caption: 'In-courtyard seasonal supper option',
      },
    ],
    amenities: [
      'Private heated mineral plunge pool',
      'Outdoor sandstone rain shower',
      'Two linen timber daybeds',
      'Aromatic cedar privacy enclosure',
      'Private sauna cabinet',
      'Bespoke evening bath salts ritual',
    ],
    specifications: [
      { label: 'Floor Area', value: '104 m² interior + 65 m² courtyard' },
      { label: 'Occupancy', value: '2 Adults' },
      { label: 'Bedding', value: '1 King Platform Bed' },
      { label: 'Water Temp', value: 'Heated 36°C year-round mineral water' },
      { label: 'Exposure', value: 'South-facing sun courtyard' },
    ],
  },
];

export const AETHER_EXPERIENCES: HotelExperience[] = [
  {
    id: 'exp-private-dining',
    number: '01',
    category: 'Private Dining',
    title: 'Pine Terrace Harvest Suppers',
    duration: 'Evening · 3 Hours',
    seasonality: 'Year-Round (Indoor Hearth in Winter)',
    summary:
      'Long-table seasonal meals set beneath pine boughs with handmade stoneware, botanical infusions, and regional organic produce.',
    details:
      'Hosted on our upper limestone terrace overlooking the meadow, guests dine at their own cadence on broth-poached river trout, sourdough baked in wood embers, and orchard stone fruits.',
    image: natureDiningImg,
    imageAlt: 'Outdoor oak dining table with linen runner and ceramics beneath pine trees',
  },
  {
    id: 'exp-nature-walks',
    number: '02',
    category: 'Nature Walks',
    title: 'Guided Ridge & Mist Forest Walks',
    duration: 'Morning · 2.5 Hours',
    seasonality: 'Daily at Dawn',
    summary:
      'Quiet botanist-led foraging and silent walking trails ascending into upper larch groves and alpine clearings.',
    details:
      'Departing directly from the East timber walkway, small groups of up to six guests trace contour paths across lichen boulders, cedar streams, and wild herbal meadows before returning for warm broth.',
    image: heroResortImg,
    imageAlt: 'Boutique resort pavilion beside misty pine slopes at morning light',
  },
  {
    id: 'exp-wellness',
    number: '03',
    category: 'Wellness & Relaxation',
    title: 'Geothermal Stone & Cedar Hydrotherapy',
    duration: '90 Minutes · Private Booking',
    seasonality: 'All Seasons',
    summary:
      'Contrast bathing between dry cedar saunas, mineral thermal plunge waters, and silent outdoor linen rest alcoves.',
    details:
      'Reserve exclusive access to our quiet thermal bath courtyard, accompanied by alpine pine compressions, dry brushing, and chamomile-bergamot infusions.',
    image: poolRetreatImg,
    imageAlt: 'Emerald thermal plunge pool surrounded by sandstone walls and wild lavender',
  },
  {
    id: 'exp-sunset',
    number: '04',
    category: 'Sunset Experiences',
    title: 'Twilight Ridge Aperitif & Stargazing',
    duration: 'Dusk · 2 Hours',
    seasonality: 'Clear Evenings',
    summary:
      'Warm wool throws, herbal zero-proof bitters, and brass refractor telescopes positioned along the west limestone overlook.',
    details:
      'As evening amber settles into indigo above the valley ridges, our hospitality hosts prepare zero-proof alpine gentian tonics and point out constellations far from urban glare.',
    image: horizonVillaImg,
    imageAlt: 'Cantilevered stone horizon terrace illuminated softly against dusk mountain ridge',
  },
  {
    id: 'exp-outdoor',
    number: '05',
    category: 'Outdoor Activities',
    title: 'Cold-Water Stream Plunge & Meadow Sketching',
    duration: 'Afternoon · Self-Paced or Guided',
    seasonality: 'Spring through Autumn',
    summary:
      'Linen watercolor field kits, cedar trail maps, and brisk mountain stream immersion along the lower valley path.',
    details:
      'Borrow waxed cotton field satchels stocked with archival cotton paper, mineral pigments, and insulated tea flasks for unhurried afternoons among boulders and meadow grass.',
    image: valleyContoursSvg,
    imageAlt: 'Topographic ridge trail map marking Aether Stay meadow paths',
  },
  {
    id: 'exp-celebrations',
    number: '06',
    category: 'Private Celebrations',
    title: 'Intimate Pavilion Gatherings',
    duration: 'Full Evening Buyout Option',
    seasonality: 'By Concierge Arrangement',
    summary:
      'Architectural stillness for milestone anniversaries, small creative retreats, and private family dinners up to 16 guests.',
    details:
      'Dedicated coordination for botanical floristry, bespoke linen menus, and multi-suite wing reservations without disrupting the serenity of the wider sanctuary.',
    image: forestResidenceImg,
    imageAlt: 'Warm timber and stone lounge suited for intimate private gatherings',
  },
];

export const AETHER_GALLERY: HotelGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Dawn Reflection Pavilion',
    category: 'Architecture',
    caption: 'Limestone masonry meeting the still morning infinity water basin',
    image: heroResortImg,
    alt: 'Modernist limestone and cedar hotel pavilion beside reflection pool at dawn',
  },
  {
    id: 'gal-2',
    title: 'Garden Suite Morning Threshold',
    category: 'Rooms',
    caption: 'Steel-framed doors opening straight onto woodland moss and ferns',
    image: gardenSuiteImg,
    alt: 'Garden Suite bedroom opening onto green fern courtyard',
  },
  {
    id: 'gal-3',
    title: 'Twilight Cantilever Ridge',
    category: 'Architecture',
    caption: 'Suspended limestone wing overlooking misty evening valleys',
    image: horizonVillaImg,
    alt: 'Horizon Villa cantilevered terrace at twilight',
  },
  {
    id: 'gal-4',
    title: 'Stacked Granite Hearth',
    category: 'Rooms',
    caption: 'Exposed cedar rafters and natural stone fireplace inside Forest Residence',
    image: forestResidenceImg,
    alt: 'Forest Residence interior with stone hearth and evergreen views',
  },
  {
    id: 'gal-5',
    title: 'Limestone Terrace Supper',
    category: 'Dining',
    caption: 'Dappled late sunlight over oatmeal linen and handmade stoneware',
    image: natureDiningImg,
    alt: 'Outdoor courtyard oak dining table beneath pine trees',
  },
  {
    id: 'gal-6',
    title: 'Mineral Thermal Courtyard',
    category: 'Experiences',
    caption: 'Private heated emerald plunge pool framed in weathered cedar',
    image: poolRetreatImg,
    alt: 'Secluded stone plunge pool terrace with timber sun lounger',
  },
  {
    id: 'gal-7',
    title: 'Highland Contour Survey',
    category: 'Nature',
    caption: 'Walkable topographic ridge trails surrounding the sanctuary grounds',
    image: valleyContoursSvg,
    alt: 'Topographic ridge trail survey diagram',
  },
  {
    id: 'gal-8',
    title: 'Stone, Timber & Sage Palette',
    category: 'Nature',
    caption: 'Honed limestone, kiln cedar louvers, sage linen, and forest slate',
    image: materialStudySvg,
    alt: 'Tactile material palette of stone, cedar, linen, and slate',
  },
];

export const AETHER_TESTIMONIALS: GuestReflection[] = [
  {
    id: 'ref-1',
    quote:
      'Waking up to open steel doors and damp cedar mist felt less like checking into a hotel and more like borrowing an architect’s quiet forest home.',
    guestName: 'Clara Lindqvist',
    origin: 'Copenhagen',
    stayContext: 'Four Nights · Garden Suite',
  },
  {
    id: 'ref-2',
    quote:
      'There are no gilded lobbies or rushed breakfast buffets—just warm stone underfoot, soft evening fires, and the sound of wind through pine needles.',
    guestName: 'Henrik & Nadia Solberg',
    origin: 'Zurich',
    stayContext: 'Three Nights · Horizon Villa',
  },
  {
    id: 'ref-3',
    quote:
      'The mineral plunge courtyard at dusk followed by herbal tea under the pines reset our entire sense of time.',
    guestName: 'Arthur Moreau',
    origin: 'Lyon',
    stayContext: 'Five Nights · Private Pool Retreat',
  },
];

export const AETHER_LOCATION_INFO = {
  disclaimer: 'Fictional Demonstration Property · Non-Real Location',
  propertyName: 'Aether Stay Sanctuary',
  regionLabel: 'Highland Timber Ridge · Engadin-Inspired Valley (Demo)',
  addressLine1: '18 Larch Contour Way, North Ridge',
  addressLine2: 'Alderbrook Valley, Canton Graubünden 7500 (Sample)',
  coordinates: '46.5197° N · 9.8562° E (Illustrative)',
  phone: '+41 (0)81 555 01 48',
  email: 'concierge@aetherstay-demo.example',
  hours: [
    { label: 'Reception & Guest Arrival', value: 'Daily · 7:30 AM – 10:30 PM' },
    { label: 'Check-In / Check-Out', value: '3:00 PM Arrival · 12:00 PM Departure' },
    { label: 'Thermal Pool Courtyard', value: '6:30 AM – 10:00 PM Daily' },
    { label: 'Concierge Desk Inquiries', value: 'Responded within 24 hours (Demo)' },
  ],
  attractions: [
    {
      name: 'Upper Pine Ridge Trailhead',
      distance: '4 Min Walk',
      detail: 'Direct wooden footbridge access from the North Pavilion garden.',
    },
    {
      name: 'Mirror Tarn Alpine Basin',
      distance: '18 Min Hike',
      detail: 'Glacial stillness reflection lake nestled among granite scree.',
    },
    {
      name: 'Stonewright Village Market',
      distance: '14 Min Drive',
      detail: 'Local wood-fired bakery, botanical apothecary, and ceramic kiln studio.',
    },
    {
      name: 'Alderbrook Rail Terminal (Fictional)',
      distance: '22 Min Electric Transfer',
      detail: 'Private silent electric shuttle greeting arriving rail passengers.',
    },
  ],
};

export {
  heroResortImg as AETHER_HERO_IMG,
  architecturePlanSvg as AETHER_ARCH_PLAN_SVG,
  valleyContoursSvg as AETHER_CONTOURS_SVG,
  materialStudySvg as AETHER_MATERIALS_SVG,
};
