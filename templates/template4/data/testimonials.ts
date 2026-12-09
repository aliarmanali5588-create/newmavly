export interface MaisonTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  productRef: string;
}

export const MAISON_TESTIMONIALS: MaisonTestimonial[] = [
  {
    id: 'test-1',
    quote:
      'Élan Renewal Serum absorbs before my morning espresso finishes brewing — soft, buoyant, and never shiny under sunscreen.',
    author: 'Claire D.',
    role: 'Ceramicist · Montreal',
    productRef: 'Élan Renewal Serum (30 ml)',
  },
  {
    id: 'test-2',
    quote:
      'The glass vessels sit so quietly on a travertine vanity that opening Cloud Barrier Cream at night feels like lighting a cedar candle.',
    author: 'Nadia V.',
    role: 'Interior Stylist · Copenhagen',
    productRef: 'Cloud Barrier Cream',
  },
  {
    id: 'test-3',
    quote:
      'Switching to Botanical Cleanse and Night Ritual Oil stripped away four cluttered bottles in favor of two deliberate steps.',
    author: 'Hannah L.',
    role: 'Editorial Art Director · Toronto',
    productRef: 'Botanical Cleanse & Night Oil',
  },
];
