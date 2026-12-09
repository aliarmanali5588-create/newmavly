import posterImg from '../../../src/assets/images/saffron_poster_table_1796800978996.jpg';
import signatureImg from '../../../src/assets/images/saffron_signature_dishes_1796800979769.jpg';
import interiorImg from '../../../src/assets/images/saffron_interior_dining_1796800980511.jpg';
import chefImg from '../../../src/assets/images/saffron_chef_portrait_1796800982038.jpg';
import prepImg from '../../../src/assets/images/saffron_culinary_prep_1796800980713.jpg';
import dessertImg from '../../../src/assets/images/saffron_dessert_plate_1796800981492.jpg';
import dishCrudoSvg from '../assets/images/dish-crudo.svg';
import dishBeverageSvg from '../assets/images/dish-beverage.svg';
import privatePlanSvg from '../assets/images/experience-private.svg';

export type SaffronPageRoute =
  | 'home'
  | 'story'
  | 'menu'
  | 'chef'
  | 'experience'
  | 'gallery'
  | 'reservations'
  | 'contact';

export type MenuCategory =
  | 'Starters'
  | 'Small Plates'
  | 'Main Courses'
  | 'Desserts'
  | 'Beverages';

export type GalleryCategory =
  | 'All'
  | 'Dishes'
  | 'Interiors'
  | 'Tableware'
  | 'Kitchen';

export interface DishItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  notes: string;
  featured: boolean;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
}

export interface DiningExperienceItem {
  id: string;
  number: string;
  title: string;
  capacity: string;
  cadence: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Small Plates',
  'Main Courses',
  'Desserts',
  'Beverages',
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Dishes',
  'Interiors',
  'Tableware',
  'Kitchen',
];

