import { FormEvent, useState } from 'react';
import { ArrowLeft, Check, ShieldCheck, Lock, Tag } from 'lucide-react';
import { SHIPPING_METHODS, formatCurrency } from '../data/cigars';
import { BagItem, OrderRecord } from '../types/store';
import { navigateTo } from '../lib/router';
import { CigarImage } from '../components/BrandMark';

interface CheckoutPageProps {
  items: BagItem[];
  onPlaceOrder: (order: OrderRecord) => void;
}

function isAtLeast21(dobValue: string): boolean {
  if (!dobValue) return false;
  const dob = new Date(dobValue + 'T00:00:00');
  if (Number.isNaN(dob.getTime())) return false;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age >= 21;
}

export function CheckoutPage({ items, onPlaceOrder }: CheckoutPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [apt, setApt] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('IL');
  const [zip, setZip] = useState('');
  const [dob, setDob] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [shippingId, setShippingId] = useState(SHIPPING_METHODS[0].id);

  // Promo code
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Prototype payment UI state
  const [cardLast4Input, setCardLast4Input] = useState('4242');
  const [formError, setFormError] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-28 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
          Checkout
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase text-ivory">
          Your Evening Bag Is Empty
        </h1>
        <p className="mt-4 font-editorial text-stone max-w-md mx-auto">
          Add a single blend, curated trio, or house tool kit before reserving an order.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('/shop')}
          className="mt-8 px-6 py-3.5 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
        >
          Browse the Collection
        </button>
      </div>
    );
  }

  const shippingMethod =
    SHIPPING_METHODS.find((m) => m.id === shippingId) ?? SHIPPING_METHODS[0];
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = appliedPromo === 'HITMAN10' ? subtotal * 0.1 : 0;
  const discountedSubtotal = subtotal - discount;
  const shippingCost =
    shippingMethod.freeOver && discountedSubtotal >= shippingMethod.freeOver
      ? 0
      : shippingMethod.price;
  const tax = discountedSubtotal * 0.0825;
  const total = discountedSubtotal + shippingCost + tax;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'HITMAN10') {
      setAppliedPromo('HITMAN10');
      setPromoError(null);
    } else {
      setAppliedPromo(null);
      setPromoError('Try code HITMAN10 for 10% off your prototype order.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!ageConfirmed) {
      setFormError('Please confirm that you are 21 years of age or older.');
      return;
    }
    if (!isAtLeast21(dob)) {
      setFormError('A valid date of birth confirming age 21+ is required to continue.');
      return;
    }
    if (!name.trim() || !email.trim() || !street.trim() || !city.trim() || !zip.trim()) {
      setFormError('Please complete all required contact and shipping fields.');
      return;
    }

    const orderId = `HC-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: OrderRecord = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: 'Confirmed — Preparing in Humidor',
      customer: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || '—',
        street: street.trim(),
        apt: apt.trim() || undefined,
        city: city.trim(),
        state: stateCode.trim().toUpperCase() || 'IL',
        zip: zip.trim(),
      },
      shippingMethod,
      items: items.map((i) => ({ ...i })),
      promoCode: appliedPromo ?? undefined,
      subtotal,
      discount,
      shippingCost,
      tax,
      total,
      ageVerifiedDob: dob,
    };

    onPlaceOrder(newOrder);
    navigateTo(`/order/${orderId}`);
  };

  return (
    <div className="bg-obsidian">
      <div className="border-b border-hairline bg-charcoal">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigateTo('/shop')}
              className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ash hover:text-brass transition-colors cursor-pointer mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Continue Shopping</span>
            </button>
            <h1 className="font-display uppercase text-4xl sm:text-5xl text-ivory leading-[0.9]">
              HOUSE <span className="text-brass">CHECKOUT.</span>
            </h1>
          </div>
          <p className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-stone">
            <Lock className="w-3.5 h-3.5 text-brass" />
            <span>Prototype Preview · No Real Charge</span>
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        {/* Left Checkout Form */}
        <div className="lg:col-span-7 space-y-10">
          {formError && (
            <div
              role="alert"
              className="p-4 border border-[#a95b3c] bg-[#1e120d] text-xs text-ivory"
            >
              {formError}
            </div>
          )}

          {/* Step 1: Age Verification */}
          <section className="pb-10 border-b border-hairline">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-display text-xl text-brass tabular-nums">01</span>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory">
                Age Verification (21+)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div>
                <label
                  htmlFor="checkout-dob"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Date of Birth *
                </label>
                <input
                  id="checkout-dob"
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory outline-none"
                />
              </div>

              <label className="flex items-start gap-3 p-3 border border-hairline bg-charcoal/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(e) => setAgeConfirmed(e.target.checked)}
                  className="mt-0.5 accent-[#d7b26a] w-4 h-4 shrink-0"
                />
                <span className="text-xs leading-relaxed text-stone">
                  I certify that I am at least 21 years old and eligible to purchase tobacco
                  products.
                </span>
              </label>
            </div>
          </section>

          {/* Step 2: Shipping Details */}
          <section className="pb-10 border-b border-hairline">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-display text-xl text-brass tabular-nums">02</span>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory">
                Contact &amp; Delivery Address
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-name"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Brooks"
                  className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@example.com"
                  className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Phone (Optional)
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(312) 555-0148"
                  className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-street"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Street Address *
                </label>
                <input
                  id="checkout-street"
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="410 N Michigan Ave"
                  className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-apt"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  Suite / Apt (Optional)
                </label>
                <input
                  id="checkout-apt"
                  type="text"
                  value={apt}
                  onChange={(e) => setApt(e.target.value)}
                  placeholder="Suite 4B"
                  className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label
                    htmlFor="checkout-city"
                    className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                  >
                    City *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Chicago"
                    className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-state"
                    className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                  >
                    State
                  </label>
                  <input
                    id="checkout-state"
                    type="text"
                    maxLength={2}
                    value={stateCode}
                    onChange={(e) => setStateCode(e.target.value)}
                    placeholder="IL"
                    className="w-full h-11 px-3 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory uppercase outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-zip"
                  className="block text-[10px] uppercase tracking-[0.16em] text-ash mb-1.5"
                >
                  ZIP Code *
                </label>
                <input
                  id="checkout-zip"
                  type="text"
                  required
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="60611"
                  className="w-full h-11 px-3.5 bg-charcoal border border-hairline focus:border-brass text-sm text-ivory placeholder:text-ash/70 outline-none tabular-nums"
                />
              </div>
            </div>
          </section>

          {/* Step 3: Shipping Speed */}
          <section className="pb-10 border-b border-hairline">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-display text-xl text-brass tabular-nums">03</span>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory">
                Humidified Dispatch
              </h2>
            </div>

            <div className="space-y-3">
              {SHIPPING_METHODS.map((method) => {
                const active = method.id === shippingId;
                const effectivePrice =
                  method.freeOver && discountedSubtotal >= method.freeOver ? 0 : method.price;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setShippingId(method.id)}
                    className={`w-full text-left p-4 border flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                      active
                        ? 'border-brass bg-[#19150f]'
                        : 'border-hairline hover:border-hairline-strong bg-charcoal/40'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          active ? 'border-brass' : 'border-ash'
                        }`}
                      >
                        {active && <span className="w-2 h-2 rounded-full bg-brass" />}
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory">
                          {method.label}{' '}
                          <span className="font-normal text-ash normal-case tracking-normal ml-2">
                            · {method.eta}
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-stone">{method.description}</p>
                      </div>
                    </div>
                    <span className="font-editorial text-sm text-brass tabular-nums shrink-0">
                      {effectivePrice === 0 ? 'Free' : formatCurrency(effectivePrice)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 4: Prototype Payment */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <span className="font-display text-xl text-brass tabular-nums">04</span>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory">
                Payment Preview
              </h2>
            </div>

            <div className="border border-hairline bg-charcoal p-5 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-hairline">
                <span className="text-xs font-medium text-ivory">Prototype Test Card</span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-brass">
                  No Real Charge
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="proto-card"
                    className="block text-[10px] uppercase tracking-[0.14em] text-ash mb-1"
                  >
                    Demo Ending Digits
                  </label>
                  <input
                    id="proto-card"
                    type="text"
                    maxLength={4}
                    value={cardLast4Input}
                    onChange={(e) => setCardLast4Input(e.target.value.replace(/\D/g, ''))}
                    className="w-full h-10 px-3 bg-obsidian border border-hairline focus:border-brass text-sm text-ivory tabular-nums outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-ash mb-1">
                    Exp
                  </label>
                  <div className="h-10 px-3 bg-obsidian border border-hairline flex items-center text-sm text-stone tabular-nums">
                    08 / 29
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-ash leading-relaxed">
                This storefront is an interactive preview. Do not enter real credit card numbers.
                Submitting records your receipt locally inside this browser session.
              </p>
            </div>
          </section>
        </div>

        {/* Right Sticky Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-[100px] bg-charcoal border border-hairline-strong p-6 sm:p-8 space-y-6">
          <div className="flex items-baseline justify-between border-b border-hairline pb-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass">
              Order Summary
            </h2>
            <span className="text-[10.5px] uppercase tracking-[0.14em] text-ash tabular-nums">
              {items.reduce((sum, i) => sum + i.quantity, 0)} items
            </span>
          </div>

          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.key} className="flex items-center gap-3.5">
                <div className="relative w-14 h-16 bg-obsidian border border-hairline shrink-0 overflow-hidden">
                  <CigarImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-editorial text-sm text-ivory truncate">{item.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-ash">
                    {item.formatLabel} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-editorial text-sm text-brass tabular-nums shrink-0">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Promo Code */}
          <div className="pt-4 border-t border-hairline">
            <div className="flex gap-2">
              <label className="relative flex-1 flex items-center">
                <Tag className="w-3.5 h-3.5 text-ash absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try HITMAN10)"
                  aria-label="Promo code"
                  className="w-full h-10 pl-9 pr-3 bg-obsidian border border-hairline focus:border-brass text-xs text-ivory placeholder:text-ash outline-none uppercase"
                />
              </label>
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 h-10 border border-hairline-strong hover:border-brass text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory hover:text-brass transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {appliedPromo && (
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-brass">
                <Check className="w-3.5 h-3.5" />
                <span>Code {appliedPromo} applied — 10% courtesy savings.</span>
              </p>
            )}
            {promoError && <p className="mt-2 text-[11px] text-stone">{promoError}</p>}
          </div>

          {/* Totals */}
          <div className="pt-4 border-t border-hairline space-y-2 text-xs">
            <div className="flex justify-between text-stone">
              <span>Subtotal</span>
              <span className="tabular-nums text-ivory">{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-brass">
                <span>House Courtesy (10%)</span>
                <span className="tabular-nums">−{formatCurrency(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-stone">
              <span>Shipping ({shippingMethod.eta})</span>
              <span className="tabular-nums text-ivory">
                {shippingCost === 0 ? 'Complimentary' : formatCurrency(shippingCost)}
              </span>
            </div>
            <div className="flex justify-between text-stone">
              <span>Estimated Tax (8.25%)</span>
              <span className="tabular-nums text-ivory">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-hairline text-base">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory">
                Order Total
              </span>
              <span className="font-editorial text-xl text-brass tabular-nums">
                {formatCurrency(total)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-13 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            Place Prototype Order · <span className="tabular-nums">{formatCurrency(total)}</span>
          </button>

          <p className="flex items-center justify-center gap-2 text-[10px] text-ash text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-brass shrink-0" />
            <span>Adults 21+ only · Local prototype receipt generated instantly.</span>
          </p>
        </aside>
      </form>
    </div>
  );
}
