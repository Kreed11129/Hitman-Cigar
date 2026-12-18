import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  Star,
  Truck,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import {
  CIGAR_PRODUCTS,
  CigarFormatOption,
  CigarProduct,
  ProductReview,
  formatCurrency,
} from '../data/cigars';
import { navigateTo } from '../lib/router';
import { BodyMeter, CigarImage } from '../components/BrandMark';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  productId: string;
  reviews: ProductReview[];
  onAddReview: (review: Omit<ProductReview, 'id' | 'date'>) => void;
  onAddToBag: (product: CigarProduct, format: CigarFormatOption, quantity: number) => void;
  onQuickView: (product: CigarProduct) => void;
}

export function ProductDetailPage({
  productId,
  reviews,
  onAddReview,
  onAddToBag,
  onQuickView,
}: ProductDetailPageProps) {
  const product = useMemo(
    () => CIGAR_PRODUCTS.find((p) => p.id === productId) ?? null,
    [productId]
  );

  const [selectedFormatId, setSelectedFormatId] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Review form state
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedFormatId(product.formats[0]?.id ?? '');
      setQuantity(1);
      setReviewSubmitted(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-28 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
          Not Found
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase text-ivory">
          Blend Not in Humidor
        </h1>
        <p className="mt-4 font-editorial text-stone">
          That release may have moved or sold through its allocation.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('/shop')}
          className="mt-8 px-6 py-3 bg-brass text-obsidian text-[11px] font-bold uppercase tracking-[0.18em] cursor-pointer hover:bg-brass-hover transition-colors"
        >
          Return to Collection
        </button>
      </div>
    );
  }

  const activeFormat =
    product.formats.find((f) => f.id === selectedFormatId) ?? product.formats[0];
  const lineTotal = activeFormat.price * quantity;
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const avgRating =
    productReviews.length > 0
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
      : 5;

  const relatedProducts = CIGAR_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !body.trim()) return;
    onAddReview({
      productId: product.id,
      author: author.trim(),
      city: city.trim() || 'Chicago, IL',
      rating,
      title: title.trim(),
      body: body.trim(),
    });
    setAuthor('');
    setCity('');
    setRating(5);
    setTitle('');
    setBody('');
    setReviewSubmitted(true);
  };

  return (
    <div className="bg-obsidian">
      {/* Breadcrumb Bar */}
      <div className="border-b border-hairline">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.18em] text-ash">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="hover:text-ivory transition-colors cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => navigateTo('/shop')}
              className="hover:text-ivory transition-colors cursor-pointer"
            >
              The Collection
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-brass">{product.name}</span>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('/shop')}
            className="inline-flex items-center gap-2 text-stone hover:text-brass transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Shop</span>
          </button>
        </div>
      </div>

      {/* Main PDP Split */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Image */}
          <div className="lg:col-span-6 lg:sticky lg:top-[100px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal border border-hairline">
              <CigarImage
                src={product.image}
                alt={product.imageAlt}
                fallbackLabel={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-obsidian/85 border border-hairline-strong px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory">
                {product.badge}
              </span>
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-6">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-brass">
              {product.vitolaLine} · {product.origin}
            </p>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h1 className="font-editorial text-4xl sm:text-[44px] leading-[1.08] text-ivory">
                {product.name}
              </h1>
              <span className="font-editorial text-2xl sm:text-3xl text-brass tabular-nums shrink-0">
                {formatCurrency(activeFormat.price)}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-5 pb-6 border-b border-hairline">
              <BodyMeter score={product.strengthScore} label={product.bodyLabel} />
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-ash">
                <Clock className="w-3.5 h-3.5 text-brass" />
                {product.smokeTime}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-stone tabular-nums">
                <Star className="w-3.5 h-3.5 text-brass fill-brass" />
                {avgRating.toFixed(1)} ({productReviews.length})
              </span>
            </div>

            <p className="mt-6 font-editorial text-[15.5px] leading-[1.75] text-stone">
              {product.description}
            </p>

            <p className="mt-4 text-xs text-ash">
              <span className="uppercase tracking-[0.16em] text-ivory mr-2">Notes:</span>
              <span className="font-editorial text-sm text-brass">{product.notes}</span>
            </p>

            {/* Format Options */}
            <div className="mt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ash mb-3">
                Choose Presentation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.formats.map((format) => {
                  const active = format.id === activeFormat.id;
                  return (
                    <button
                      key={format.id}
                      type="button"
                      onClick={() => setSelectedFormatId(format.id)}
                      className={`text-left p-4 border transition-colors cursor-pointer ${
                        active
                          ? 'border-brass bg-[#19150f]'
                          : 'border-hairline hover:border-hairline-strong bg-charcoal/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory">
                          {format.label}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 text-brass shrink-0 mt-0.5" />}
                      </div>
                      <p className="mt-1 text-[11px] text-ash">{format.detail}</p>
                      <div className="mt-2 flex items-baseline justify-between gap-2">
                        <span className="text-xs font-medium text-brass tabular-nums">
                          {formatCurrency(format.price)}
                        </span>
                        {format.savingsLabel && (
                          <span className="text-[10px] text-stone">{format.savingsLabel}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Qty + CTAs */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex items-center justify-between border border-hairline-strong px-2 h-13 sm:w-36 shrink-0">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center text-stone hover:text-brass cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-medium text-ivory tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="w-9 h-9 flex items-center justify-center text-stone hover:text-brass cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToBag(product, activeFormat, quantity)}
                  className="flex-1 h-13 px-6 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Add to Bag · <span className="tabular-nums">{formatCurrency(lineTotal)}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, activeFormat, quantity);
                  navigateTo('/checkout');
                }}
                className="w-full h-12 border border-hairline-strong hover:border-brass text-ivory hover:text-brass text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Buy Now — Proceed to Checkout
              </button>
            </div>

            {/* Shipping Assurances */}
            <div className="mt-7 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-brass shrink-0" strokeWidth={1.6} />
                <span>Free humidified shipping over $75</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brass shrink-0" strokeWidth={1.6} />
                <span>Adults 21+ signature verification</span>
              </div>
            </div>

            {/* Specification Ledger */}
            <div className="mt-10 pt-8 border-t border-hairline">
              <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-brass mb-4">
                Construction Ledger
              </h2>
              <dl className="divide-y divide-hairline text-sm">
                {[
                  ['Vitola / Format', product.vitolaLine],
                  ['Wrapper', product.wrapper],
                  ['Binder', product.binder],
                  ['Filler', product.filler],
                  ['Origin', product.origin],
                  ['Suggested Pairing', product.pairing],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-ash">{label}</dt>
                    <dd className="font-editorial text-ivory">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Flavor Progression / Ritual Stages */}
      <section className="bg-charcoal border-y border-hairline py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex items-center gap-3.5 mb-3">
            <span className="w-7 h-px bg-brass" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
              {product.category === 'accessory' ? 'THREE STEPS' : 'FLAVOR PROGRESSION'}
            </span>
          </div>
          <h2 className="font-display uppercase text-4xl sm:text-5xl text-ivory leading-[0.9]">
            HOW IT <span className="text-brass">UNFOLDS.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-y border-hairline">
            {product.flavorProgression.map((step, idx) => (
              <div
                key={step.stage}
                className={`py-8 md:px-8 ${
                  idx === 0 ? 'md:pl-0' : 'border-t md:border-t-0 md:border-l border-hairline'
                }`}
              >
                <span className="font-display text-2xl text-brass tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory">
                  {step.stage}
                </h3>
                <p className="mt-2 font-editorial text-sm text-brass">{step.notes}</p>
                <p className="mt-3 font-editorial text-sm leading-relaxed text-stone">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16 lg:py-20 border-b border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="w-7 h-px bg-brass" aria-hidden="true" />
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                HOUSE IMPRESSIONS
              </span>
            </div>
            <h2 className="font-display uppercase text-4xl text-ivory leading-[0.92]">
              NOTES FROM <span className="text-brass">THE CHAIR.</span>
            </h2>

            <div className="mt-8 divide-y divide-hairline">
              {productReviews.length === 0 ? (
                <p className="py-6 font-editorial text-stone">
                  Be the first to leave an impression on {product.name}.
                </p>
              ) : (
                productReviews.map((review) => (
                  <article key={review.id} className="py-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < review.rating ? 'text-brass fill-brass' : 'text-hairline-strong'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10.5px] uppercase tracking-[0.14em] text-ash">
                        {review.date}
                      </span>
                    </div>
                    <h3 className="mt-3 font-editorial text-lg text-ivory">{review.title}</h3>
                    <p className="mt-2 font-editorial text-sm leading-relaxed text-stone">
                      {review.body}
                    </p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-ash">
                      {review.author} · {review.city}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>

          {/* Write a Review Form */}
          <div className="lg:col-span-5">
            <div className="bg-charcoal border border-hairline p-6 sm:p-8">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
                Leave a Note
              </h3>
              <p className="mt-2 font-editorial text-sm text-stone">
                Share how {product.name} burned and what you poured beside it.
              </p>

              {reviewSubmitted && (
                <div className="mt-4 p-3 border border-brass/60 bg-obsidian text-xs text-brass">
                  Impression added to this release. Thank you.
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-ash mr-2">
                    Rating
                  </span>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      aria-label={`Rate ${n} stars`}
                      className="cursor-pointer p-0.5"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          n <= rating ? 'text-brass fill-brass' : 'text-hairline-strong'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Your name"
                    className="h-10 px-3 bg-obsidian border border-hairline focus:border-brass text-xs text-ivory placeholder:text-ash outline-none"
                  />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City, State"
                    className="h-10 px-3 bg-obsidian border border-hairline focus:border-brass text-xs text-ivory placeholder:text-ash outline-none"
                  />
                </div>

                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Headline for your impression"
                  className="w-full h-10 px-3 bg-obsidian border border-hairline focus:border-brass text-xs text-ivory placeholder:text-ash outline-none"
                />

                <textarea
                  rows={3}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Tasting notes, burn line, pairing..."
                  className="w-full p-3 bg-obsidian border border-hairline focus:border-brass text-xs text-ivory placeholder:text-ash outline-none resize-none"
                />

                <button
                  type="submit"
                  className="w-full h-11 border border-brass text-brass hover:bg-brass hover:text-obsidian text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Submit Impression
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16 lg:py-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
              Continue Exploring
            </p>
            <h2 className="mt-2 font-display uppercase text-3xl sm:text-4xl text-ivory">
              COMPLETE THE <span className="text-brass">EVENING.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('/shop')}
            className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-brass hover:text-ivory transition-colors cursor-pointer whitespace-nowrap"
          >
            View All →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onQuickAdd={onAddToBag}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
