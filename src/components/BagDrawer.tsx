import { useEffect } from 'react';
import { Minus, Plus, Trash2, X, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../data/cigars';
import { BagItem } from '../types/store';
import { navigateTo } from '../lib/router';
import { CigarImage } from './BrandMark';

export type { BagItem } from '../types/store';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: BagDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeShippingThreshold = 75;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const shippingCost = subtotal === 0 || remaining === 0 ? 0 : 9;
  const total = subtotal + shippingCost;

  const handleProceedToCheckout = () => {
    onClose();
    navigateTo('/checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-obsidian border-l border-hairline-strong flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
              Your Selection
            </p>
            <h2 className="font-display text-2xl uppercase tracking-[0.02em] text-ivory mt-0.5">
              Evening Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 flex items-center justify-center border border-hairline text-stone hover:text-brass hover:border-brass transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-editorial text-lg text-ivory">Your bag is currently empty.</p>
              <p className="mt-2 font-editorial text-sm text-ash max-w-[260px]">
                Pick a single stick for tonight or reserve the curated three-cigar sampler.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigateTo('/shop');
                }}
                className="mt-7 inline-flex items-center gap-2 pb-1.5 border-b border-brass text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass transition-colors cursor-pointer"
              >
                Browse the Collection
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Shipping note */}
              <div className="pb-4 border-b border-hairline">
                <p className="text-[11px] text-stone">
                  {remaining === 0 ? (
                    <span className="text-brass">
                      Complimentary humidified shipping unlocked.
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <span className="text-brass tabular-nums">{formatCurrency(remaining)}</span>{' '}
                      more for complimentary humidified shipping.
                    </>
                  )}
                </p>
                <div className="mt-2 h-[2px] w-full bg-hairline overflow-hidden">
                  <div
                    className="h-full bg-brass transition-transform duration-300 origin-left"
                    style={{
                      transform: `scaleX(${Math.min(1, subtotal / freeShippingThreshold)})`,
                    }}
                  />
                </div>
              </div>

              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 pb-5 border-b border-hairline last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigateTo(`/product/${item.productId}`);
                    }}
                    className="w-20 h-24 bg-charcoal shrink-0 overflow-hidden border border-hairline hover:border-brass transition-colors cursor-pointer"
                    aria-label={`View ${item.name}`}
                  >
                    <CigarImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            navigateTo(`/product/${item.productId}`);
                          }}
                          className="text-left font-editorial text-[15px] text-ivory hover:text-brass transition-colors leading-snug cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-ash hover:text-ivory transition-colors p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-ash">
                        {item.formatLabel}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-hairline-strong">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onUpdateQty(item.key, -1)}
                          className="w-7 h-7 flex items-center justify-center text-stone hover:text-brass cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs text-ivory tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => onUpdateQty(item.key, 1)}
                          className="w-7 h-7 flex items-center justify-center text-stone hover:text-brass cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-editorial text-sm text-brass tabular-nums">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-hairline bg-charcoal space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone">
                <span>Subtotal</span>
                <span className="tabular-nums text-ivory">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone">
                <span>Humidor Pack Shipping</span>
                <span className="tabular-nums text-ivory">
                  {shippingCost === 0 ? 'Complimentary' : formatCurrency(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-hairline text-sm">
                <span className="uppercase tracking-[0.14em] text-ivory font-medium text-[11px]">
                  Estimated Total
                </span>
                <span className="font-editorial text-base text-brass tabular-nums">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceedToCheckout}
              className="w-full h-12 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
            <p className="text-[10px] text-center text-ash leading-relaxed">
              Adults 21+ only · Storefront preview, no real charge is made.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
