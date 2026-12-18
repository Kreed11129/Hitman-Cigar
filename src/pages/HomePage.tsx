import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Search } from 'lucide-react';
import {
  CigarFormatOption,
  CigarProduct,
  FEATURED_HOME_CIGARS,
  FilterKey,
  HERO_IMAGE,
  RITUAL_STEPS,
  SortKey,
  TEMPO_IMAGE,
} from '../data/cigars';
import { navigateTo } from '../lib/router';
import { CigarImage } from '../components/BrandMark';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  onAddToBag: (product: CigarProduct, format: CigarFormatOption, quantity: number) => void;
  onQuickView: (product: CigarProduct) => void;
}

const HOME_FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'ALL CIGARS' },
  { key: 'mild', label: 'MILD' },
  { key: 'medium', label: 'MEDIUM' },
  { key: 'full', label: 'FULL' },
];

export function HomePage({ onAddToBag, onQuickView }: HomePageProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = FEATURED_HOME_CIGARS.filter((item) => {
      if (filter !== 'all' && item.body !== filter) return false;
      if (query) {
        const haystack =
          `${item.name} ${item.notes} ${item.vitolaLine} ${item.wrapper} ${item.bodyLabel}`.toLowerCase();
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
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-obsidian min-h-[560px] lg:min-h-[calc(100vh-76px)] lg:max-h-[780px] flex items-center border-b border-hairline">
        <div className="absolute inset-0 pointer-events-none select-none">
          <CigarImage
            src={HERO_IMAGE}
            alt="Lit Hitman Maduro cigar resting in a cut crystal ashtray with rising smoke and glowing ember"
            fallbackLabel="HITMAN CIGARS"
            className="w-full h-full object-cover object-[76%_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #0b0a08 0%, rgba(11,10,8,0.96) 28%, rgba(11,10,8,0.72) 48%, rgba(11,10,8,0.18) 72%, rgba(11,10,8,0.12) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28"
            style={{
              background: 'linear-gradient(180deg, rgba(11,10,8,0) 0%, #0b0a08 100%)',
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-20 lg:py-24">
          <div className="max-w-[540px]">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="w-7 h-px bg-brass" aria-hidden="true" />
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-brass">
                HITMAN CIGARS · CHICAGO
              </span>
            </div>

            <h1 className="font-display uppercase text-ivory text-[clamp(3.75rem,8.4vw,6.85rem)] leading-[0.87] tracking-[-0.005em]">
              <span className="block">MAKE ROOM</span>
              <span className="block">FOR THE</span>
              <span className="block text-brass">RITUAL.</span>
            </h1>

            <p className="mt-7 font-editorial text-[15px] sm:text-[15.5px] leading-[1.68] text-stone max-w-[335px]">
              A considered collection of small-batch cigars, made for taking your time. Settle in.
              Let the evening find its rhythm.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <button
                type="button"
                onClick={() => navigateTo('/shop')}
                className="inline-flex items-center gap-2.5 bg-brass hover:bg-brass-hover text-obsidian px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>SHOP THE COLLECTION</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={() => navigateTo('/ritual')}
                className="inline-flex items-center gap-2.5 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass hover:border-brass transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>THE STORY BEHIND THE NAME</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 absolute bottom-5 right-8 z-10 pointer-events-none select-none opacity-80">
          <span className="w-10 h-10 rounded-full border border-brass/45 flex items-center justify-center font-display text-[13px] tracking-[0.06em] text-brass">
            HC
          </span>
          <span className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-stone/80">
            SLOW DOWN.
          </span>
        </div>
      </section>

      {/* Section 01: The Collection */}
      <section id="collection" className="bg-obsidian py-20 lg:py-24 scroll-mt-[76px]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3.5 mb-3">
                <span className="w-7 h-px bg-brass" aria-hidden="true" />
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                  01 · THE COLLECTION
                </span>
              </div>
              <h2 className="font-display uppercase text-[clamp(2.75rem,5.2vw,4.35rem)] leading-[0.9] text-ivory">
                MEET YOUR <span className="text-brass">MATCH.</span>
              </h2>
            </div>

            <p className="font-editorial text-[14.5px] leading-[1.65] text-stone max-w-[330px] lg:pb-2">
              Pick your pace. Explore a few house favorites, each with its own character and a
              reason to linger.
            </p>
          </div>

          <div className="mt-10 py-4 border-y border-hairline flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter cigars by body"
            >
              {HOME_FILTER_TABS.map((tab) => {
                const isActive = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.key)}
                    className={`h-9 px-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap border ${
                      isActive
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
                  placeholder="Find a blend"
                  aria-label="Search cigars"
                  className="h-10 w-full sm:w-52 pl-9 pr-3 bg-transparent border border-hairline focus:border-brass text-xs text-ivory placeholder:text-ash outline-none transition-colors"
                />
              </label>

              <label className="relative flex items-center">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort cigars"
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ash tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'SELECTION' : 'SELECTIONS'} · MADE FOR YOUR EVENING
            </p>
            <button
              type="button"
              onClick={() => navigateTo('/shop')}
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass hover:text-ivory transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>VIEW FULL CATALOG (6)</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-10 py-16 border border-hairline text-center px-6">
              <p className="font-editorial text-xl text-ivory">No blends match that selection.</p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                  setSortBy('featured');
                }}
                className="mt-6 px-5 py-2.5 border border-brass text-brass hover:bg-brass hover:text-obsidian text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
        </div>
      </section>

      {/* Section 02: Take Your Time */}
      <section id="point-of-view" className="bg-charcoal border-t border-hairline">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 pt-20 lg:pt-24 pb-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3.5 mb-4">
                <span className="w-7 h-px bg-brass" aria-hidden="true" />
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                  02 · TAKE YOUR TIME
                </span>
              </div>

              <h2 className="font-display uppercase text-[clamp(2.9rem,5.4vw,4.6rem)] leading-[0.89] text-ivory">
                <span className="block">A GOOD NIGHT</span>
                <span className="block">HAS ITS OWN</span>
                <span className="block text-brass">TEMPO.</span>
              </h2>

              <p className="mt-7 font-editorial text-[15px] leading-[1.72] text-stone max-w-[395px]">
                Good things don&apos;t need to be rushed. Pick the blend that suits the evening,
                find a comfortable chair, and give the moment the space it deserves.
              </p>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => navigateTo('/point-of-view')}
                  className="inline-flex items-center gap-2.5 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass hover:border-brass transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>FIND YOUR EVENING CIGAR</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-square w-full max-w-[540px] lg:ml-auto overflow-hidden bg-obsidian">
                <CigarImage
                  src={TEMPO_IMAGE}
                  alt="Lit Hitman Maduro cigar glowing inside a cut crystal ashtray on a dark wooden table"
                  fallbackLabel="AFTER HOURS"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 border-y border-hairline">
            {RITUAL_STEPS.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                onClick={() => navigateTo(`/shop?filter=${step.filter}`)}
                className={`group text-left py-7 sm:py-8 px-1 sm:px-7 transition-colors hover:bg-obsidian/45 cursor-pointer ${
                  idx > 0 ? 'border-t sm:border-t-0 sm:border-l border-hairline' : 'sm:pl-0'
                }`}
              >
                <span className="block font-display text-[26px] leading-none text-brass tabular-nums">
                  {step.number}
                </span>
                <span className="mt-3 block text-[10.5px] font-medium uppercase tracking-[0.2em] text-stone group-hover:text-ivory transition-colors">
                  {step.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: Behind the Alias */}
      <section id="ritual" className="bg-obsidian border-t border-hairline">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5 lg:pt-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                03 · BEHIND THE ALIAS
              </span>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display uppercase text-[clamp(2.9rem,5.2vw,4.5rem)] leading-[0.89] text-ivory">
                <span className="block">NOT A RUSH.</span>
                <span className="block text-brass">A RITUAL.</span>
              </h2>

              <div className="mt-7 space-y-5 font-editorial text-[15.5px] leading-[1.72] text-stone max-w-[515px]">
                <p>
                  Hitman Brooks made his name behind a drum kit: show up prepared, listen closely,
                  and know when to let a moment breathe. Hitman Cigars borrows that point of view
                  for a different kind of after-hours pause.
                </p>
                <p>
                  The name is a wink. The invitation is simple: take a breath, settle in, and enjoy
                  the time you set aside.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-8">
                <button
                  type="button"
                  onClick={() => navigateTo('/ritual')}
                  className="inline-flex items-center gap-2.5 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass hover:border-brass transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>READ THE FULL STORY</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/shop')}
                  className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-ash hover:text-ivory transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>BROWSE THE COLLECTION</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