export const SAFFRON_MENU: DishItem[] = [
  // Starters
  {
    id: 'dish-scallop',
    name: 'Seared Coast Scallop & Saffron Velouté',
    category: 'Starters',
    price: 26,
    description:
      'Hand-dived Atlantic scallops served over golden saffron purée, Meyer lemon oil, and crisp sea fennel.',
    notes: 'Gluten-Free · Coastal Harvest',
    featured: true,
    image: posterImg,
    imageAlt: 'Seared scallops plated over saffron velouté on matte ceramic plate',
  },
  {
    id: 'dish-crudo',
    name: 'Hiramasa Crudo & Olive Blossom',
    category: 'Starters',
    price: 24,
    description:
      'Line-caught kingfish sliced to order with green olive brine, white nectarine, and cold-pressed olive leaf oil.',
    notes: 'Gluten-Free · Seasonal Catch',
    featured: false,
    image: dishCrudoSvg,
    imageAlt: 'Editorial stoneware ceramic plate study for Hiramasa Crudo',
  },
  // Small Plates
  {
    id: 'dish-consomme',
    name: 'Spring Harvest Roots in Saffron Consommé',
    category: 'Small Plates',
    price: 22,
    description:
      'Charred baby carrots, turnips, and romanesco bathed tableside in aromatic thread-saffron vegetable broth.',
    notes: 'Plant-Forward · Warm Infusion',
    featured: true,
    image: prepImg,
    imageAlt: 'Warm saffron consommé poured from stoneware pitcher over tender spring vegetables',
  },
  {
    id: 'dish-flatbread',
    name: 'Hearth-Blistered Ancient Grain & Cultured Butter',
    category: 'Small Plates',
    price: 16,
    description:
      'Warm sourdough flatbread brushed with rosemary tallow, roasted garlic confit, and flaky salt.',
    notes: 'Vegetarian · Shared Table',
    featured: false,
    image: posterImg,
    imageAlt: 'Warm table setting with artisan ceramic plate and carafe',
  },
  // Main Courses
  {
    id: 'dish-seabass',
    name: 'Saffron-Glazed Wild Sea Bass',
    category: 'Main Courses',
    price: 46,
    description:
      'Pan-roasted wild sea bass with blistered orchard fennel, terracotta saffron emulsion, and chive blossoms.',
    notes: 'Signature Entrée · Gluten-Free',
    featured: true,
    image: signatureImg,
    imageAlt: 'Saffron-glazed wild sea bass with charred fennel on speckled ceramic plate',
  },
  {
    id: 'dish-lamb',
    name: 'Charcoal-Kissed Pasture Lamb & Olive Jus',
    category: 'Main Courses',
    price: 49,
    description:
      'Slow-rested loin served over smoked eggplant purée, charred spring onion, and aged verjus reduction.',
    notes: 'Signature Entrée · Hearth Fire',
    featured: false,
    image: signatureImg,
    imageAlt: 'Seasonal savory main course plated on stoneware',
  },
  // Desserts
  {
    id: 'dish-fig-tart',
    name: 'Roasted Honeyed Fig & Thyme Tart',
    category: 'Desserts',
    price: 19,
    description:
      'Warm almond frangipane shell folded around caramelized mission figs, wildflower honey, and fresh thyme.',
    notes: 'Patisserie · Orchard Season',
    featured: true,
    image: dessertImg,
    imageAlt: 'Roasted honeyed orchard fig tart on unglazed stoneware beside amber spritz',
  },
  {
    id: 'dish-olive-cake',
    name: 'Olive Oil Sponge & Blood Orange Curd',
    category: 'Desserts',
    price: 18,
    description:
      'Tender extra-virgin olive oil cake paired with whipped mascarpone and candied citrus zest.',
    notes: 'Vegetarian · Light Finish',
    featured: false,
    image: dessertImg,
    imageAlt: 'Artisan dessert plated on warm stoneware',
  },
  // Beverages
  {
    id: 'bev-spritz',
    name: 'Saffron & Bitter Orange Botanical Aperitif',
    category: 'Beverages',
    price: 18,
    description:
      'House-macerated saffron threads, Seville orange peel, gentian root, and dry sparkling verjus.',
    notes: 'Zero-Proof & Low-ABV Options',
    featured: false,
    image: dessertImg,
    imageAlt: 'Amber botanical aperitif glass garnished with fresh orange twist',
  },
  {
    id: 'bev-chamomile',
    name: 'Smoked Bergamot & Chamomile Reserve',
    category: 'Beverages',
    price: 14,
    description:
      'Whole Egyptian chamomile steeped gently with toasted bergamot rind and chilled over clear hand-cut ice.',
    notes: 'Zero-Proof Pairing',
    featured: false,
    image: dishBeverageSvg,
    imageAlt: 'Editorial beverage glass study on deep charcoal ground',
  },
];

export const SAFFRON_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Afternoon Sunlight Across Oak',
    category: 'Tableware',
    caption: 'Hand-thrown stoneware plates & smoked olive ceramic carafe',
    image: posterImg,
    alt: 'Set oak dining table with linen napkin, ceramic plate, and dark stoneware carafe',
  },
  {
    id: 'gal-2',
    title: 'Sea Bass & Blistered Fennel',
    category: 'Dishes',
    caption: 'Saffron beurre blanc glazed over crisp coastal fish',
    image: signatureImg,
    alt: 'Roasted wild sea bass with saffron emulsion and fennel',
  },
  {
    id: 'gal-3',
    title: 'The Olive Wing Dining Room',
    category: 'Interiors',
    caption: 'Limewashed ivory plaster, walnut tables, and olive banquettes',
    image: interiorImg,
    alt: 'Main Saffron Table dining room illuminated by late-afternoon window shadows',
  },
  {
    id: 'gal-4',
    title: 'Chef at the Herb Pass',
    category: 'Kitchen',
    caption: 'Daily inspection of mountain thyme & heirloom herbs (Sample Portrait)',
    image: chefImg,
    alt: 'Chef inspecting fresh green herbs by kitchen pass daylight window',
  },
  {
    id: 'gal-5',
    title: 'Tableside Saffron Consommé',
    category: 'Dishes',
    caption: 'Slow-infused golden vegetable broth poured at service',
    image: prepImg,
    alt: 'Hands pouring warm saffron consommé from stoneware pitcher',
  },
  {
    id: 'gal-6',
    title: 'Fig Tart & Citrus Aperitif',
    category: 'Tableware',
    caption: 'Late dessert pairing beside linen window drapery',
    image: dessertImg,
    alt: 'Fig tart and stemmed glass of amber botanical spritz on linen table',
  },
];

