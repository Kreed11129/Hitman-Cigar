import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CIGAR_PRODUCTS,
  CRAFT_CEDAR_IMAGE,
  CigarFormatOption,
  CigarProduct,
  PAIRING_OPTIONS,
  RITUAL_STEPS,
  TEMPO_IMAGE,
  formatCurrency,
} from '../data/cigars';
import { navigateTo } from '../lib/router';
import { BodyMeter, CigarImage } from '../components/BrandMark';

interface PointOfViewPageProps {
  onAddToBag: (product: CigarProduct, format: CigarFormatOption, quantity: number) => void;
}

export function PointOfViewPage({ onAddToBag }: PointOfViewPageProps) {
  const [selectedPairingId, setSelectedPairingId] = useState(PAIRING_OPTIONS[0].id);

  const activePairing =
    PAIRING_OPTIONS.find((p) => p.id === selectedPairingId) ?? PAIRING_OPTIONS[0];
  const recommendedProduct =
    CIGAR_PRODUCTS.find((p) => p.id === activePairing.recommendedId) ?? CIGAR_PRODUCTS[0];

  return (
    <div className="bg-obsidian">
      {/* Editorial Hero */}
      <section className="bg-charcoal border-b border-hairline">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-7 h-px bg-brass" aria-hidden="true" />
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                02 · OUR POINT OF VIEW
              </span>
            </div>
            <h1 className="font-display uppercase text-[clamp(3rem,5.8vw,5rem)] leading-[0.88] text-ivory">
              <span className="block">GOOD NIGHTS</span>
              <span className="block">HAVE THEIR OWN</span>
              <span className="block text-brass">TEMPO.</span>
            </h1>
            <p className="mt-7 font-editorial text-[15.5px] leading-[1.75] text-stone max-w-[440px]">
              We don&apos;t believe in chasing every trend or overcrowding a humidor. Every leaf in
              the Hitman lineup is aged in Spanish cedar, blended for effortless balance, and rolled
              so you can stop checking the clock.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-obsidian border border-hairline">
              <CigarImage
                src={CRAFT_CEDAR_IMAGE}
                alt="Hand-rolled cigars resting in aged Spanish cedar humidor trays"
                fallbackLabel="SPANISH CEDAR"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Expanded 3-Step Philosophy */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-20 lg:py-24 border-b border-hairline">
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-hairline">
          {RITUAL_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className={`py-10 md:px-8 flex flex-col justify-between ${
                idx === 0 ? 'md:pl-0' : 'border-t md:border-t-0 md:border-l border-hairline'
              }`}
            >
              <div>
                <span className="font-display text-4xl text-brass tabular-nums">{step.number}</span>
                <h2 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory">
                  {step.label}
                </h2>
                <p className="mt-4 font-editorial text-[15px] leading-[1.72] text-stone">
                  {step.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo(`/shop?filter=${step.filter}`)}
                className="mt-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass hover:text-ivory transition-colors cursor-pointer self-start"
              >
                <span>Shop {step.filter}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Pairing Finder */}
      <section className="bg-charcoal border-b border-hairline py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="w-7 h-px bg-brass" aria-hidden="true" />
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                EVENING PAIRING GUIDE
              </span>
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl text-ivory leading-[0.9]">
              START WITH <span className="text-brass">THE POUR.</span>
            </h2>
            <p className="mt-4 font-editorial text-[15px] text-stone">
              Choose what is in your glass and we&apos;ll point you to the blend built to meet it.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Choose drink pairing">
            {PAIRING_OPTIONS.map((option) => {
              const active = option.id === activePairing.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPairingId(option.id)}
                  className={`px-4 h-10 border text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-brass bg-brass text-obsidian'
                      : 'border-hairline-strong text-stone hover:border-brass hover:text-ivory'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Recommended Blend Card */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 border border-hairline-strong bg-obsidian overflow-hidden">
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[340px] bg-charcoal overflow-hidden">
              <CigarImage
                src={recommendedProduct.image}
                alt={recommendedProduct.imageAlt}
                fallbackLabel={recommendedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brass">
                Paired with {activePairing.label}
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl text-ivory">
                {recommendedProduct.name}
              </h3>
              <p className="mt-2 text-xs text-stone">{recommendedProduct.vitolaLine}</p>
              <div className="mt-4">
                <BodyMeter
                  score={recommendedProduct.strengthScore}
                  label={recommendedProduct.bodyLabel}
                />
              </div>
              <p className="mt-5 font-editorial text-[15px] leading-relaxed text-stone max-w-lg">
                {activePairing.note} {recommendedProduct.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onAddToBag(recommendedProduct, recommendedProduct.formats[0], 1)}
                  className="px-6 h-12 bg-brass hover:bg-brass-hover text-obsidian text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Add {recommendedProduct.formats[0].label} ·{' '}
                  <span className="tabular-nums">
                    {formatCurrency(recommendedProduct.basePrice)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo(`/product/${recommendedProduct.id}`)}
                  className="inline-flex items-center gap-2 pb-1.5 border-b border-brass/70 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass transition-colors cursor-pointer"
                >
                  <span>Full Blend Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Close */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 aspect-square overflow-hidden bg-charcoal">
          <CigarImage
            src={TEMPO_IMAGE}
            alt="Glowing Hitman cigar in crystal ashtray"
            fallbackLabel="AFTER HOURS"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
            Small-Batch Promise
          </p>
          <h2 className="mt-3 font-display uppercase text-4xl sm:text-5xl text-ivory leading-[0.9]">
            RESTED BEFORE <span className="text-brass">DISPATCH.</span>
          </h2>
          <p className="mt-5 font-editorial text-[15.5px] leading-[1.75] text-stone max-w-xl">
            Every blend rests in climate-controlled Spanish cedar rooms at 69% relative humidity and
            leaves our Chicago house sealed to keep the wrapper supple from the first cut to the
            last ember.
          </p>
          <button
            type="button"
            onClick={() => navigateTo('/shop')}
            className="mt-8 inline-flex items-center gap-2.5 bg-brass hover:bg-brass-hover text-obsidian px-6 h-12 text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            <span>Explore the Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
