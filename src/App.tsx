import React, { useState, useCallback, useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PRODUCTS,
  GarmentSize,
  Product,
  ProductCategory,
} from './data/catalog';
import { Header } from './components/Header';
import { CampaignSlider } from './components/CampaignSlider';
import { CategoryCarousel } from './components/CategoryCarousel';
import { ProductRail } from './components/ProductRail';
import { VideoCampaign } from './components/VideoCampaign';
import { ImmersiveCollections } from './components/ImmersiveCollections';
import { FeaturedProducts } from './components/FeaturedProducts';
import { CollectionSection } from './components/CollectionSection';
import { FashionLookbook } from './components/FashionLookbook';
import { SizingAndSupportSection } from './components/SizingAndSupportSection';
import { NewsletterSection } from './components/NewsletterSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const themeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback(
    (_event?: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as DocumentWithViewTransition;

      if (prefersReducedMotion || typeof doc.startViewTransition !== 'function') {
        if (!prefersReducedMotion) {
          document.documentElement.classList.add('theme-transitioning');
          if (themeTimerRef.current) window.clearTimeout(themeTimerRef.current);
          themeTimerRef.current = window.setTimeout(() => {
            document.documentElement.classList.remove('theme-transitioning');
          }, 640);
        }
        setTheme(nextTheme);
        return;
      }

      doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        document.documentElement.classList.toggle('dark', nextTheme === 'dark');
      });
    },
    [theme]
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 2600);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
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

  const handleOrderComplete = useCallback(() => {
    setCartItems([]);
  }, []);

  const jumpToSupport = useCallback(() => {
    scrollToSection('support');
  }, [scrollToSection]);

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);
  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#F6F5F0] text-[#0E0E10] dark:bg-[#0E0E10] dark:text-[#F6F5F0] flex flex-col transition-colors duration-200"
    >
      <Header
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onSearchSubmit={handleHeaderSearch}
        onSelectCategory={handleShopCategory}
        onJumpToSupport={jumpToSupport}
        onNavigateHome={() => scrollToSection('top')}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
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

        <VideoCampaign onShopCollection={handleShopCategory} />

        <ImmersiveCollections onShopCollection={handleShopCategory} />

        <FeaturedProducts products={PRODUCTS} onSelectProduct={setSelectedProduct} />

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

        <FashionLookbook products={PRODUCTS} onSelectProduct={setSelectedProduct} />

        <SizingAndSupportSection />

        <NewsletterSection />
      </main>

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
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)', scale: 0.96 }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
            exit={{ opacity: 0, y: 10, filter: 'blur(8px)', scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="coloros-panel fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-[22px] text-sm text-[#0E0E10] dark:text-[#F6F5F0]"
          >
            <Check className="w-4 h-4 text-[#FF4D00] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="btn-interactive coloros-btn-primary ml-1 px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.12em] font-bold cursor-pointer"
            >
              Open Bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
