import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Story', href: '#story' },
  { label: 'Drops', href: '#drops' },
  { label: 'Sizing', href: '#sizing' },
  { label: 'Support', href: '#support' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#080808]/92 backdrop-blur-md border-b border-white/10">
      {/* Slim dismissible announcement strip */}
      {!bannerDismissed && (
        <div className="bg-[#111111] border-b border-white/8 px-6 py-1.5 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#A1A1A1]">
          <span className="hidden sm:inline text-[#FF2323]">SECTOR 04</span>
          <p className="truncate text-center mx-auto">
            DROP 04 DISPATCHING NOW — COMPLIMENTARY EXPRESS SHIPPING OVER{' '}
            <span className="text-[#F5F5F5] tabular-nums">$150</span>
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="p-1 text-[#A1A1A1] hover:text-[#F5F5F5] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Bar Contract separated by gap-8 */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-3xl tracking-[0.12em] text-[#F5F5F5] hover:text-[#FF2323] transition-colors whitespace-nowrap shrink-0"
        >
          OFF CREST
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.1em] uppercase text-[#A1A1A1] hover:text-[#F5F5F5] transition-colors relative py-1.5 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#FF2323] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Bag) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-transparent hover:bg-[#141414] border border-white/20 hover:border-[#FF2323] text-[#F5F5F5] text-xs font-mono tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF2323]"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#FF2323]" aria-hidden="true" />
            <span>Bag</span>
            <span className="text-[#F5F5F5] tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 text-[#F5F5F5] hover:bg-[#141414] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#080808] border-t border-white/10 px-6 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium tracking-wider uppercase text-[#F5F5F5] hover:text-[#FF2323] transition-colors border-b border-white/8 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
