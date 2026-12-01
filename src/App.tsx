import { useState, useCallback, useEffect } from 'react';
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
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], size: 'L', quantity: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(SEED_ORDERS);
  const [supportTab, setSupportTab] = useState<SupportTab>('matrix');
  const [highlightedOrderNumber, setHighlightedOrderNumber] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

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
      showToast(`Added ${product.name} (${size}) to Cart`);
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
    <div className="min-h-screen bg-[#F5F5F5] text-[#080808] dark:bg-[#080808] dark:text-[#F5F5F5] flex flex-col transition-colors duration-200">
      <Header
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <HeroSection />

        <CollectionSection
          products={PRODUCTS}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleAddToBag}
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
          highlightedOrderNumber={highlightedOrderNumber}
        />
      </main>

      <Footer onJumpToSupport={jumpToSupport} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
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

      {/* Non-intrusive Add-to-Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 bg-[#FFFFFF] dark:bg-[#111111] border border-black/20 dark:border-white/20 text-sm text-[#080808] dark:text-[#F5F5F5]"
        >
          <Check className="w-4 h-4 text-[#FF2323] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-2 text-xs font-mono uppercase tracking-wider text-[#FF2323] hover:underline cursor-pointer"
          >
            Open Cart
          </button>
        </div>
      )}
    </div>
  );
}
