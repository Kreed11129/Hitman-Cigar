export type BodyLevel = 'mild' | 'medium' | 'full';
export type ProductCategory = 'cigar' | 'sampler' | 'accessory';
export type FilterKey = 'all' | BodyLevel | 'sampler' | 'accessory';
export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'strength';

export interface CigarFormatOption {
  id: string;
  label: string;
  detail: string;
  price: number;
  savingsLabel?: string;
}

export interface FlavorStage {
  stage: string;
  notes: string;
  description: string;
}

export interface CigarProduct {
  id: string;
  name: string;
  category: ProductCategory;
  homeFeatured: boolean;
  badge: string;
  vitolaLine: string;
  basePrice: number;
  notes: string;
  body: BodyLevel | 'mixed' | 'none';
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
  pairingsKeys: string[];
  formats: CigarFormatOption[];
  flavorProgression: FlavorStage[];
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface BagItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  formatLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface ShippingMethod {
  id: string;
  label: string;
  eta: string;
  description: string;
  price: number;
  freeOver?: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: 'Confirmed — Preparing in Humidor' | 'Prototype Preview';
  customer: {
    name: string;
    email: string;
    phone: string;
    street: string;
    apt?: string;
    city: string;
    state: string;
    zip: string;
  };
  shippingMethod: ShippingMethod;
  items: BagItem[];
  promoCode?: string;
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  ageVerifiedDob: string;
}
