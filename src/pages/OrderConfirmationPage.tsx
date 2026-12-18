import { CheckCircle2, Printer, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../data/cigars';
import { OrderRecord } from '../types/store';
import { navigateTo } from '../lib/router';
import { CigarImage } from '../components/BrandMark';

interface OrderConfirmationPageProps {
  orderId: string;
  orders: OrderRecord[];
}

export function OrderConfirmationPage({ orderId, orders }: OrderConfirmationPageProps) {
  const order = orders.find((o) => o.id === orderId) ?? null;

  if (!order) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-28 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
          Order Ledger
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase text-ivory">Receipt Not Found</h1>
        <p className="mt-4 font-editorial text-stone">
          We couldn&apos;t find order <span className="text-brass">{orderId}</span> in this browser
          session.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('/orders')}
          className="mt-8 px-6 py-3 bg-brass text-obsidian text-[11px] font-bold uppercase tracking-[0.18em] cursor-pointer"
        >
          View Order History
        </button>
      </div>
    );
  }

  const placedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-obsidian py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <div className="text-center pb-10 border-b border-hairline">
          <CheckCircle2 className="w-11 h-11 text-brass mx-auto mb-5" strokeWidth={1.4} />
          <p className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-brass">
            Order Confirmed · {order.id}
          </p>
          <h1 className="mt-3 font-display uppercase text-4xl sm:text-6xl text-ivory leading-[0.9]">
            RESERVED IN <span className="text-brass">THE HUMIDOR.</span>
          </h1>
          <p className="mt-4 font-editorial text-[15px] text-stone max-w-md mx-auto">
            Thank you, {order.customer.name}. Your prototype receipt is saved below—no real payment
            was charged and no parcel will ship.
          </p>
        </div>

        {/* Receipt Card */}
        <div className="mt-10 bg-charcoal border border-hairline-strong p-6 sm:p-10 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-hairline text-xs">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-ash">Order Number</p>
              <p className="mt-1 font-editorial text-base text-brass tabular-nums">{order.id}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-ash">Date Placed</p>
              <p className="mt-1 font-editorial text-base text-ivory">{placedDate}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-ash">Dispatch Speed</p>
              <p className="mt-1 font-editorial text-base text-ivory">
                {order.shippingMethod.label}
              </p>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-4">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brass">
              Reserved Items
            </h2>
            {order.items.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-4 pb-4 border-b border-hairline last:border-b-0 last:pb-0"
              >
                <div className="w-16 h-20 bg-obsidian border border-hairline shrink-0 overflow-hidden">
                  <CigarImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-editorial text-base text-ivory">{item.name}</p>
                  <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.14em] text-ash">
                    {item.formatLabel} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-editorial text-sm text-brass tabular-nums">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Address & Totals */}
          <div className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="text-xs leading-relaxed text-stone">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brass mb-2">
                Delivery Destination
              </p>
              <p className="text-ivory">{order.customer.name}</p>
              <p>
                {order.customer.street}
                {order.customer.apt ? `, ${order.customer.apt}` : ''}
              </p>
              <p>
                {order.customer.city}, {order.customer.state} {order.customer.zip}
              </p>
              <p className="mt-2 text-ash">{order.customer.email}</p>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone">
                <span>Subtotal</span>
                <span className="tabular-nums text-ivory">{formatCurrency(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-brass">
                  <span>Courtesy ({order.promoCode})</span>
                  <span className="tabular-nums">−{formatCurrency(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone">
                <span>Shipping</span>
                <span className="tabular-nums text-ivory">
                  {order.shippingCost === 0 ? 'Complimentary' : formatCurrency(order.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-stone">
                <span>Estimated Tax</span>
                <span className="tabular-nums text-ivory">{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-hairline">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory">
                  Total Recorded
                </span>
                <span className="font-editorial text-lg text-brass tabular-nums">
                  {formatCurrency(order.total)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 h-11 border border-hairline-strong hover:border-brass text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Receipt</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('/orders')}
            className="inline-flex items-center gap-2 px-5 h-11 border border-hairline-strong hover:border-brass text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:text-brass transition-colors cursor-pointer"
          >
            <span>Order History</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('/shop')}
            className="inline-flex items-center gap-2 px-6 h-11 bg-brass hover:bg-brass-hover text-obsidian text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
