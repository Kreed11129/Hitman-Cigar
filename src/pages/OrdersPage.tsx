import { ArrowRight, RotateCcw } from 'lucide-react';
import { formatCurrency } from '../data/cigars';
import { BagItem, OrderRecord } from '../types/store';
import { navigateTo } from '../lib/router';

interface OrdersPageProps {
  orders: OrderRecord[];
  onReorder: (items: BagItem[]) => void;
}

export function OrdersPage({ orders, onReorder }: OrdersPageProps) {
  return (
    <div className="bg-obsidian min-h-[70vh]">
      <section className="border-b border-hairline bg-charcoal">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16">
          <div className="flex items-center gap-3.5 mb-3">
            <span className="w-7 h-px bg-brass" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
              Your Humidor Ledger
            </span>
          </div>
          <h1 className="font-display uppercase text-5xl sm:text-6xl text-ivory leading-[0.9]">
            ORDER <span className="text-brass">HISTORY.</span>
          </h1>
          <p className="mt-4 font-editorial text-sm text-stone max-w-md">
            Prototype orders recorded during your visits are stored privately in this browser.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-14">
        {orders.length === 0 ? (
          <div className="py-20 border border-hairline text-center px-6">
            <p className="font-editorial text-xl text-ivory">No orders recorded yet.</p>
            <p className="mt-2 font-editorial text-sm text-ash">
              Place a prototype order at checkout to review your receipt here.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('/shop')}
              className="mt-7 px-6 py-3 bg-brass hover:bg-brass-hover text-obsidian text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Browse the Collection
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-hairline bg-charcoal/50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-xl text-brass tabular-nums">
                      {order.id}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-stone">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-ash">
                      · {order.status}
                    </span>
                  </div>
                  <p className="font-editorial text-sm text-ivory">
                    {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                  </p>
                  <p className="text-xs text-ash">
                    Ship to {order.customer.city}, {order.customer.state} · Total{' '}
                    <span className="text-brass tabular-nums">
                      {formatCurrency(order.total)}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onReorder(order.items)}
                    className="inline-flex items-center gap-2 px-4 h-10 border border-hairline-strong hover:border-brass text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory hover:text-brass transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reorder</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo(`/order/${order.id}`)}
                    className="inline-flex items-center gap-2 px-4 h-10 bg-brass hover:bg-brass-hover text-obsidian text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    <span>View Receipt</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
