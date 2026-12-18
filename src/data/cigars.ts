import {
  CigarProduct,
  FilterKey,
  ProductReview,
  ShippingMethod,
} from '../types/store';

export type {
  BodyLevel,
  CigarFormatOption,
  CigarProduct,
  FilterKey,
  ProductCategory,
  ProductReview,
  ShippingMethod,
  SortKey,
} from '../types/store';

export const HERO_IMAGE = '/src/assets/images/hero_hitman_cigar_1797623403503.jpg';
export const TEMPO_IMAGE = '/src/assets/images/tempo_hitman_cigar_1797623402462.jpg';
export const STORY_LOUNGE_IMAGE = '/src/assets/images/story_drum_kit_lounge_1797623822726.jpg';
export const CRAFT_CEDAR_IMAGE = '/src/assets/images/craft_aging_cedar_1797623823043.jpg';

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'standard',
    label: 'Standard Humidor Pack',
    eta: '3–5 business days',
    description: 'Sealed with a 69% RH humidity pack. Complimentary over $75.',
    price: 9,
    freeOver: 75,
  },
  {
    id: 'express',
    label: 'Express Cedar 2-Day',
    eta: '2 business days',
    description: 'Priority air dispatch lined in Spanish cedar cushioning.',
    price: 18,
  },
  {
    id: 'courier',
    label: 'Next-Evening Courier',
    eta: 'Next business day',
    description: 'Adult signature required on arrival.',
    price: 32,
  },
];

