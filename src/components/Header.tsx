import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';
import { CATEGORY_SHOWCASES, ProductCategory } from '../data/catalog';
import { SupportTab } from './SizingAndSupportSection';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onSearchSubmit: (query: string) => void;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  onJumpToSupport: (tab: SupportTab) => void;
  onNavigateHome: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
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
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchInput);
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 lg:static col-span-full bg-[#FFFFFF] dark:bg-[#141416] border border-black/10 dark:border-white/10 transition-colors duration-200">
      <div className="px-4 sm:px-6 h-14 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="font-display font-extrabold text-xl tracking-[-0.05em] text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors whitespace-nowrap shrink-0 pl-0 pr-0 pt-0 ml-0 w-[132px]"
        >
          OFF CREST
        </a>

        {/* Zone 2: Concise Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          <button
            type="button"
            onClick={onNavigateHome}
            className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#6B7280] dark:text-white/55 hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#6B7280] dark:text-white/55 hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            All Products
          </button>

          {/* Categories Dropdown */}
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
              className="inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#6B7280] dark:text-white/55 hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${categoriesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {categoriesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full w-56 bg-[#FFFFFF] dark:bg-[#141416] border border-black/12 dark:border-white/12 shadow-xl py-1.5 z-50"
              >
                {CATEGORY_SHOWCASES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setCategoriesOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left font-mono text-[11px] uppercase tracking-[0.12em] text-[#0b0b0c] dark:text-white hover:bg-[#F4F5F6] dark:hover:bg-[#1c1c1f] hover:text-[#008F39] dark:hover:text-[#00ff66] flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>{cat.title}</span>
                    <span className="text-[10px] text-[#6B7280] dark:text-white/40 tabular-nums">
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onJumpToSupport('tracker')}
            className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#6B7280] dark:text-white/55 hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Tracking
          </button>

          <button
            type="button"
            onClick={() => onJumpToSupport('policies')}
            className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#6B7280] dark:text-white/55 hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Shipping &amp; Care
          </button>
        </nav>

        {/* Zone 3: Search + Theme Slider + Shopping Bag */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            className="p-2 text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isLight}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            onClick={onToggleTheme}
            className="relative inline-flex items-center w-12 h-6 p-0.5 bg-[#E5E7EB] dark:bg-[#0b0b0c] border border-black/15 dark:border-white/15 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#00ff66]"
          >
            <Moon
              className={`w-3 h-3 z-10 ml-0.5 transition-colors ${!isLight ? 'text-[#0b0b0c]' : 'text-[#6B7280]'}`}
              aria-hidden="true"
            />
            <Sun
              className={`w-3 h-3 z-10 ml-auto mr-0.5 transition-colors ${isLight ? 'text-white' : 'text-white/45'}`}
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className={`absolute top-0.5 left-0.5 w-5 h-[18px] transition-transform duration-200 ease-out ${
                isLight ? 'translate-x-[22px] bg-[#0b0b0c]' : 'translate-x-0 bg-[#00ff66]'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:hover:bg-white dark:text-[#0b0b0c] font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00ff66]"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="px-1.5 py-0.5 bg-[#00ff66] text-[#0b0b0c] dark:bg-[#0b0b0c] dark:text-[#00ff66] text-[10px] leading-none tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 text-[#0b0b0c] dark:text-white hover:bg-black/5 dark:hover:bg-[#1c1c1f] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Inline Search Strip */}
      {searchOpen && (
        <div className="border-t border-black/10 dark:border-white/10 bg-[#F4F5F6] dark:bg-[#0b0b0c] px-4 sm:px-6 py-3">
          <form onSubmit={handleSearch} className="flex items-center gap-3">
            <Search className="w-4 h-4 text-[#008F39] dark:text-[#00ff66] shrink-0" aria-hidden="true" />
            <input
              type="search"
              autoFocus
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search oversized tees, hoodies, pit jackets, cargos..."
              aria-label="Search OFF CREST catalogue"
              className="flex-1 bg-transparent font-mono text-xs text-[#0b0b0c] dark:text-white placeholder:text-[#6B7280] dark:placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#0b0b0c] dark:bg-[#00ff66] text-white dark:text-[#0b0b0c] font-mono text-[10px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
            >
              Find
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="p-1.5 text-[#6B7280] dark:text-white/50 hover:text-[#0b0b0c] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#FFFFFF] dark:bg-[#141416] border-t border-black/10 dark:border-white/10 px-5 py-4 flex flex-col gap-2.5 max-h-[75vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => {
              onNavigateHome();
              setMobileMenuOpen(false);
            }}
            className="py-2 text-left font-mono text-xs uppercase tracking-wider text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] border-b border-black/8 dark:border-white/8 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              setMobileMenuOpen(false);
            }}
            className="py-2 text-left font-mono text-xs uppercase tracking-wider text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] border-b border-black/8 dark:border-white/8 cursor-pointer"
          >
            All Products
          </button>

          <div className="py-2 border-b border-black/8 dark:border-white/8">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#008F39] dark:text-[#00ff66] mb-2">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORY_SHOWCASES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setMobileMenuOpen(false);
                  }}
                  className="py-1.5 text-left font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-white/75 hover:text-[#008F39] dark:hover:text-[#00ff66] cursor-pointer"
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onJumpToSupport('tracker');
              setMobileMenuOpen(false);
            }}
            className="py-2 text-left font-mono text-xs uppercase tracking-wider text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] border-b border-black/8 dark:border-white/8 cursor-pointer"
          >
            Order Tracking
          </button>

          <button
            type="button"
            onClick={() => {
              onJumpToSupport('policies');
              setMobileMenuOpen(false);
            }}
            className="py-2 text-left font-mono text-xs uppercase tracking-wider text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] border-b border-black/8 dark:border-white/8 cursor-pointer"
          >
            Shipping &amp; Returns
          </button>

          <form onSubmit={handleSearch} className="pt-2 flex items-center gap-2">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search catalogue..."
              aria-label="Mobile search"
              className="flex-1 py-2 px-3 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#0b0b0c] dark:bg-[#00ff66] text-white dark:text-[#0b0b0c] font-mono text-[10px] uppercase tracking-wider font-semibold cursor-pointer"
            >
              Go
            </button>
          </form>
        </nav>
      )}
    </header>
  );
};
