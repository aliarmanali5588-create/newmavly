import serumImg from '../../../src/assets/images/maison_elan_serum_1796800160866.jpg';
import moisturizerImg from '../../../src/assets/images/maison_daily_veil_1796800160946.jpg';
import cleanserImg from '../../../src/assets/images/maison_botanical_cleanse_1796800161399.jpg';
import oilImg from '../../../src/assets/images/maison_night_oil_1796800162340.jpg';
import cloudCreamImg from '../../../src/assets/images/maison_cloud_cream_1796800163851.jpg';
import essenceSvg from '../assets/images/radiance-essence.svg';
import discoverySetImg from '../../../src/assets/images/botanical_skincare_bottles_1796755012323.jpg';
import editorialPosterImg from '../../../src/assets/images/maison_poster_luxury_1796800161024.jpg';
import type { ProductVesselType } from '../scenes/ProductDetailScene';

export type MaisonProductCategory =
  | 'Serums'
  | 'Moisturizers'
  | 'Cleansers'
  | 'Facial Oils'
  | 'Essences'
  | 'Sets';

export type MaisonCollectionSlug =
  | 'daily-essentials'
  | 'hydration-edit'
  | 'evening-rituals'
  | 'discovery-set';

export interface ProductVariant {
  id: string;
  label: string;
  volume: string;
  priceDelta: number;
  sku: string;
}

export interface ProductDetailAccordionItem {
  title: string;
  body: string;
}

export interface MaisonProduct {
  id: string;
  code: string;
  slug: string;
  name: string;
  subtitle: string;
  category: MaisonProductCategory;
  collectionSlug: MaisonCollectionSlug;
  price: number;
  defaultSizeLabel: string;
  shortDescription: string;
  story: string;
  vesselType: ProductVesselType;
  featured: boolean;
  tags: string[];
  heroImage: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  variants: ProductVariant[];
  keyIngredients: { name: string; origin: string; role: string }[];
  ritualSteps: string[];
  detailsAccordion: ProductDetailAccordionItem[];
  relatedSlugs: string[];
}

export const MAISON_CATEGORIES: ('All Products' | MaisonProductCategory)[] = [
  'All Products',
  'Serums',
  'Moisturizers',
  'Cleansers',
  'Facial Oils',
  'Essences',
  'Sets',
];