export const CIGAR_PRODUCTS: CigarProduct[] = [
  {
    id: 'the-hired-gun',
    name: 'The Hired Gun',
    category: 'cigar',
    homeFeatured: true,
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
    pairingsKeys: ['rye', 'espresso'],
    formats: [
      { id: 'single', label: 'Single Stick', detail: 'Individual humidified pack', price: 24 },
      {
        id: 'pack-3',
        label: '3-Pack Sampler',
        detail: 'Three resting tubes',
        price: 68,
        savingsLabel: 'Save $4',
      },
      {
        id: 'box-10',
        label: 'Box of 10',
        detail: 'Spanish cedar presentation box',
        price: 220,
        savingsLabel: 'Save $20',
      },
    ],
    flavorProgression: [
      {
        stage: 'First Third',
        notes: 'Toasted cedar · White pepper',
        description:
          'Crisp, dry cedar leads the first draw with a polite lift of pepper on the retrohale.',
      },
      {
        stage: 'Second Third',
        notes: 'Roasted almond · Warm leather',
        description:
          'The smoke broadens into creamy nuttiness and supple leather while holding a razor-even burn.',
      },
      {
        stage: 'Final Third',
        notes: 'Black pepper · Clove · Cocoa nib',
        description:
          'Measured spice returns alongside bitter cocoa, closing cleanly without heaviness.',
      },
    ],
  },
  {
    id: 'the-enforcer',
    name: 'The Enforcer',
    category: 'cigar',
    homeFeatured: true,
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
    pairingsKeys: ['scotch', 'rum'],
    formats: [
      { id: 'single', label: 'Single Stick', detail: 'Individual humidified pack', price: 28 },
      {
        id: 'pack-3',
        label: '3-Pack Sampler',
        detail: 'Three resting tubes',
        price: 79,
        savingsLabel: 'Save $5',
      },
      {
        id: 'box-10',
        label: 'Box of 10',
        detail: 'Spanish cedar presentation box',
        price: 256,
        savingsLabel: 'Save $24',
      },
    ],
    flavorProgression: [
      {
        stage: 'First Third',
        notes: 'Dark cocoa · Charred oak',
        description:
          'Thick, oily plumes arrive immediately with bittersweet baker’s chocolate and deep wood.',
      },
      {
        stage: 'Second Third',
        notes: 'Espresso bean · Molasses',
        description:
          'Rich roast coffee anchors the core, balanced by a natural dark sweetness from San Andrés leaf.',
      },
      {
        stage: 'Final Third',
        notes: 'Cracked black pepper · Anise',
        description:
          'Full-bodied warmth builds steadily for a composed, satisfying close to the evening.',
      },
    ],
  },
  {
    id: 'the-clean-getaway',
    name: 'The Clean Getaway',
    category: 'cigar',
    homeFeatured: true,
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
    pairingsKeys: ['bourbon', 'espresso'],
    formats: [
      { id: 'single', label: 'Single Stick', detail: 'Individual humidified pack', price: 19 },
      {
        id: 'pack-3',
        label: '3-Pack Sampler',
        detail: 'Three resting tubes',
        price: 54,
        savingsLabel: 'Save $3',
      },
      {
        id: 'box-10',
        label: 'Box of 10',
        detail: 'Spanish cedar presentation box',
        price: 175,
        savingsLabel: 'Save $15',
      },
    ],
    flavorProgression: [
      {
        stage: 'First Third',
        notes: 'Sweet cream · Golden hay',
        description:
          'Velvety and bright, welcoming newcomers and seasoned smokers alike without sharp edges.',
      },
      {
        stage: 'Second Third',
        notes: 'Vanilla bean · Cashew',
        description:
          'Soft vanilla warmth weaves through toasted cashew and a delicate hint of brioche.',
      },
      {
        stage: 'Final Third',
        notes: 'Blonde cedar · Honey',
        description:
          'Remains airy and composed all the way down, finishing smooth and faintly sweet.',
      },
    ],
  },
  {
    id: 'after-hours-sampler',
    name: 'After Hours Sampler',
    category: 'sampler',
    homeFeatured: true,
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
    pairingsKeys: ['rye', 'bourbon', 'scotch'],
    formats: [
      { id: 'trio', label: 'Curated Trio (3)', detail: 'One of each house blend', price: 64 },
      {
        id: 'double-trio',
        label: 'Evening Pairings (6)',
        detail: 'Two of each house blend',
        price: 120,
        savingsLabel: 'Save $8',
      },
    ],
    flavorProgression: [
      {
        stage: 'First Pour',
        notes: 'The Clean Getaway · Mild',
        description: 'Open the weekend light with sweet cream, hay, and golden vanilla.',
      },
      {
        stage: 'Main Event',
        notes: 'The Hired Gun · Medium',
        description: 'Step into the balanced house favorite of cedar, almond, and pepper.',
      },
      {
        stage: 'Last Call',
        notes: 'The Enforcer · Full',
        description: 'Settle in late with dark cocoa, espresso roast, and San Andrés depth.',
      },
    ],
  },
  {
    id: 'the-late-set',
    name: 'The Late Set',
    category: 'cigar',
    homeFeatured: false,
    badge: 'SMALL BATCH',
    vitolaLine: 'BELICOSO · 5½ × 54',
    basePrice: 34,
    notes: 'Cinnamon · Espresso · Dried fig',
    body: 'full',
    strengthScore: 3,
    bodyLabel: 'FULL BODY',
    footerMeta: 'LIMITED RELEASE',
    featuredOrder: 5,
    image: '/src/assets/images/cigar_late_set_1797623821927.jpg',
    imageAlt: 'The Late Set box-pressed Belicoso cigar resting on charred oak beside antique brass cufflinks',
    description:
      'A crisp box-pressed Belicoso rolled in small quarterly allocations. Tapered at the head to concentrate aroma, it pairs dark Nicaraguan ligeros with a subtle dried-fig sweetness that lingers long after midnight.',
    smokeTime: '65–80 min',
    wrapper: 'Oscuro Broadleaf Reserve',
    binder: 'Nicaraguan Estelí',
    filler: '4-Year Aged Ligero Blend',
    origin: 'Estelí, Nicaragua',
    pairing: 'Peated Scotch or vintage tawny port',
    pairingsKeys: ['scotch', 'rum'],
    formats: [
      { id: 'single', label: 'Single Stick', detail: 'Individual humidified sleeve', price: 34 },
      {
        id: 'pack-3',
        label: '3-Pack Allocation',
        detail: 'Numbered sleeve of three',
        price: 96,
        savingsLabel: 'Save $6',
      },
      {
        id: 'box-10',
        label: 'Reserve Box (10)',
        detail: 'Charred oak humidor box',
        price: 310,
        savingsLabel: 'Save $30',
      },
    ],
    flavorProgression: [
      {
        stage: 'First Third',
        notes: 'Charred oak · Baking spice',
        description:
          'Focused smoke through the Belicoso cap immediately surfaces warm cinnamon and toasted wood.',
      },
      {
        stage: 'Second Third',
        notes: 'Dried fig · Espresso crema',
        description:
          'Dark fruit sweetness balances dense espresso richness as the burn settles into slow motion.',
      },
      {
        stage: 'Final Third',
        notes: 'Black cherry · Dark pepper',
        description:
          'Deep, unhurried warmth with an enduring cocoa-and-spice finish built for the last record.',
      },
    ],
  },
  {
    id: 'brass-ritual-kit',
    name: 'Brass Ritual Kit',
    category: 'accessory',
    homeFeatured: false,
    badge: 'HARDWARE',
    vitolaLine: 'CUTTER · TORCH · CEDAR SPILLS',
    basePrice: 95,
    notes: 'Brushed brass · Refillable torch · Spanish cedar',
    body: 'none',
    strengthScore: 2,
    bodyLabel: 'HOUSE TOOLS',
    footerMeta: 'PRESENTATION BOX',
    featuredOrder: 6,
    image: '/src/assets/images/accessory_brass_kit_1797623823860.jpg',
    imageAlt: 'Brass Ritual Kit with antique-brass cutter, matte black torch lighter, and cedar spills box',
    description:
      'Every deliberate evening begins before the match strikes. Our trio of desk-worthy tools pairs a weighted antique-brass guillotine cutter (up to 60-ring), a refillable matte-black single-jet torch, and a walnut box of aromatic Spanish cedar spills.',
    smokeTime: 'Built to keep',
    wrapper: 'Weighted Brass & Matte Steel',
    binder: 'Hardwood Storage Case',
    filler: '25 Spanish Cedar Spills Included',
    origin: 'Designed in Chicago',
    pairing: 'Complements every vitola up to 60 ring gauge',
    pairingsKeys: ['rye', 'bourbon', 'scotch', 'rum', 'espresso'],
    formats: [
      { id: 'kit', label: 'Complete 3-Piece Kit', detail: 'Cutter, torch & cedar spills', price: 95 },
      {
        id: 'kit-sampler',
        label: 'Kit + After Hours Trio',
        detail: 'Tools plus all three house cigars',
        price: 148,
        savingsLabel: 'Save $11',
      },
    ],
    flavorProgression: [
      {
        stage: 'The Cut',
        notes: 'Dual-blade stainless steel',
        description: 'Clean surgical slice for ring gauges up to 60 with zero wrapper tearing.',
      },
      {
        stage: 'The Toast',
        notes: 'Single-jet butane flame',
        description: 'Wind-resistant precision flame housed in matte-black anodized aluminum.',
      },
      {
        stage: 'The Light',
        notes: 'Spanish cedar spills',
        description: 'Slow-burning cedar strips impart pure aromatic warmth without butane taint.',
      },
    ],
  },
];

