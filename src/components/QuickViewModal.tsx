import { useEffect, useState } from 'react';
import { Minus, Plus, X, Check } from 'lucide-react';
import { CigarFormatOption, CigarProduct, formatCurrency } from '../data/cigars';
import { BodyMeter, CigarImage } from './BrandMark';

interface QuickViewModalProps {
  product: CigarProduct | null;
  onClose: () => void;
  onAddToBag: (product: CigarProduct, format: CigarFormatOption, quantity: number) => void;
}

export function QuickViewModal({ product, onClose, onAddToBag }: QuickViewModalProps) {
  const [selectedFormatId, setSelectedFormatId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedFormatId(product.formats[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeFormat =
    product.formats.find((f) => f.id === selectedFormatId) ?? product.formats[0];
  const lineTotal = activeFormat.price * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-obsidian border border-hairline-strong shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 flex items-center justify-center w-9 h-9 bg-obsidian/85 border border-hairline-strong text-stone hover:text-brass hover:border-brass transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Column */}
        <div className="relative md:col-span-5 bg-charcoal min-h-[300px] md:min-h-[520px] overflow-hidden">
          <CigarImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-obsidian/85 border border-hairline-strong px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory">
            {product.badge}
          </div>
        </div>

        {/* Right Details Column */}
        <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brass">
              {product.vitolaLine}
            </p>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h2
                id="quick-view-title"
                className="font-editorial text-2xl sm:text-3xl text-ivory tracking-tight"
              >
                {product.name}
              </h2>
              <span className="font-editorial text-xl text-brass tabular-nums shrink-0">
                {formatCurrency(activeFormat.price)}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <BodyMeter score={product.strengthScore} label={product.bodyLabel} />
              <span className="text-[10px] uppercase tracking-[0.16em] text-ash">
                Smoke time: {product.smokeTime}
              </span>
            </div>

            <p className="mt-5 font-editorial text-[14.5px] leading-relaxed text-stone">
              {product.description}
            </p>

            {/* Tasting Notes & Blend Specs */}
            <div className="mt-6 pt-5 border-t border-hairline grid grid-cols-2 gap-x-6 gap-y-3 text-xs">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-ash">Tasting Notes</p>
                <p className="mt-1 font-editorial text-ivory">{product.notes}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-ash">Wrapper</p>
                <p className="mt-1 font-editorial text-ivory">{product.wrapper}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-ash">Binder / Filler</p>
                <p className="mt-1 font-editorial text-stone">
                  {product.binder} · {product.filler}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-ash">Pairing</p>
                <p className="mt-1 font-editorial text-stone">{product.pairing}</p>
              </div>
            </div>

            {/* Format Selector */}
            <div className="mt-6 pt-5 border-t border-hairline">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-ash mb-3">
                Select Format
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {product.formats.map((format) => {
                  const active = format.id === activeFormat.id;
                  return (
                    <button
                      key={format.id}
                      type="button"
                      onClick={() => setSelectedFormatId(format.id)}
                      className={`text-left p-3 border transition-colors cursor-pointer ${
                        active
                          ? 'border-brass bg-[#1c1812]'
                          : 'border-hairline hover:border-hairline-strong bg-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory">
                          {format.label}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 text-brass shrink-0" />}
                      </div>
                      <p className="mt-1 text-[11px] text-ash">{format.detail}</p>
                      <p className="mt-1.5 text-xs font-medium text-brass tabular-nums">
                        {formatCurrency(format.price)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quantity + Add Action */}
          <div className="pt-4 border-t border-hairline space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center justify-between border border-hairline-strong px-2 h-12 sm:w-32 shrink-0">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center text-stone hover:text-brass transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-medium text-ivory tabular-nums">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="w-8 h-8 flex items-center justify-center text-stone hover:text-brass transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, activeFormat, quantity);
                  onClose();
                }}
                className="flex-1 h-12 px-6 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap"
              >
                Add to Bag · <span className="tabular-nums">{formatCurrency(lineTotal)}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                const targetId = product.id;
                onClose();
                window.location.hash = `#/product/${targetId}`;
              }}
              className="w-full text-center text-[10px] font-medium uppercase tracking-[0.18em] text-stone hover:text-brass transition-colors cursor-pointer py-1"
            >
              View Full Blend Details &amp; Reviews →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
