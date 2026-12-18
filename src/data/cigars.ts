export type BodyLevel = 'mild' | 'medium' | 'full';
export type FilterKey = 'all' | BodyLevel;
export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'strength';

export interface CigarFormatOption {
  id: string;
  label: string;
  detail: string;
  price: number;
}

export interface CigarProduct {
  id: string;
  name: string;
  badge: string;
  vitolaLine: string;
  basePrice: number;
  notes: string;
  body: BodyLevel | 'mixed';
  strengthScore: 1 | 2 | 3;
  bodyLabel: string;
  footerMeta: string;
  featuredOrder: number;
  image: string;
  imageAlt: string;
  description: string;
  smokeTime: string;
  wrapper: string;
  binder: string;
  filler: string;
  origin: string;
  pairing: string;
  formats: CigarFormatOption[];
}

export const HERO_IMAGE = '/src/assets/images/hero_hitman_cigar_1797623403503.jpg';
export const TEMPO_IMAGE = '/src/assets/images/tempo_hitman_cigar_1797623402462.jpg';

export const CIGAR_PRODUCTS: CigarProduct[] = [
  {
    id: 'the-hired-gun',
    name: 'The Hired Gun',
    badge: 'HOUSE FAVORITE',
    vitolaLine: 'ROBUSTO · 5 × 50',
    basePrice: 24,
    notes: 'Toasted cedar · Almond · Black pepper',
    body: 'medium',
    strengthScore: 2,
    bodyLabel: 'MEDIUM BODY',
    footerMeta: 'SINGLE / SAMPLER',
    featuredOrder: 1,
    image: '/src/assets/images/cigar_hired_gun_1797623402742.jpg',
    imageAlt: 'The Hired Gun Robusto cigar resting in a smoked glass ashtray',
    description:
      'Built for the heart of the evening. Balanced, poised, and endlessly composed, opening with warm toasted cedar before settling into roasted almond and a clean crack of black pepper.',
    smokeTime: '50–65 min',
    wrapper: 'Ecuadorian Habano Oscuro',
    binder: 'Nicaraguan Jalapa',
    filler: 'Aged Nicaraguan & Dominican',
    origin: 'Estelí, Nicaragua',
    pairing: 'Small-batch rye or dark roast espresso',
    formats: [
      { id: 'single', label: 'Single Stick', detail: 'Individual humidified pack', price: 24 },
      { id: 'pack-3', label: '3-Pack Sampler', detail: 'Three resting tubes', price: 68 },
      { id: 'box-10', label: 'Box of 10', detail: 'Spanish cedar presentation box', price: 220 },
    ],
  },
  {
    id: 'the-enforcer',
    name: 'The Enforcer',
    badge: 'FULL CHARACTER',
    vitolaLine: 'TORO · 6 × 52',
    basePrice: 28,
    notes: 'Dark cocoa · Espresso · Pepper',
    body: 'full',
    strengthScore: 3,
    bodyLabel: 'FULL BODY',
    footerMeta: 'SINGLE / SAMPLER',
    featuredOrder: 2,
    image: '/src/assets/images/cigar_enforcer_1797623404039.jpg',
    imageAlt: 'The Enforcer dark Maduro Toro cigar resting on charcoal slate stone',
    description:
      'A dense, slow-burning Maduro rolled for late nights that ask for depth. Expect velvety dark cocoa, charred espresso bean, and a confident, lingering spice from first draw to final third.',
    smokeTime: '70–85 min',
    wrapper: 'Mexican San Andrés Maduro',
    binder: 'Ecuadorian Sumatra',
    filler: 'Estelí & Condega Ligero',
    origin: 'Estelí, Nicaragua',
    pairing: 'Single malt Scotch or aged dark rum',
    formats: [
      { id: 'single', label: 'Single Stick', detail: 'Individual humidified pack', price: 28 },
      { id: 'pack-3', label: '3-Pack Sampler', detail: 'Three resting tubes', price: 79 },
      { id: 'box-10', label: 'Box of 10', detail: 'Spanish cedar presentation box', price: 256 },
    ],
  },
  {
    id: 'the-clean-getaway',
    name: 'The Clean Getaway',
    badge: 'A LIGHTER PACE',
    vitolaLine: 'CORONA · 5½ × 42',
    basePrice: 19,
    notes: 'Cream · Sweet hay · Vanilla',
    body: 'mild',
    strengthScore: 1,
    bodyLabel: 'MILD BODY',
    footerMeta: 'SINGLE / SAMPLER',
    featuredOrder: 3,
    image: '/src/assets/images/cigar_clean_getaway_1797623403156.jpg',
    imageAlt: 'The Clean Getaway golden Connecticut shade Corona beside a crystal whiskey glass',
    description:
      'Unforced, silky, and easy to settle into. Dressed in a golden Connecticut wrapper, it unfolds with gentle sweet cream, sun-dried hay, and a whisper of vanilla bean on a clean finish.',
    smokeTime: '40–50 min',
    wrapper: 'Ecuadorian Connecticut Shade',
    binder: 'Dominican Piloto',
    filler: 'Aged Dominican & Nicaraguan',
    origin: 'Santiago, Dominican Republic',
    pairing: 'Neat bourbon, cold brew, or sparkling citrus',
    formats: [
      { id: 'single', label: 'Single Stick', detail: 'Individual humidified pack', price: 19 },
      { id: 'pack-3', label: '3-Pack Sampler', detail: 'Three resting tubes', price: 54 },
      { id: 'box-10', label: 'Box of 10', detail: 'Spanish cedar presentation box', price: 175 },
    ],
  },
  {
    id: 'after-hours-sampler',
    name: 'After Hours Sampler',
    badge: 'THE FULL LINEUP',
    vitolaLine: '3 CIGARS · CURATED TRIO',
    basePrice: 64,
    notes: 'One smooth · One balanced · One bold',
    body: 'mixed',
    strengthScore: 2,
    bodyLabel: 'CURATED TRIO',
    footerMeta: 'GIFT READY',
    featuredOrder: 4,
    image: '/src/assets/images/tempo_hitman_cigar_1797623402462.jpg',
    imageAlt: 'Lit Hitman Maduro cigar glowing inside a cut crystal ashtray',
    description:
      'Our complete introduction in a single humidified cedar sleeve. Includes one Clean Getaway (Mild), one Hired Gun (Medium), and one Enforcer (Full) so the mood decides which band comes off first.',
    smokeTime: '3 full evenings',
    wrapper: 'Connecticut, Habano & Maduro',
    binder: 'Dominican & Nicaraguan',
    filler: 'House Small-Batch Selection',
    origin: 'Chicago Curated · Rolled in Nicaragua & DR',
    pairing: 'Designed for flights, gifts, or first visits',
    formats: [
      { id: 'trio', label: 'Curated Trio (3)', detail: 'One of each house blend', price: 64 },
      { id: 'double-trio', label: 'Evening Pairings (6)', detail: 'Two of each house blend', price: 120 },
    ],
  },
];

export const RITUAL_STEPS = [
  { number: '01', label: 'CHOOSE YOUR PACE', filter: 'mild' as FilterKey },
  { number: '02', label: 'FIND A GOOD SEAT', filter: 'medium' as FilterKey },
  { number: '03', label: 'LEAVE ROOM FOR TIME', filter: 'full' as FilterKey },
];

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}