export const FEATURED_HOME_CIGARS = CIGAR_PRODUCTS.filter((p) => p.homeFeatured);

export const RITUAL_STEPS = [
  {
    number: '01',
    label: 'CHOOSE YOUR PACE',
    filter: 'mild' as FilterKey,
    detail:
      'Match the evening before you cut the cap. Reach for golden Connecticut cream when the hour calls for ease, balanced Habano for conversation, or dark San Andrés when you want the night to stay late.',
  },
  {
    number: '02',
    label: 'FIND A GOOD SEAT',
    filter: 'medium' as FilterKey,
    detail:
      'Set the phone face down, pour something you respect, and give yourself an hour without competing screens. The room matters nearly as much as the leaf.',
  },
  {
    number: '03',
    label: 'LEAVE ROOM FOR TIME',
    filter: 'full' as FilterKey,
    detail:
      'Draw slowly—once a minute, never hurried. A cigar kept cool reveals almond, cedar, cocoa, and quiet spice that rushed puffs burn straight past.',
  },
];

export const SEED_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    productId: 'the-hired-gun',
    author: 'Marcus D.',
    city: 'Chicago, IL',
    rating: 5,
    title: 'Razor burn and pure poise',
    body: 'Lit one on the back porch after a long week. Never needed a touch-up, and the almond-and-cedar shift right past the band is dead-on.',
    date: 'Nov 2026',
  },
  {
    id: 'rev-2',
    productId: 'the-hired-gun',
    author: 'Elena R.',
    city: 'Nashville, TN',
    rating: 5,
    title: 'Easy house staple',
    body: 'Picked up a 3-pack alongside a bottle of rye. Balanced from first third to nub—definitely ordering the box of ten next.',
    date: 'Oct 2026',
  },
  {
    id: 'rev-3',
    productId: 'the-enforcer',
    author: 'Devon T.',
    city: 'Atlanta, GA',
    rating: 5,
    title: 'True late-night Maduro',
    body: 'Thick smoke, velvety dark cocoa, and zero bitterness. Pair this with a neat Scotch and clear your schedule for eighty minutes.',
    date: 'Nov 2026',
  },
  {
    id: 'rev-4',
    productId: 'the-clean-getaway',
    author: 'Hannah K.',
    city: 'Milwaukee, WI',
    rating: 5,
    title: 'Smoothest opener in my humidor',
    body: 'Bought this for guests who rarely smoke cigars and ended up keeping the rest for myself. Creamy, bright, and genuinely relaxing.',
    date: 'Sep 2026',
  },
  {
    id: 'rev-5',
    productId: 'after-hours-sampler',
    author: 'Andre M.',
    city: 'Detroit, MI',
    rating: 5,
    title: 'Smartest way to meet the line',
    body: 'Presentation felt like a gift straight out of the shipping box with the humidity pack inside. Three distinct moods, zero filler.',
    date: 'Nov 2026',
  },
  {
    id: 'rev-6',
    productId: 'the-late-set',
    author: 'Julian W.',
    city: 'Chicago, IL',
    rating: 5,
    title: 'Worth every minute',
    body: 'The box-press feels solid in the hand and that dried fig note against espresso is unforgettable. Hope this stays on the roster.',
    date: 'Dec 2026',
  },
  {
    id: 'rev-7',
    productId: 'brass-ritual-kit',
    author: 'Thomas B.',
    city: 'Austin, TX',
    rating: 5,
    title: 'Feels like an heirloom',
    body: 'Heavy brass action on the cutter gives a crisp snap, and lighting with the cedar spills completely changes the opening draw.',
    date: 'Oct 2026',
  },
];

export const PAIRING_OPTIONS = [
  {
    id: 'rye',
    label: 'Small-Batch Rye',
    note: 'Spicy grain meets toasted cedar and black pepper.',
    recommendedId: 'the-hired-gun',
  },
  {
    id: 'scotch',
    label: 'Single Malt Scotch',
    note: 'Peat and oak anchor dark cocoa, fig, and espresso.',
    recommendedId: 'the-enforcer',
  },
  {
    id: 'bourbon',
    label: 'Neat Bourbon',
    note: 'Caramel warmth lifts sweet cream, vanilla, and hay.',
    recommendedId: 'the-clean-getaway',
  },
  {
    id: 'espresso',
    label: 'Dark Espresso',
    note: 'Roast crema sharpens almond, cedar, and cocoa notes.',
    recommendedId: 'the-hired-gun',
  },
  {
    id: 'rum',
    label: 'Aged Dark Rum',
    note: 'Molasses sweetness complements San Andrés Maduro.',
    recommendedId: 'the-late-set',
  },
];

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}
