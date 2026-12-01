import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Story', href: '#story' },
  { label: 'Drops', href: '#drops' },
  { label: 'Sizing', href: '#sizing' },
  { label: 'Support', href: '#support' },
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  theme,
  onToggleTheme,
}) => {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLight = theme === 'light';

  return (
    <header className="sticky top-0 z-40 bg-[#F5F5F5] dark:bg-[#080808] border-b border-black/10 dark:border-white/10 transition-colors duration-200">
      {/* Slim dismissible dispatch strip */}
      {!bannerDismissed && (
        <div className="bg-[#EAEAEA] dark:bg-[#111111] border-b border-black/8 dark:border-white/8 px-6 py-1.5 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#525252] dark:text-[#A1A1A1]">
          <span className="hidden sm:inline text-[#080808] dark:text-[#F5F5F5]">DROP 04</span>
          <p className="truncate text-center mx-auto">
            COMPLIMENTARY EXPRESS SHIPPING OVER{' '}
            <span className="text-[#080808] dark:text-[#F5F5F5] tabular-nums">$150</span>
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="p-1 text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Minimalist 3-Zone Navigation Bar */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-3xl tracking-[0.14em] text-[#080808] dark:text-[#F5F5F5] hover:text-[#FF2323] dark:hover:text-[#FF2323] transition-colors whitespace-nowrap shrink-0"
        >
          OFF CREST
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.12em] uppercase text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors relative py-1.5 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#080808] dark:after:bg-[#F5F5F5] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3.5 shrink-0">
          {/* Dark / Light Theme Slider Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={isLight}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            onClick={onToggleTheme}
            className="relative inline-flex items-center w-14 h-7 p-1 bg-[#E2E2E2] dark:bg-[#141414] border border-black/15 dark:border-white/15 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF2323]"
          >
            <Moon
              className={`w-3 h-3 z-10 ml-0.5 transition-colors ${
                !isLight ? 'text-[#080808]' : 'text-[#525252]'
              }`}
              aria-hidden="true"
            />
            <Sun
              className={`w-3 h-3 z-10 ml-auto mr-0.5 transition-colors ${
                isLight ? 'text-[#F5F5F5]' : 'text-[#A1A1A1]'
              }`}
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className={`absolute top-0.5 left-0.5 w-6 h-[22px] transition-transform duration-200 ease-out ${
                isLight ? 'translate-x-[26px] bg-[#080808]' : 'translate-x-0 bg-[#F5F5F5]'
              }`}
            />
          </button>

          {/* High-Contrast Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#080808] hover:bg-[#FF2323] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:hover:bg-[#FF2323] dark:text-[#080808] dark:hover:text-[#F5F5F5] text-xs font-mono font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF2323]"
          >
            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cart</span>
            <span className="px-1.5 py-0.5 bg-[#FF2323] text-[#F5F5F5] text-[10px] leading-none tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 text-[#080808] dark:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-[#141414] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#F5F5F5] dark:bg-[#080808] border-t border-black/10 dark:border-white/10 px-6 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium tracking-wider uppercase text-[#080808] dark:text-[#F5F5F5] hover:text-[#FF2323] transition-colors border-b border-black/8 dark:border-white/8 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
