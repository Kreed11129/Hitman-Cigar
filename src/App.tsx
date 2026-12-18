import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  X,
  Check,
} from 'lucide-react';
import {
  CIGAR_PRODUCTS,
  CigarFormatOption,
  CigarProduct,
  FilterKey,
  HERO_IMAGE,
  RITUAL_STEPS,
  SortKey,
  TEMPO_IMAGE,
  formatCurrency,
} from './data/cigars';
import { BodyMeter, BrandMark, CigarImage } from './components/BrandMark';
import { QuickViewModal } from './components/QuickViewModal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { InfoModal, InfoModalType } from './components/InfoModal';

const STORAGE_KEY = 'hitman-cigars-bag-v1';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'ALL CIGARS' },
  { key: 'mild', label: 'MILD' },
  { key: 'medium', label: 'MEDIUM' },
  { key: 'full', label: 'FULL' },
];

export default function App() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [activeProduct, setActiveProduct] = useState<CigarProduct | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = CIGAR_PRODUCTS.filter((item) => {
      if (filter !== 'all') {
        if (item.body !== filter) return false;
      }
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
      case 'featured':
      default:
        sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
        break;
    }
    return sorted;
  }, [filter, searchQuery, sortBy]);

  const handleAddToBag = (
    product: CigarProduct,
    format: CigarFormatOption,
    quantity: number
  ) => {
    const key = `${product.id}__${format.id}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          formatLabel: format.label,
          unitPrice: format.price,
          quantity,
        },
      ];
    });
    setToastMessage(`Added ${quantity} × ${product.name} (${format.label})`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const jumpToCollectionWithFilter = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    setSearchQuery('');
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const clearFilters = () => {
    setFilter('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-obsidian text-ivory flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 h-[76px] bg-obsidian/95 backdrop-blur-md border-b border-hairline">
        <div className="max-w-[1280px] h-full mx-auto px-6 md:px-10 lg:px-12 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="focus-visible:outline-brass whitespace-nowrap shrink-0"
            aria-label="Hitman Cigars home"
          >
            <BrandMark compact />
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 lg:gap-10 text-[10.5px] font-medium uppercase tracking-[0.2em] text-stone"
          >
            <a
              href="#collection"
              className="hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              The Collection
            </a>
            <a
              href="#point-of-view"
              className="hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              Our Point of View
            </a>
            <a
              href="#ritual"
              className="hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              The Ritual
            </a>
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Open shopping bag, ${totalBagCount} items`}
              className="inline-flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-ivory hover:text-brass transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-[15px] h-[15px]" strokeWidth={1.6} />
              <span>BAG</span>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brass text-obsidian text-[10px] font-bold tabular-nums leading-none">
                {totalBagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden w-9 h-9 flex items-center justify-center border border-hairline text-ivory hover:border-brass hover:text-brass transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-obsidian border-b border-hairline px-6 py-4 flex flex-col gap-3">
            <a
              href="#collection"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-stone hover:text-brass border-b border-hairline"
            >
              The Collection
            </a>
            <a
              href="#point-of-view"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-stone hover:text-brass border-b border-hairline"
            >
              Our Point of View
            </a>
            <a
              href="#ritual"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-stone hover:text-brass"
            >
              The Ritual
            </a>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-obsidian min-h-[560px] lg:min-h-[calc(100vh-76px)] lg:max-h-[780px] flex items-center border-b border-hairline">
          {/* Background Hero Photography */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <CigarImage
              src={HERO_IMAGE}
              alt="Lit Hitman Maduro cigar resting in a cut crystal ashtray with rising smoke and glowing ember"
              fallbackLabel="HITMAN CIGARS"
              className="w-full h-full object-cover object-[76%_center]"
            />
            {/* Directional obsidian scrim preserving pure dark canvas under headline */}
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

          {/* Foreground Hero Copy */}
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
                A considered collection of small-batch cigars, made for taking your time. Settle
                in. Let the evening find its rhythm.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 bg-brass hover:bg-brass-hover text-obsidian px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors whitespace-nowrap"
                >
                  <span>SHOP THE COLLECTION</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                </a>

                <a
                  href="#ritual"
                  className="inline-flex items-center gap-2.5 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass hover:border-brass transition-colors whitespace-nowrap"
                >
                  <span>THE STORY BEHIND THE NAME</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>

          {/* Subtle corner HC monogram seal matching reference */}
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
            {/* Section Header */}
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

            {/* Filter / Search / Sort Bar */}
            <div className="mt-10 py-4 border-y border-hairline flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter cigars by body"
              >
                {FILTER_TABS.map((tab) => {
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

            {/* Count Label */}
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.2em] text-ash tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'SELECTION' : 'SELECTIONS'} · MADE FOR YOUR EVENING
            </p>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 py-16 border border-hairline text-center px-6">
                <p className="font-editorial text-xl text-ivory">
                  No blends match that selection.
                </p>
                <p className="mt-2 font-editorial text-sm text-ash">
                  Try clearing your search or switching back to the full collection.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 px-5 py-2.5 border border-brass text-brass hover:bg-brass hover:text-obsidian text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group flex flex-col bg-obsidian border border-hairline/70 hover:border-brass/80 transition-colors duration-200 cursor-pointer"
                    onClick={() => setActiveProduct(product)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProduct(product);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Quick view details for ${product.name}`}
                  >
                    {/* Card Image Frame */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
                      <CigarImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />

                      {/* Single subtle top-left tag matching reference */}
                      <span className="absolute top-3.5 left-3.5 bg-obsidian/80 border border-[#4a4134] px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.16em] text-ivory">
                        {product.badge}
                      </span>

                      {/* Subtle Quick View hover bar matching The Enforcer screenshot */}
                      <div className="absolute inset-x-3.5 bottom-3.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200">
                        <span className="block w-full py-2.5 bg-[#0e0c0a]/92 border border-[#5a4e3b] text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory">
                          QUICK VIEW · DETAILS
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="flex-1 flex flex-col px-3.5 pt-4 pb-4">
                      <p className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-brass">
                        {product.vitolaLine}
                      </p>

                      <div className="mt-1.5 flex items-baseline justify-between gap-3">
                        <h3 className="font-editorial text-[20px] leading-[1.2] text-ivory group-hover:text-brass-hover transition-colors">
                          {product.name}
                        </h3>
                        <span className="font-editorial text-[14.5px] text-brass tabular-nums shrink-0">
                          {formatCurrency(product.basePrice)}
                        </span>
                      </div>

                      <p className="mt-1.5 font-editorial text-[12.5px] text-stone/90">
                        {product.notes}
                      </p>

                      <div className="mt-auto pt-4">
                        <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2">
                          <BodyMeter score={product.strengthScore} label={product.bodyLabel} />
                          <span className="text-[9.5px] font-medium uppercase tracking-[0.13em] text-ash whitespace-nowrap">
                            {product.footerMeta}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 02: Take Your Time */}
        <section
          id="point-of-view"
          className="bg-charcoal border-t border-hairline scroll-mt-[76px]"
        >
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
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-2.5 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass hover:border-brass transition-colors whitespace-nowrap"
                  >
                    <span>FIND YOUR EVENING CIGAR</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </a>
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

            {/* 3-Step Hairline Strip */}
            <div className="mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 border-y border-hairline">
              {RITUAL_STEPS.map((step, idx) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => jumpToCollectionWithFilter(step.filter)}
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
        <section
          id="ritual"
          className="bg-obsidian border-t border-hairline scroll-mt-[76px]"
        >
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
                    Hitman Brooks made his name behind a drum kit: show up prepared, listen
                    closely, and know when to let a moment breathe. Hitman Cigars borrows that
                    point of view for a different kind of after-hours pause.
                  </p>
                  <p>
                    The name is a wink. The invitation is simple: take a breath, settle in, and
                    enjoy the time you set aside.
                  </p>
                </div>

                <div className="mt-9">
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-2.5 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass hover:border-brass transition-colors whitespace-nowrap"
                  >
                    <span>BROWSE THE COLLECTION</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-obsidian border-t border-hairline">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <a href="#top" className="inline-block" aria-label="Hitman Cigars home">
                <BrandMark />
              </a>
              <p className="mt-5 font-editorial text-[14px] leading-[1.68] text-stone max-w-[300px]">
                A considered collection for evenings that deserve to slow down. Chicago spirit.
                After-hours pace.
              </p>
            </div>

            <div className="md:col-span-3 md:col-start-6">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brass">
                EXPLORE
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-stone">
                <li>
                  <a href="#collection" className="hover:text-ivory transition-colors">
                    Shop the collection
                  </a>
                </li>
                <li>
                  <a href="#point-of-view" className="hover:text-ivory transition-colors">
                    Our point of view
                  </a>
                </li>
                <li>
                  <a href="#ritual" className="hover:text-ivory transition-colors">
                    The ritual
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 md:col-start-10">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brass">
                NEED A HAND?
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-stone">
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('contact')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Contact the house
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('age')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Age policy · 21+
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('shipping')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Shipping &amp; returns
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-ash leading-relaxed">
            <p>
              For adults 21+ only. Cigar smoking can cause cancers of the mouth and throat, even if
              you do not inhale. This preview is a storefront prototype; no real orders are
              processed.
            </p>
            <p className="whitespace-nowrap shrink-0">© {new Date().getFullYear()} Hitman Cigars</p>
          </div>
        </div>
      </footer>

      {/* Quick View Modal */}
      <QuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      {/* Footer Info Modals */}
      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />

      {/* Subtle Add-to-Bag Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-charcoal border border-brass/75 px-4 py-3 text-xs text-ivory shadow-2xl"
        >
          <Check className="w-4 h-4 text-brass shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setBagOpen(true);
            }}
            className="ml-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brass hover:text-ivory transition-colors cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
