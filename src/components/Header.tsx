import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Search, X, Sun, Moon, ChevronDown, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CATEGORY_SHOWCASES, ProductCategory } from '../data/catalog';
import { LazyImage } from './LazyImage';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onSearchSubmit: (query: string) => void;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  onJumpToSupport: () => void;
  onNavigateHome: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: (event?: React.MouseEvent<HTMLButtonElement>) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onSearchSubmit,
  onSelectCategory,
  onJumpToSupport,
  onNavigateHome,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(true);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isLight = theme === 'light';

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCategoriesOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchInput);
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F5F0]/75 dark:bg-[#0E0E10]/75 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08] transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="font-display font-extrabold text-3xl tracking-[0.06em] uppercase text-[#0E0E10] dark:text-[#F6F5F0] hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors whitespace-nowrap shrink-0"
        >
          OFF CREST
        </a>

        {/* Zone 2: Smooth Minimal Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={onNavigateHome}
            className="btn-interactive px-3.5 py-2 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="btn-interactive px-3.5 py-2 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0 cursor-pointer"
          >
            All Drops
          </button>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              aria-haspopup="menu"
              className={`btn-interactive inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                categoriesOpen
                  ? 'coloros-btn-surface text-[#D93800] dark:text-[#FF4D00] border-[#FF4D00]/40'
                  : 'text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
              }`}
            >
              <span>Categories</span>
              <motion.span
                animate={{
                  rotate: categoriesOpen ? 180 : 0,
                  scale: categoriesOpen ? 1.08 : 1,
                }}
                transition={{ type: 'spring', stiffness: 440, damping: 24 }}
                className={`inline-flex items-center justify-center w-5 h-5 rounded-full transition-colors ${
                  categoriesOpen
                    ? 'bg-[#FF4D00] text-[#0E0E10]'
                    : 'bg-black/[0.06] dark:bg-white/[0.08] text-current'
                }`}
              >
                <ChevronDown className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
              </motion.span>
            </button>

            <AnimatePresence>
              {categoriesOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 12, scale: 0.94, filter: 'blur(12px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: 8, scale: 0.95, filter: 'blur(8px)' }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30, mass: 0.85 }}
                  className="coloros-panel absolute left-0 top-full mt-2 w-68 rounded-[24px] p-2 z-50 origin-top-left"
                >
                  {CATEGORY_SHOWCASES.map((cat, idx) => (
                    <motion.button
                      key={cat.id}
                      type="button"
                      role="menuitem"
                      initial={{ opacity: 0, x: -8, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      transition={{ delay: idx * 0.035, duration: 0.2 }}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        setCategoriesOpen(false);
                      }}
                      className="group w-full px-3 py-2.5 rounded-[16px] text-left text-xs uppercase tracking-[0.1em] text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-[#FF4D00]/12 dark:hover:bg-[#FF4D00]/18 hover:text-[#D93800] dark:hover:text-[#FF4D00] flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-[10px] overflow-hidden bg-[#17171A] shrink-0 border border-black/[0.06] dark:border-white/[0.1]">
                          <LazyImage
                            src={cat.image}
                            alt=""
                            className="group-hover:scale-110"
                          />
                        </span>
                        <span className="truncate font-semibold">{cat.title}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-mono text-[11px] text-[#575652] dark:text-[#A8A7A1] tabular-nums">
                          {cat.count}
                        </span>
                        <ArrowRight
                          className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#FF4D00] transition-all duration-200"
                          aria-hidden="true"
                        />
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onJumpToSupport}
            className="btn-interactive px-3.5 py-2 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Client Care
          </button>
        </nav>

        {/* Zone 3: ColorOS Search + Theme Slider + Shopping Bag + Animated Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            className={`btn-interactive coloros-btn-surface p-2.5 rounded-full text-[#0E0E10] dark:text-[#F6F5F0] cursor-pointer ${
              searchOpen ? 'border-[#FF4D00]/60 text-[#FF4D00] ring-2 ring-[#FF4D00]/20' : ''
            }`}
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isLight}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            onClick={(e) => onToggleTheme(e)}
            className="coloros-btn-surface relative inline-flex items-center w-12 h-7 p-0.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
          >
            <span
              className={`z-10 ml-1 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                !isLight ? 'rotate-0 scale-100' : '-rotate-45 scale-85'
              }`}
            >
              <Moon
                className={`w-3 h-3 transition-colors duration-500 ${!isLight ? 'text-[#0E0E10]' : 'text-[#575652]'}`}
                aria-hidden="true"
              />
            </span>
            <span
              className={`z-10 ml-auto mr-1 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isLight ? 'rotate-0 scale-100' : 'rotate-45 scale-85'
              }`}
            >
              <Sun
                className={`w-3 h-3 transition-colors duration-500 ${isLight ? 'text-[#F6F5F0]' : 'text-[#A8A7A1]'}`}
                aria-hidden="true"
              />
            </span>
            <span
              aria-hidden="true"
              className={`absolute top-0.5 left-0.5 w-[22px] h-[22px] rounded-full shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isLight ? 'translate-x-[20px] bg-[#0E0E10]' : 'translate-x-0 bg-[#FF4D00]'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="btn-interactive coloros-btn-primary inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#0E0E10] text-[#FF4D00] text-[10px] leading-none tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Animated ColorOS Menu Trigger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden btn-interactive coloros-btn-surface w-10 h-10 rounded-[14px] flex items-center justify-center text-[#0E0E10] dark:text-[#F6F5F0] cursor-pointer ${
              mobileMenuOpen ? 'border-[#FF4D00]/60 ring-2 ring-[#FF4D00]/25' : ''
            }`}
          >
            <div className="w-4 h-3.5 relative flex flex-col justify-between items-center" aria-hidden="true">
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="block w-4 h-[2px] rounded-full bg-current origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.16 }}
                className="block w-3 h-[2px] rounded-full bg-[#FF4D00] self-end"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="block w-4 h-[2px] rounded-full bg-current origin-center"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Inline Search Drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(8px)' }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="border-t border-black/[0.06] dark:border-white/[0.08] bg-[#ECEAE2]/85 dark:bg-[#141417]/88 backdrop-blur-2xl px-5 lg:px-10 py-3.5"
          >
            <form onSubmit={handleSearch} className="max-w-[1440px] mx-auto flex items-center gap-3">
              <Search className="w-4 h-4 text-[#D93800] dark:text-[#FF4D00] shrink-0" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search oversized tees, hoodies, pit jackets, cargos..."
                aria-label="Search OFF CREST catalogue"
                className="flex-1 px-4 py-2.5 rounded-full bg-[#FFFFFF]/80 dark:bg-[#1C1C20]/80 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] text-sm text-[#0E0E10] dark:text-[#F6F5F0] placeholder:text-[#575652] dark:placeholder:text-[#A8A7A1] focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/40"
              />
              <button
                type="submit"
                className="btn-interactive coloros-btn-primary px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-bold cursor-pointer"
              >
                Find
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="btn-interactive coloros-btn-surface p-2.5 rounded-full text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated ColorOS Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -14, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="lg:hidden coloros-panel mx-3 mt-2 mb-3 rounded-[26px] px-5 py-5 flex flex-col gap-2.5 max-h-[82vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => {
                onNavigateHome();
                setMobileMenuOpen(false);
              }}
              className="btn-interactive px-4 py-3 rounded-[16px] bg-black/[0.03] dark:bg-white/[0.04] hover:bg-[#FF4D00]/12 text-left text-sm font-semibold tracking-wider uppercase text-[#0E0E10] dark:text-[#F6F5F0] hover:text-[#D93800] dark:hover:text-[#FF4D00] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                setMobileMenuOpen(false);
              }}
              className="btn-interactive px-4 py-3 rounded-[16px] bg-black/[0.03] dark:bg-white/[0.04] hover:bg-[#FF4D00]/12 text-left text-sm font-semibold tracking-wider uppercase text-[#0E0E10] dark:text-[#F6F5F0] hover:text-[#D93800] dark:hover:text-[#FF4D00] cursor-pointer"
            >
              All Drops
            </button>

            <div className="rounded-[18px] bg-black/[0.03] dark:bg-white/[0.04] p-2">
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen((prev) => !prev)}
                aria-expanded={mobileCategoriesOpen}
                className="w-full px-2.5 py-2 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#D93800] dark:text-[#FF4D00] font-bold cursor-pointer"
              >
                <span>Categories</span>
                <motion.span
                  animate={{ rotate: mobileCategoriesOpen ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="w-6 h-6 rounded-full bg-[#FF4D00]/15 flex items-center justify-center"
                >
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {mobileCategoriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, height: 'auto', filter: 'blur(0px)' }}
                    exit={{ opacity: 0, height: 0, filter: 'blur(6px)' }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden pt-1 grid grid-cols-2 gap-1.5"
                  >
                    {CATEGORY_SHOWCASES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onSelectCategory(cat.id);
                          setMobileMenuOpen(false);
                        }}
                        className="btn-interactive px-3 py-2.5 rounded-[12px] bg-white/50 dark:bg-white/[0.05] text-left text-xs uppercase tracking-wider font-medium text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer truncate"
                      >
                        {cat.title}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => {
                onJumpToSupport();
                setMobileMenuOpen(false);
              }}
              className="btn-interactive px-4 py-3 rounded-[16px] bg-black/[0.03] dark:bg-white/[0.04] hover:bg-[#FF4D00]/12 text-left text-sm font-semibold tracking-wider uppercase text-[#0E0E10] dark:text-[#F6F5F0] hover:text-[#D93800] dark:hover:text-[#FF4D00] cursor-pointer"
            >
              Client Care
            </button>

            <form onSubmit={handleSearch} className="pt-2 flex items-center gap-2">
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search catalogue..."
                aria-label="Mobile search"
                className="flex-1 py-2.5 px-4 rounded-full bg-white/70 dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.1] text-sm text-[#0E0E10] dark:text-[#F6F5F0] focus:outline-none focus:border-[#FF4D00]"
              />
              <button
                type="submit"
                className="btn-interactive coloros-btn-primary px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Go
              </button>
            </form>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
