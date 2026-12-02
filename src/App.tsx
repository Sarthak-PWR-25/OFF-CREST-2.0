import { useState, useCallback, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import {
  PRODUCTS,
  SEED_ORDERS,
  GarmentSize,
  OrderRecord,
  Product,
  ProductCategory,
} from './data/catalog';
import { Header } from './components/Header';
import { SidebarNavPane } from './components/SidebarNavPane';
import { StatsManifestoPane } from './components/StatsManifestoPane';
import { CategoryCarousel } from './components/CategoryCarousel';
import { CampaignSlider } from './components/CampaignSlider';
import { ProductRail } from './components/ProductRail';
import { VideoCampaign } from './components/VideoCampaign';
import { ImmersiveCollections } from './components/ImmersiveCollections';
import { FeaturedProducts } from './components/FeaturedProducts';
import { CollectionSection } from './components/CollectionSection';
import { FashionLookbook } from './components/FashionLookbook';
import { StoryAndDropSection } from './components/StoryAndDropSection';
import { SizingAndSupportSection, SupportTab } from './components/SizingAndSupportSection';
import { NewsletterSection } from './components/NewsletterSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const mainScrollRef = useRef<HTMLElement | null>(null);

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(SEED_ORDERS);
  const [supportTab, setSupportTab] = useState<SupportTab>('matrix');
  const [highlightedOrderNumber, setHighlightedOrderNumber] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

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

  const scrollToSection = useCallback((sectionId: string) => {
    const container = mainScrollRef.current;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    if (sectionId === 'center-top') {
      if (isDesktop && container) {
        container.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    if (isDesktop && container) {
      const containerTop = container.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      container.scrollTo({
        top: container.scrollTop + (targetTop - containerTop),
        behavior: 'smooth',
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleShopCategory = useCallback(
    (category: 'All' | ProductCategory) => {
      setActiveCategory(category);
      scrollToSection('shop');
    },
    [scrollToSection]
  );

  const handleHeaderSearch = useCallback(
    (query: string) => {
      setActiveCategory('All');
      setSearchQuery(query);
      scrollToSection('shop');
    },
    [scrollToSection]
  );

  const handleAddToBag = useCallback(
    (product: Product, size: GarmentSize, quantity = 1) => {
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
          return updated;
        }
        return [...prev, { product, size, quantity }];
      });
      showToast(`Added ${quantity > 1 ? `${quantity}x ` : ''}${product.name} (${size}) to Bag`);
    },
    [showToast]
  );

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
        return next;
      });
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

  const jumpToSupport = useCallback(
    (tab: SupportTab) => {
      setSupportTab(tab);
      scrollToSection('sizing');
    },
    [scrollToSection]
  );

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);
  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalBagSubtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div
      id="top"
      className="min-h-screen lg:h-screen lg:overflow-hidden p-2 bg-[#F4F5F6] text-[#0b0b0c] dark:bg-[#0b0b0c] dark:text-white grid grid-cols-1 lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_290px] lg:grid-rows-[auto_1fr_auto] gap-2 transition-colors duration-200"
    >
      {/* Top Framed Header Pane */}
      <Header
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onSearchSubmit={handleHeaderSearch}
        onSelectCategory={handleShopCategory}
        onJumpToSupport={jumpToSupport}
        onNavigateHome={() => scrollToSection('center-top')}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Left Framed Navigation + Dispatch Pane (Desktop) */}
      <SidebarNavPane
        activeCategory={activeCategory}
        onNavigateSection={scrollToSection}
        onSelectCategory={handleShopCategory}
        onJumpToSupport={jumpToSupport}
      />

      {/* Center Scrollable Storefront Pane */}
      <main
        ref={mainScrollRef}
        id="center-top"
        className="bg-[#FFFFFF] dark:bg-[#141416] border border-black/10 dark:border-white/10 lg:overflow-y-auto no-scrollbar min-w-0"
      >
        <CampaignSlider onShopCollection={handleShopCategory} />

        <CategoryCarousel onSelectCategory={handleShopCategory} />

        <ProductRail
          title="New Arrivals"
          eyebrow="Drop 04 Fresh Silhouettes"
          products={newArrivals.length > 0 ? newArrivals : PRODUCTS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleAddToBag}
          onViewAll={() => handleShopCategory('All')}
        />

        <CollectionSection
          products={PRODUCTS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleAddToBag}
        />

        <VideoCampaign onShopCollection={handleShopCategory} />

        <ImmersiveCollections onShopCollection={handleShopCategory} />

        <FeaturedProducts products={PRODUCTS} onSelectProduct={setSelectedProduct} />

        <FashionLookbook products={PRODUCTS} onSelectProduct={setSelectedProduct} />

        <StoryAndDropSection />

        <SizingAndSupportSection
          activeTab={supportTab}
          onTabChange={setSupportTab}
          products={PRODUCTS}
          orders={orders}
          highlightedOrderNumber={highlightedOrderNumber}
        />

        <NewsletterSection />
      </main>

      {/* Right Framed Manifesto, Stats & Size Matrix Pane (Desktop XL) */}
      <StatsManifestoPane
        cartCount={totalBagCount}
        cartSubtotal={totalBagSubtotal}
        onOpenCart={() => setCartOpen(true)}
        onJumpToSupport={jumpToSupport}
      />

      {/* Bottom Framed Footer Pane */}
      <Footer onJumpToSupport={jumpToSupport} />

      <ProductDetailModal
        product={selectedProduct}
        products={PRODUCTS}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onSelectProduct={setSelectedProduct}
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

      {/* Non-intrusive Add-to-Bag / Wishlist Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 bg-[#FFFFFF] dark:bg-[#141416] border border-[#008F39] dark:border-[#00ff66] font-mono text-xs text-[#0b0b0c] dark:text-white shadow-xl"
        >
          <Check className="w-4 h-4 text-[#008F39] dark:text-[#00ff66] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-2 text-[11px] uppercase tracking-[0.14em] font-bold text-[#008F39] dark:text-[#00ff66] hover:underline cursor-pointer"
          >
            Open Bag
          </button>
        </div>
      )}
    </div>
  );
}
