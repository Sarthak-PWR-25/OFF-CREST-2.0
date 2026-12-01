import React from 'react';
import { SupportTab } from './SizingAndSupportSection';

interface FooterProps {
  onJumpToSupport: (tab: SupportTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onJumpToSupport }) => {
  return (
    <footer className="bg-[#F5F5F5] dark:bg-[#080808] pt-16 pb-12 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-black/10 dark:border-white/10">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-5xl tracking-[0.1em] text-[#080808] dark:text-[#F5F5F5] inline-block mb-3"
            >
              OFF CREST
            </a>
            <p className="text-sm text-[#525252] dark:text-[#A1A1A1] max-w-sm leading-relaxed">
              Independent streetwear built at the intersection of comic ink, performance automobiles, and heavyweight
              apparel craftsmanship.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-mono tracking-wider text-[#080808] dark:text-[#F5F5F5] font-semibold mb-3">
              SHOP
            </h3>
            <ul className="space-y-2 text-sm text-[#525252] dark:text-[#A1A1A1]">
              <li>
                <a href="#collection" className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors">
                  Drop 04 Collection
                </a>
              </li>
              <li>
                <a href="#drops" className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors">
                  Capsule 05 Waitlist
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors">
                  Ink &amp; Horsepower
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-mono tracking-wider text-[#080808] dark:text-[#F5F5F5] font-semibold mb-3">
              CLIENT CARE
            </h3>
            <ul className="space-y-2 text-sm text-[#525252] dark:text-[#A1A1A1]">
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToSupport('matrix')}
                  className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  Garment Size Matrix
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToSupport('policies')}
                  className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  Shipping &amp; 14-Day Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToSupport('tracker')}
                  className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  Track Order &amp; Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-mono tracking-wider text-[#080808] dark:text-[#F5F5F5] font-semibold mb-3">
              COMMUNITY
            </h3>
            <ul className="space-y-2 text-sm text-[#525252] dark:text-[#A1A1A1]">
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors"
                >
                  Instagram @offcrest.shop
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors"
                >
                  TikTok Lookbooks
                </a>
              </li>
              <li>
                <a
                  href="https://www.offcrest.shop/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors"
                >
                  Original Storefront
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525252] dark:text-[#A1A1A1]">
          <p>© 2026 OFF CREST. Unofficial Brand Redesign Concept.</p>
          <p className="font-mono">support@offcrest.shop</p>
        </div>
      </div>
    </footer>
  );
};
