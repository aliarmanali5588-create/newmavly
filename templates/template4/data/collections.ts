import posterImg from '../../../src/assets/images/maison_poster_luxury_1796800161024.jpg';
import serumImg from '../../../src/assets/images/maison_elan_serum_1796800160866.jpg';
import nightOilImg from '../../../src/assets/images/maison_night_oil_1796800162340.jpg';
import cloudCreamImg from '../../../src/assets/images/maison_cloud_cream_1796800163851.jpg';
import discoveryImg from '../../../src/assets/images/botanical_skincare_bottles_1796755012323.jpg';
import { MAISON_PRODUCTS, type MaisonCollectionSlug } from './products';

export interface MaisonCollection {
  id: string;
  number: string;
  slug: MaisonCollectionSlug;
  title: string;
  editorialTag: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const MAISON_COLLECTIONS: MaisonCollection[] = [
  {
    id: 'col-daily',
    number: '01',
    slug: 'daily-essentials',
    title: 'Daily Essentials',
    editorialTag: 'Morning Architecture',
    description:
      'Weightless foundations crafted for unhurried mornings — amino cleansing, breathable serum radiance, and daily oat hydration.',
    image: serumImg,
    imageAlt: 'Daily Essentials skincare trio arranged on pale limestone plinth',
  },
  {
    id: 'col-hydration',
    number: '02',
    slug: 'hydration-edit',
    title: 'The Hydration Edit',
    editorialTag: 'Deep Nourishment',
    description:
      'Layered humectants and ceramide-rich botanical balms designed to restore softness in dry weather and coastal transit.',
    image: cloudCreamImg,
    imageAlt: 'Frosted sage Cloud Barrier Cream on stacked travertine blocks',
  },
  {
    id: 'col-evening',
    number: '03',
    slug: 'evening-rituals',
    title: 'Evening Rituals',
    editorialTag: 'Dusk & Recovery',
    description:
      'Warm cold-pressed seed oils and grounding vetiver botanicals crafted to close the day with quiet tactile rhythm.',
    image: nightOilImg,
    imageAlt: 'Night Ritual Oil amber apothecary flacon illuminated in dusk shadow',
  },
  {
    id: 'col-discovery',
    number: '04',
    slug: 'discovery-set',
    title: 'The Discovery Set',
    editorialTag: 'Travel & Gifting',
    description:
      'Our curated four-step travel edit housed in tactile stone linen packaging — an approachable introduction to Maison Élan.',
    image: discoveryImg,
    imageAlt: 'Curated apothecary discovery flacons prepared for travel',
  },
];

export function getCollectionProductCount(slug: MaisonCollectionSlug): number {
  return MAISON_PRODUCTS.filter((p) => p.collectionSlug === slug).length;
}

export { posterImg as EDITORIAL_FEATURE_IMAGE };