export const SAFFRON_EXPERIENCES: DiningExperienceItem[] = [
  {
    id: 'exp-main',
    number: '01',
    title: 'The Main Dining Room',
    capacity: 'Up to 42 Seated Guests',
    cadence: 'À La Carte & Five-Course Tasting',
    description:
      'Set beneath timber ceiling beams and dappled olive tree windows, guests linger over handmade stoneware service and unhurried pacing.',
    image: interiorImg,
    imageAlt: 'Saffron Table main dining room with olive banquettes',
  },
  {
    id: 'exp-chefs-table',
    number: '02',
    title: "The Chef's Pass Counter",
    capacity: '4 to 6 Intimate Seats',
    cadence: 'Seven-Course Seasonal Progression',
    description:
      'Positioned steps from the limestone hearth pass, tasting seasonal pours directly with our culinary team as plates are composed.',
    image: prepImg,
    imageAlt: 'Culinary pass pouring tableside saffron broth',
  },
  {
    id: 'exp-private',
    number: '03',
    title: 'Private Olive Salon',
    capacity: 'Up to 14 Guests · One Long Table',
    cadence: 'Bespoke Wine & Harvest Menus',
    description:
      'An enclosed limewashed room tailored for milestone dinners, literary salons, and intimate seasonal gatherings.',
    image: privatePlanSvg,
    imageAlt: 'Architectural seating layout diagram for Private Olive Salon',
  },
];

export const SAFFRON_CHEF_PROFILE = {
  demoBadge: 'Illustrative Demonstration Chef Profile',
  name: 'Chef Marco Rossi (Sample Persona)',
  role: 'Chef-Patron & Culinary Director',
  summary:
    'In this showcase narrative, Chef-Patron cuisine centers on Mediterranean clarity — elevating single-farm vegetables, coastal line fish, and slow-simmered botanical broths rather than heavy reduction sauces.',
  quote:
    'True generosity at the table comes from knowing when to stop adding — letting warmth, olive oil, and seasoning speak cleanly.',
  creations: [
    'Saffron-Glazed Wild Sea Bass with Blistered Fennel',
    'Spring Harvest Roots in Tableside Saffron Consommé',
    'Roasted Honeyed Fig & Thyme Tart',
  ],
  image: chefImg,
  imageAlt: 'Portrait of Chef preparing fresh herbs in sunlit kitchen',
};

export const SAFFRON_STORY_CHAPTERS = [
  {
    year: 'Principle I',
    title: 'Soil & Tide First',
    body: 'Every menu shifts smoothly around small coastal boat landings and valley harvests rather than rigid calendar dates.',
  },
  {
    year: 'Principle II',
    title: 'Warmth of Stone & Clay',
    body: 'Each plate is thrown specifically for the course it carries — retaining heat gently across unhurried conversation.',
  },
  {
    year: 'Principle III',
    title: 'Unhurried Hospitality',
    body: 'Tables are never double-turned aggressively. An evening reservation belongs solely to your table.',
  },
];

export const SAFFRON_INFO = {
  disclaimer: 'Fictional Demonstration Address & Hours',
  street: '214 Olive Walk, Garden Quarter',
  city: 'San Francisco, CA 94107',
  phone: '(415) 555-0194',
  email: 'reservations@saffrontable-demo.example',
  hours: [
    { day: 'Wednesday – Thursday', time: '5:30 PM – 10:00 PM' },
    { day: 'Friday – Saturday', time: '5:00 PM – 10:30 PM' },
    { day: 'Sunday Harvest Table', time: '4:30 PM – 9:00 PM' },
    { day: 'Monday – Tuesday', time: 'Closed for Pantry Prep' },
  ],
};

export { posterImg as SAFFRON_POSTER_IMG, interiorImg as SAFFRON_INTERIOR_IMG, signatureImg as SAFFRON_SIGNATURE_IMG };
