import { useEffect, useMemo, useState } from 'react';
import { Check, Menu, ShoppingBag, X } from 'lucide-react';
import {
  CigarFormatOption,
  CigarProduct,
  SEED_REVIEWS,
} from './data/cigars';
import { BagItem, OrderRecord, ProductReview } from './types/store';
import { navigateTo, useHashRoute } from './lib/router';
import { BrandMark } from './components/BrandMark';
import { QuickViewModal } from './components/QuickViewModal';
import { BagDrawer } from './components/BagDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrdersPage } from './pages/OrdersPage';
import { PointOfViewPage } from './pages/PointOfViewPage';
import { RitualPage } from './pages/RitualPage';
import { AgePolicyPage, ContactPage, ShippingPage } from './pages/SupportPages';

const BAG_KEY = 'hitman-cigars-bag-v1';
const ORDERS_KEY = 'hitman-cigars-orders-v1';
const REVIEWS_KEY = 'hitman-cigars-reviews-v1';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return (parsed ?? fallback) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const route = useHashRoute();
  const [quickViewProduct, setQuickViewProduct] = useState<CigarProduct | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [bagItems, setBagItems] = useState<BagItem[]>(() =>
    loadFromStorage<BagItem[]>(BAG_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(ORDERS_KEY, [])
  );
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    loadFromStorage<ProductReview[]>(REVIEWS_KEY, SEED_REVIEWS)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore quota errors
    }
  }, [reviews]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [route.path]);

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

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

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setBagItems([]);
    setToastMessage(`Order ${order.id} reserved.`);
  };

  const handleReorder = (itemsToCopy: BagItem[]) => {
    setBagItems((prev) => {
      const next = [...prev];
      itemsToCopy.forEach((incoming) => {
        const idx = next.findIndex((x) => x.key === incoming.key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + incoming.quantity };
        } else {
          next.push({ ...incoming });
        }
      });
      return next;
    });
    setBagOpen(true);
  };

  const handleAddReview = (incoming: Omit<ProductReview, 'id' | 'date'>) => {
    const dateLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
    const record: ProductReview = {
      ...incoming,
      id: `rev-${Date.now()}`,
      date: dateLabel,
    };
    setReviews((prev) => [record, ...prev]);
  };

  const isCollectionActive = route.path === '/shop' || route.segments[0] === 'product';
  const isPovActive = route.path === '/point-of-view';
  const isRitualActive = route.path === '/ritual';

  const renderPage = () => {
    if (route.path === '/shop') {
      return (
        <ShopPage
          initialFilter={route.query.get('filter')}
          onAddToBag={handleAddToBag}
          onQuickView={setQuickViewProduct}
        />
      );
    }

    if (route.segments[0] === 'product' && route.segments[1]) {
      return (
        <ProductDetailPage
          productId={route.segments[1]}
          reviews={reviews}
          onAddReview={handleAddReview}
          onAddToBag={handleAddToBag}
          onQuickView={setQuickViewProduct}
        />
      );
    }

    if (route.path === '/point-of-view') {
      return <PointOfViewPage onAddToBag={handleAddToBag} />;
    }

    if (route.path === '/ritual') {
      return <RitualPage />;
    }

    if (route.path === '/checkout') {
      return <CheckoutPage items={bagItems} onPlaceOrder={handlePlaceOrder} />;
    }

    if (route.segments[0] === 'order' && route.segments[1]) {
      return <OrderConfirmationPage orderId={route.segments[1]} orders={orders} />;
    }

    if (route.path === '/orders') {
      return <OrdersPage orders={orders} onReorder={handleReorder} />;
    }

    if (route.path === '/contact') {
      return <ContactPage />;
    }

    if (route.path === '/shipping') {
      return <ShippingPage />;
    }

    if (route.path === '/age-policy') {
      return <AgePolicyPage />;
    }

    return (
      <HomePage onAddToBag={handleAddToBag} onQuickView={setQuickViewProduct} />
    );
  };

  return (
    <div className="min-h-screen bg-obsidian text-ivory flex flex-col">
      {/* Sticky Top Bar (Exact 3-Zone Contract) */}
      <header className="sticky top-0 z-40 h-[76px] bg-obsidian/95 backdrop-blur-md border-b border-hairline print:hidden">
        <div className="max-w-[1280px] h-full mx-auto px-6 md:px-10 lg:px-12 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="focus-visible:outline-brass whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Hitman Cigars home"
          >
            <BrandMark compact />
          </button>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 lg:gap-10 text-[10.5px] font-medium uppercase tracking-[0.2em]"
          >
            <button
              type="button"
              onClick={() => navigateTo('/shop')}
              className={`pb-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCollectionActive
                  ? 'text-brass border-brass'
                  : 'text-stone border-transparent hover:text-ivory'
              }`}
            >
              The Collection
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/point-of-view')}
              className={`pb-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isPovActive
                  ? 'text-brass border-brass'
                  : 'text-stone border-transparent hover:text-ivory'
              }`}
            >
              Our Point of View
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/ritual')}
              className={`pb-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isRitualActive
                  ? 'text-brass border-brass'
                  : 'text-stone border-transparent hover:text-ivory'
              }`}
            >
              The Ritual
            </button>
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
          <div className="md:hidden bg-obsidian border-b border-hairline px-6 py-4 flex flex-col gap-1">
            {[
              { label: 'The Collection', path: '/shop' },
              { label: 'Our Point of View', path: '/point-of-view' },
              { label: 'The Ritual', path: '/ritual' },
              { label: 'Order History', path: '/orders' },
              { label: 'Contact the House', path: '/contact' },
            ].map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => navigateTo(link.path)}
                className="text-left py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-stone hover:text-brass border-b border-hairline last:border-b-0 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Routed View */}
      <main className="flex-1">{renderPage()}</main>

      {/* Footer */}
      <footer className="bg-obsidian border-t border-hairline print:hidden">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <button
                type="button"
                onClick={() => navigateTo('/')}
                className="inline-block cursor-pointer"
                aria-label="Hitman Cigars home"
              >
                <BrandMark />
              </button>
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
                  <button
                    type="button"
                    onClick={() => navigateTo('/shop')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Shop the collection
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('/point-of-view')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Our point of view
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('/ritual')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    The ritual
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('/orders')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Order history{orders.length > 0 ? ` (${orders.length})` : ''}
                  </button>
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
                    onClick={() => navigateTo('/contact')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Contact the house
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('/age-policy')}
                    className="hover:text-ivory transition-colors cursor-pointer"
                  >
                    Age policy · 21+
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('/shipping')}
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
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-Over Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-charcoal border border-brass/75 px-4 py-3 text-xs text-ivory shadow-2xl print:hidden"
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
