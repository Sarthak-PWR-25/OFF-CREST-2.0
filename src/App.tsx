import { useState, useCallback } from 'react';
import { Check } from 'lucide-react';
import { PRODUCTS, SEED_ORDERS, GarmentSize, OrderRecord, Product } from './data/catalog';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CollectionSection } from './components/CollectionSection';
import { StoryAndDropSection } from './components/StoryAndDropSection';
import { SizingAndSupportSection, SupportTab } from './components/SizingAndSupportSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], size: 'L', quantity: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(SEED_ORDERS);
  const [supportTab, setSupportTab] = useState<SupportTab>('fit');
  const [highlightedOrderNumber, setHighlightedOrderNumber] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 2600);
  }, []);

  const handleAddToBag = useCallback(
    (product: Product, size: GarmentSize) => {
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
          return updated;
        }
        return [...prev, { product, size, quantity: 1 }];
      });
      showToast(`Added ${product.name} (${size}) to Bag`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((productId: string, size: GarmentSize, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string, size: GarmentSize) => {
    setCartItems((prev) => prev.filter((item) => !(item.product.id === productId && item.size === size)));
  }, []);

  const handleOrderComplete = useCallback((newOrder: OrderRecord) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  }, []);

  const jumpToSupport = useCallback((tab: SupportTab) => {
    setSupportTab(tab);
    const el = document.getElementById('sizing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col">
      <Header cartCount={totalBagCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenFitFinder={() => jumpToSupport('fit')} />

        <CollectionSection
          products={PRODUCTS}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleAddToBag}
          onOpenFitFinder={() => jumpToSupport('fit')}
        />

        <StoryAndDropSection
          products={PRODUCTS}
          onSelectProduct={setSelectedProduct}
        />

        <SizingAndSupportSection
          activeTab={supportTab}
          onTabChange={setSupportTab}
          products={PRODUCTS}
          orders={orders}
          onSelectProduct={setSelectedProduct}
          highlightedOrderNumber={highlightedOrderNumber}
        />
      </main>

      <Footer onJumpToSupport={jumpToSupport} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onOpenFitFinder={() => jumpToSupport('fit')}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderComplete={handleOrderComplete}
        onTrackNewOrder={(orderNum) => {
          setHighlightedOrderNumber(orderNum);
          jumpToSupport('tracker');
        }}
      />

      {/* Non-intrusive Add-to-Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 bg-[#111111] border border-white/20 shadow-2xl text-sm text-[#F5F5F5]"
        >
          <Check className="w-4 h-4 text-[#FF2323] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-2 text-xs font-mono uppercase tracking-wider text-[#FF2323] hover:underline cursor-pointer"
          >
            Open Bag
          </button>
        </div>
      )}
    </div>
  );
}