export const MAISON_PRODUCTS: MaisonProduct[] = [
  {
    id: 'prod-serum',
    code: '01',
    slug: 'elan-renewal-serum',
    name: 'Élan Renewal Serum',
    subtitle: 'Botanical Nectar Concentrate',
    category: 'Serums',
    collectionSlug: 'daily-essentials',
    price: 68,
    defaultSizeLabel: '30 ml / 1.0 fl. oz',
    shortDescription:
      'A weightless translucent serum formulated with fermented camellia peptide and multi-weight humectants for balanced morning luminosity.',
    story:
      'Formulated in small cold-processed batches, Élan Renewal Serum pairs crisp alpine plant extracts with silky squalane micro-droplets so the skin absorbs calm hydration without surface heaviness.',
    vesselType: 'serum',
    featured: true,
    tags: ['Radiance', 'Morning', 'Bestseller', 'Camellia'],
    heroImage: serumImg,
    galleryImages: [
      {
        src: serumImg,
        alt: 'Élan Renewal Serum glass dropper bottle on limestone plinth',
        caption: '01 — Frosted glass flacon, 30 ml',
      },
      {
        src: editorialPosterImg,
        alt: 'Élan Renewal Serum alongside outer linen carton on travertine',
        caption: '02 — Studio vessel & embossed box',
      },
    ],
    variants: [
      { id: '30ml', label: '30 ml Standard', volume: '30 ml / 1.0 fl. oz', priceDelta: 0, sku: 'ME-01-30' },
      { id: '50ml', label: '50 ml Atelier', volume: '50 ml / 1.7 fl. oz', priceDelta: 24, sku: 'ME-01-50' },
      { id: 'refill', label: '30 ml Glass Refill', volume: '30 ml / Refill Pod', priceDelta: -10, sku: 'ME-01-RF' },
    ],
    keyIngredients: [
      {
        name: 'Camellia Japonica Extract',
        origin: 'Cold-pressed flower distillate',
        role: 'Softens texture and lends subtle satin finish.',
      },
      {
        name: 'Botanical Squalane',
        origin: 'Olive-derived emollient',
        role: 'Supports suppleness without greasy residue.',
      },
      {
        name: 'Low-Weight Hyaluronate',
        origin: 'Bio-fermented humectant',
        role: 'Draws daily ambient moisture to parched zones.',
      },
    ],
    ritualSteps: [
      'Dispense three drops onto clean palms after toning essence.',
      'Press gently across cheekbones, forehead, and neck using upward palms.',
      'Follow immediately with Daily Veil Moisturizer to seal comfort.',
    ],
    detailsAccordion: [
      {
        title: 'Texture & Finish',
        body: 'Silky aqueous fluid that settles into a soft-focus satin veil within twenty seconds.',
      },
      {
        title: 'Packaging Material',
        body: 'Heavyweight UV-filtering frosted flint glass with recyclable aluminum pipette collar.',
      },
      {
        title: 'Aromatic Profile',
        body: 'Quiet herbaceous neroli and white tea steam — formulated without synthetic perfume.',
      },
    ],
    relatedSlugs: ['daily-veil-moisturizer', 'gentle-radiance-essence', 'elan-discovery-set'],
  },
  {
    id: 'prod-moisturizer',
    code: '02',
    slug: 'daily-veil-moisturizer',
    name: 'Daily Veil Moisturizer',
    subtitle: 'Whipped Oat & Ceramide Cream',
    category: 'Moisturizers',
    collectionSlug: 'daily-essentials',
    price: 54,
    defaultSizeLabel: '50 ml / 1.7 fl. oz',
    shortDescription:
      'A comforting porcelain-whipped cream that cocoons skin in breathable hydration with oat kernel lipids and meadowfoam seed.',
    story:
      'Created as an everyday architectural layer under sunscreen or bare skin, Daily Veil Moisturizer balances rich cushion with an airy dry-down tailored for temperate and dry climates alike.',
    vesselType: 'moisturizer',
    featured: true,
    tags: ['Hydration', 'Daily', 'Barrier', 'Oat Lipid'],
    heroImage: moisturizerImg,
    galleryImages: [
      {
        src: moisturizerImg,
        alt: 'Daily Veil Moisturizer matte ceramic jar on travertine stone',
        caption: '01 — Whipped ceramic vessel, 50 ml',
      },
      {
        src: editorialPosterImg,
        alt: 'Daily Veil Moisturizer featured on warm travertine ledge',
        caption: '02 — Countertop ritual pairing',
      },
    ],
    variants: [
      { id: '50ml', label: '50 ml Jar', volume: '50 ml / 1.7 fl. oz', priceDelta: 0, sku: 'ME-02-50' },
      { id: '75ml', label: '75 ml Salon Jar', volume: '75 ml / 2.5 fl. oz', priceDelta: 18, sku: 'ME-02-75' },
      { id: 'refill', label: '50 ml Ceramic Pod', volume: '50 ml / Refill Pod', priceDelta: -8, sku: 'ME-02-RF' },
    ],
    keyIngredients: [
      {
        name: 'Colloidal Oat Kernel Lipid',
        origin: 'Nordic grain press',
        role: 'Comforts tightness and promotes a calm skin surface.',
      },
      {
        name: 'Meadowfoam Seed Esters',
        origin: 'Cold-filtered botanical wax',
        role: 'Locks hydration gently while staying breathable.',
      },
      {
        name: 'Plant-Derived Ceramide Complex',
        origin: 'Rice bran lipids',
        role: 'Conditions dry patches for uniform smoothness.',
      },
    ],
    ritualSteps: [
      'Warm a pearl-sized scoop between fingertips until translucent.',
      'Smooth outward from center of face down toward the collarbone.',
      'Layer over Night Ritual Oil in colder evening climates.',
    ],
    detailsAccordion: [
      {
        title: 'Texture & Finish',
        body: 'Velvety matte-cream cushion with zero heaviness or chalky cast.',
      },
      {
        title: 'Packaging Material',
        body: 'Refillable matte porcelain stoneware jar with turned beechwood-toned cap.',
      },
      {
        title: 'Ideal Moment',
        body: 'Morning preparation prior to SPF or quiet afternoon comfort.',
      },
    ],
    relatedSlugs: ['elan-renewal-serum', 'cloud-barrier-cream', 'botanical-cleanse'],
  },
  {
    id: 'prod-cleanser',
    code: '03',
    slug: 'botanical-cleanse',
    name: 'Botanical Cleanse',
    subtitle: 'Low-Lather White Willow Wash',
    category: 'Cleansers',
    collectionSlug: 'daily-essentials',
    price: 42,
    defaultSizeLabel: '150 ml / 5.0 fl. oz',
    shortDescription:
      'A non-stripping smoked-glass gel wash blending fermented white willow, amino surfactants, and chamomile hydrosol.',
    story:
      'Inspired by warm stone bathhouses, Botanical Cleanse dissolves daily sunscreen and urban film while leaving the skin veil supple and calm rather than taut.',
    vesselType: 'cleanser',
    featured: true,
    tags: ['Cleansing', 'Gentle', 'Morning & Evening'],
    heroImage: cleanserImg,
    galleryImages: [
      {
        src: cleanserImg,
        alt: 'Botanical Cleanse smoked frosted pump bottle near olive branch',
        caption: '01 — Smoked glass pump flacon, 150 ml',
      },
      {
        src: discoverySetImg,
        alt: 'Botanical Cleanse grouped with companion amber apothecary bottles',
        caption: '02 — Full apothecary vanity sequence',
      },
    ],
    variants: [
      { id: '150ml', label: '150 ml Pump', volume: '150 ml / 5.0 fl. oz', priceDelta: 0, sku: 'ME-03-150' },
      { id: '250ml', label: '250 ml Countertop', volume: '250 ml / 8.4 fl. oz', priceDelta: 16, sku: 'ME-03-250' },
    ],
    keyIngredients: [
      {
        name: 'Roman Chamomile Hydrosol',
        origin: 'Steam-distilled blossoms',
        role: 'Soothes reactivity during lukewarm rinsing.',
      },
      {
        name: 'Coconut-Derived Amino Complex',
        origin: 'Mild anionic cleanser',
        role: 'Cushions impurities in a whisper-fine micro-foam.',
      },
      {
        name: 'Panthenol Pro-Vitamin B5',
        origin: 'Hydrating humectant',
        role: 'Maintains soft bounce immediately after towel drying.',
      },
    ],
    ritualSteps: [
      'Dispense one pump into damp hands and work into a soft emulsion.',
      'Massage over damp skin for thirty unhurried seconds.',
      'Rinse with tepid water and pat dry with a warm cotton towel.',
    ],
    detailsAccordion: [
      {
        title: 'Texture & Finish',
        body: 'Silky cushion gel that transforms into a micro-milky rinse.',
      },
      {
        title: 'pH Balance',
        body: 'Formulated near pH 5.3 to honor natural surface balance.',
      },
      {
        title: 'Packaging Material',
        body: 'Recyclable smoked mineral glass pump engineered for sink-side longevity.',
      },
    ],
    relatedSlugs: ['gentle-radiance-essence', 'elan-renewal-serum', 'elan-discovery-set'],
  },
  {
    id: 'prod-oil',
    code: '04',
    slug: 'night-ritual-oil',
    name: 'Night Ritual Oil',
    subtitle: 'Restorative Rosehip & Vetiver Elixir',
    category: 'Facial Oils',
    collectionSlug: 'evening-rituals',
    price: 76,
    defaultSizeLabel: '30 ml / 1.0 fl. oz',
    shortDescription:
      'A rich cold-pressed botanical oil elixir featuring Andean rosehip, sea buckthorn, and woody vetiver root for overnight comfort.',
    story:
      'Reserved for dusk, Night Ritual Oil transforms the final step of evening care into a tactile three-minute facial press that softens expression tension and seals in serum hydration.',
    vesselType: 'oil',
    featured: true,
    tags: ['Evening', 'Nourishing', 'Rosehip', 'Bestseller'],
    heroImage: oilImg,
    galleryImages: [
      {
        src: oilImg,
        alt: 'Night Ritual Oil amber apothecary glass bottle on dark travertine',
        caption: '01 — Amber protective dropper vessel, 30 ml',
      },
      {
        src: editorialPosterImg,
        alt: 'Maison Élan oil and jar arrangement in twilight editorial light',
        caption: '02 — Dusk ritual arrangement',
      },
    ],
    variants: [
      { id: '30ml', label: '30 ml Amber Flacon', volume: '30 ml / 1.0 fl. oz', priceDelta: 0, sku: 'ME-04-30' },
      { id: '50ml', label: '50 ml Sanctuary', volume: '50 ml / 1.7 fl. oz', priceDelta: 28, sku: 'ME-04-50' },
    ],
    keyIngredients: [
      {
        name: 'Cold-Pressed Rosehip Seed',
        origin: 'High-altitude harvest',
        role: 'Delivers lipid-rich nourishment for overnight luminosity.',
      },
      {
        name: 'Golden Jojoba Ester',
        origin: 'Cold-filtered seed wax',
        role: 'Mirrors skin sebum for effortless pillow-safe absorption.',
      },
      {
        name: 'Root Vetiver & Petitgrain',
        origin: 'Trace aromatic distillate',
        role: 'Grounds the evening routine in crisp earth warmth.',
      },
    ],
    ritualSteps: [
      'Warm three to five drops across fingertips after moisturizer or serum.',
      'Press slowly along jawline, temples, and cheeks using flat palms.',
      'Inhale the subtle herbal-woody steam as an evening cue to rest.',
    ],
    detailsAccordion: [
      {
        title: 'Texture & Finish',
        body: 'Dry-touch cushion oil with luminous velvet glow.',
      },
      {
        title: 'Light Protection',
        body: 'Housed in deep amber apothecary glass to shield botanical lipids.',
      },
      {
        title: 'Layering Tip',
        body: 'Blend two drops directly into Cloud Barrier Cream in winter months.',
      },
    ],
    relatedSlugs: ['cloud-barrier-cream', 'elan-renewal-serum', 'daily-veil-moisturizer'],
  },
  {
    id: 'prod-cloud',
    code: '05',
    slug: 'cloud-barrier-cream',
    name: 'Cloud Barrier Cream',
    subtitle: 'Restorative Centella & Shea Balm',
    category: 'Moisturizers',
    collectionSlug: 'hydration-edit',
    price: 59,
    defaultSizeLabel: '50 ml / 1.7 fl. oz',
    shortDescription:
      'A cool, frosted-sage cushion cream formulated with botanical centella extract and shea butter esters for comforting nightly moisture.',
    story:
      'Built for travel fatigue, seasonal wind, and dry cabin air, Cloud Barrier Cream offers dense protective softness without clogging or masking natural texture.',
    vesselType: 'cream',
    featured: false,
    tags: ['Hydration', 'Evening', 'Centella', 'Rich Moisture'],
    heroImage: cloudCreamImg,
    galleryImages: [
      {
        src: cloudCreamImg,
        alt: 'Cloud Barrier Cream frosted sage jar atop stacked travertine',
        caption: '01 — Frosted sage glass jar, 50 ml',
      },
      {
        src: moisturizerImg,
        alt: 'Whipped botanical cream swirl alongside stoneware lid',
        caption: '02 — Cushioned velvet balm texture',
      },
    ],
    variants: [
      { id: '50ml', label: '50 ml Sage Jar', volume: '50 ml / 1.7 fl. oz', priceDelta: 0, sku: 'ME-05-50' },
      { id: '75ml', label: '75 ml Oversized', volume: '75 ml / 2.5 fl. oz', priceDelta: 20, sku: 'ME-05-75' },
    ],
    keyIngredients: [
      {
        name: 'Madecassoside Botanical Infusion',
        origin: 'Centella leaf extract',
        role: 'Offers serene comfort to weather-chapped skin.',
      },
      {
        name: 'Fractionated Shea Esters',
        origin: 'Whipped nut emollient',
        role: 'Melts cleanly at skin temperature for cocooning moisture.',
      },
      {
        name: 'Beta-Glucan Ferment',
        origin: 'Oat polysaccharide',
        role: 'Binds hydration comfortably overnight.',
      },
    ],
    ritualSteps: [
      'Apply generously as the closing evening cushion after serum.',
      'Press extra quantity onto wind-exposed cheekbones.',
      'Use alongside Gentle Radiance Essence for layered winter hydration.',
    ],
    detailsAccordion: [
      {
        title: 'Texture & Finish',
        body: 'Rich whipped balm that melts softly upon contact without waxy residue.',
      },
      {
        title: 'Sensory Note',
        body: 'Cool to the touch with clean unscented botanical base.',
      },
    ],
    relatedSlugs: ['night-ritual-oil', 'gentle-radiance-essence', 'daily-veil-moisturizer'],
  },
  {
    id: 'prod-essence',
    code: '06',
    slug: 'gentle-radiance-essence',
    name: 'Gentle Radiance Essence',
    subtitle: 'Botanical First-Step Conditioning Water',
    category: 'Essences',
    collectionSlug: 'hydration-edit',
    price: 48,
    defaultSizeLabel: '100 ml / 3.4 fl. oz',
    shortDescription:
      'A mineral-rich conditioning lotion formulated with birch sap, snow mushroom extract, and green tea distillate to prepare damp skin.',
    story:
      'Bridging cleansing and targeted serums, Gentle Radiance Essence softens surface roughness on contact so every subsequent drop absorbs more evenly.',
    vesselType: 'essence',
    featured: false,
    tags: ['Hydration', 'Prep', 'Birch Sap', 'Essence'],
    heroImage: essenceSvg,
    galleryImages: [
      {
        src: essenceSvg,
        alt: 'Gentle Radiance Essence frosted botanical glass flacon architectural study',
        caption: '01 — Conditioning flacon, 100 ml',
      },
      {
        src: cleanserImg,
        alt: 'Companion morning wash ritual stone bowl study',
        caption: '02 — Post-cleanse conditioning ritual',
      },
    ],
    variants: [
      { id: '100ml', label: '100 ml Flacon', volume: '100 ml / 3.4 fl. oz', priceDelta: 0, sku: 'ME-06-100' },
      { id: '200ml', label: '200 ml Backbar', volume: '200 ml / 6.7 fl. oz', priceDelta: 26, sku: 'ME-06-200' },
    ],
    keyIngredients: [
      {
        name: 'Nordic Birch Sap',
        origin: 'Spring-harvested tree water',
        role: 'Replenishes trace minerals and immediate hydration.',
      },
      {
        name: 'Tremella Fuciformis Extract',
        origin: 'Snow mushroom polysaccharide',
        role: 'Lends buoyant slip and dewiness ahead of serum.',
      },
      {
        name: 'Green Tea Leaf Water',
        origin: 'Slow-steeped botanical base',
        role: 'Refreshes tone and balances post-rinse feel.',
      },
    ],
    ritualSteps: [
      'Pour five drops directly into clean cupped palms — no cotton pad required.',
      'Press gently across damp face immediately after Botanical Cleanse.',
      'Layer twice on arid days before Élan Renewal Serum.',
    ],
    detailsAccordion: [
      {
        title: 'Texture & Finish',
        body: 'Plumping fluid-water with silky cushion.',
      },
      {
        title: 'Layering Benefit',
        body: 'Dampens the surface so concentrated serums glide cleanly.',
      },
    ],
    relatedSlugs: ['botanical-cleanse', 'elan-renewal-serum', 'cloud-barrier-cream'],
  },
  {
    id: 'prod-set',
    code: '07',
    slug: 'elan-discovery-set',
    name: 'Élan Discovery Set',
    subtitle: 'Four-Step Ritual Linen Edit',
    category: 'Sets',
    collectionSlug: 'discovery-set',
    price: 88,
    defaultSizeLabel: '4 × Travel Vessels',
    shortDescription:
      'A curated travel-sized wardrobe pairing Botanical Cleanse, Gentle Radiance Essence, Élan Renewal Serum, and Daily Veil Moisturizer.',
    story:
      'Housed in an embossed stone-paper gift box, Élan Discovery Set offers three full weeks of morning and evening rituals—ideal for first introductions or weekend transit.',
    vesselType: 'set',
    featured: false,
    tags: ['Gift Edit', 'Travel', 'Complete Ritual', 'Value'],
    heroImage: discoverySetImg,
    galleryImages: [
      {
        src: discoverySetImg,
        alt: 'Élan Discovery Set apothecary bottles curated ritual grouping',
        caption: '01 — Four-piece botanical travel wardrobe',
      },
      {
        src: editorialPosterImg,
        alt: 'Maison Élan embossed packaging beside stone countertop vessels',
        caption: '02 — Embossed linen presentation box',
      },
    ],
    variants: [
      { id: 'discovery', label: 'Complete 4-Step Edit', volume: '4 × Travel Vessels', priceDelta: 0, sku: 'ME-07-SET' },
      { id: 'gift-wrap', label: 'Gift Wrapped Linen Box', volume: '4 × Vessels + Card', priceDelta: 12, sku: 'ME-07-GFT' },
    ],
    keyIngredients: [
      {
        name: 'Botanical Cleanse',
        origin: '30 ml glass pump',
        role: 'Gentle amino wash to begin every morning and dusk.',
      },
      {
        name: 'Élan Renewal Serum',
        origin: '15 ml dropper flacon',
        role: 'Concentrated camellia & squalane glow serum.',
      },
      {
        name: 'Daily Veil Moisturizer',
        origin: '20 ml travel jar',
        role: 'Whipped oat cream for all-weather barrier poise.',
      },
    ],
    ritualSteps: [
      'Cleanse gently with Botanical Cleanse.',
      'Condition with Gentle Radiance Essence and two drops of Serum.',
      'Seal hydration with Daily Veil Moisturizer.',
    ],
    detailsAccordion: [
      {
        title: 'Included Inside',
        body: 'Botanical Cleanse (30 ml), Gentle Radiance Essence (30 ml), Élan Renewal Serum (15 ml), Daily Veil Moisturizer (20 ml).',
      },
      {
        title: 'Travel Compliance',
        body: 'All four glass vessels satisfy standard carry-on liquid allowances.',
      },
    ],
    relatedSlugs: ['elan-renewal-serum', 'daily-veil-moisturizer', 'botanical-cleanse'],
  },
];

export function getProductBySlug(slug: string): MaisonProduct | undefined {
  return MAISON_PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: MaisonProduct): MaisonProduct[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is MaisonProduct => Boolean(item));
}
