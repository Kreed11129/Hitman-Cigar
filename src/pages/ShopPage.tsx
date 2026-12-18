import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Search, ShieldCheck, Truck, Package } from 'lucide-react';
import {
  CIGAR_PRODUCTS,
  CigarFormatOption,
  CigarProduct,
  FilterKey,
  SortKey,
} from '../data/cigars';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialFilter?: string | null;
  onAddToBag: (product: CigarProduct, format: CigarFormatOption, quantity: number) => void;
  onQuickView: (product: CigarProduct) => void;
}

const SHOP_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'ALL RELEASES' },
  { key: 'mild', label: 'MILD' },
  { key: 'medium', label: 'MEDIUM' },
  { key: 'full', label: 'FULL' },
  { key: 'sampler', label: 'SAMPLERS' },
  { key: 'accessory', label: 'ACCESSORIES' },
];

export function ShopPage({ initialFilter, onAddToBag, onQuickView }: ShopPageProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  useEffect(() => {
    if (
      initialFilter &&
      ['all', 'mild', 'medium', 'full', 'sampler', 'accessory'].includes(initialFilter)
    ) {
      setFilter(initialFilter as FilterKey);
    } else {
      setFilter('all');
    }
  }, [initialFilter]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CIGAR_PRODUCTS.filter((item) => {
      if (filter === 'sampler' && item.category !== 'sampler') return false;
      if (filter === 'accessory' && item.category !== 'accessory') return false;
      if (
        (filter === 'mild' || filter === 'medium' || filter === 'full') &&
        item.body !== filter
      ) {
        return false;
      }
      if (query) {
        const haystack =
          `${item.name} ${item.notes} ${item.vitolaLine} ${item.wrapper} ${item.origin} ${item.bodyLabel}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'strength':
        sorted.sort((a, b) => b.strengthScore - a.strengthScore);
        break;
      default:
        sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
        break;
    }
    return sorted;
  }, [filter, searchQuery, sortBy]);

  return (
    <div className="bg-obsidian">
      {/* Editorial Shop Header */}
      <section className="border-b border-hairline bg-charcoal">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <span className="w-7 h-px bg-brass" aria-hidden="true" />
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                  01 · THE COLLECTION
                </span>
              </div>
              <h1 className="font-display uppercase text-[clamp(3rem,6vw,5.25rem)] leading-[0.88] text-ivory">
                SMALL-BATCH <span className="text-brass">LINEUP.</span>
              </h1>
            </div>

            <p className="font-editorial text-[15px] leading-[1.7] text-stone max-w-[400px] lg:pb-2">
              Every blend in the Chicago house humidor—from creamy Connecticut openings to
              box-pressed late-night reserves, curated trios, and weighted brass tools.
            </p>
          </div>

          {/* Assurance Row */}
          <div className="mt-12 pt-7 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-stone">
            <div className="flex items-start gap-3">
              <Truck className="w-4 h-4 text-brass mt-0.5 shrink-0" strokeWidth={1.6} />
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ivory">
                  Complimentary Shipping Over $75
                </p>
                <p className="mt-1 text-ash">Packed sealed with 69% RH humidification.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Package className="w-4 h-4 text-brass mt-0.5 shrink-0" strokeWidth={1.6} />
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ivory">
                  Single Sticks to Cedar Boxes
                </p>
                <p className="mt-1 text-ash">Save up to $30 when reserving a box of ten.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-brass mt-0.5 shrink-0" strokeWidth={1.6} />
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ivory">
                  Adults 21+ Verified Dispatch
                </p>
                <p className="mt-1 text-ash">Ships within two business days from Chicago.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-12 lg:py-16">
        <div className="py-4 border-y border-hairline flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter collection"
          >
            {SHOP_TABS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`h-9 px-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'border-brass text-brass bg-transparent'
                      : 'border-transparent text-ash hover:text-ivory'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <label className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-ash absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blend, wrapper, note..."
                aria-label="Search collection"
                className="h-10 w-full sm:w-60 pl-9 pr-3 bg-transparent border border-hairline focus:border-brass text-xs text-ivory placeholder:text-ash outline-none transition-colors"
              />
            </label>

            <label className="relative flex items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Sort collection"
                className="h-10 w-full sm:w-44 appearance-none pl-3.5 pr-9 bg-obsidian border border-hairline focus:border-brass text-xs text-ivory outline-none cursor-pointer transition-colors"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="strength">Strength: Full to Mild</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-stone absolute right-3 pointer-events-none" />
            </label>
          </div>
        </div>

        <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.2em] text-ash tabular-nums">
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'RELEASE' : 'RELEASES'} · READY TO RESERVE
        </p>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 py-20 border border-hairline text-center px-6">
            <p className="font-editorial text-xl text-ivory">Nothing matches that filter.</p>
            <p className="mt-2 font-editorial text-sm text-ash">
              Clear your search to browse every cigar, sampler, and house accessory.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
                setSortBy('featured');
              }}
              className="mt-6 px-5 py-2.5 border border-brass text-brass hover:bg-brass hover:text-obsidian text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Show All Releases
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickAdd={onAddToBag}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
