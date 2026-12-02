import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAMPAIGN_IMAGES, ProductCategory } from '../data/catalog';

interface EditorialBannerProps {
  onShopCategory: (category: ProductCategory) => void;
}

export const EditorialBanner: React.FC<EditorialBannerProps> = ({ onShopCategory }) => {
  return (
    <section
      aria-label="Editorial Outerwear Campaign"
      className="relative w-full min-h-[540px] lg:min-h-[640px] bg-[#080808] overflow-hidden flex items-end"
    >
      <img
        src={CAMPAIGN_IMAGES.heroStudio}
        alt="OFF CREST studio editorial showcasing structured Gridline Canvas Pit Work Jacket"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4D4D4] mb-3">
            Atelier Capsule · Heavy Duck &amp; Ripstop
          </p>
          <h2
            className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-[#F5F5F5] leading-[0.88] mb-5"
            style={{ textWrap: 'balance' }}
          >
            Built Beyond the Season
          </h2>
          <p className="text-sm sm:text-base text-[#E5E5E5] max-w-md leading-relaxed mb-7">
            Triple-stitched 14 oz canvas outerwear and articulated ripstop trousers crafted for daily street wear.
          </p>
          <button
            type="button"
            onClick={() => onShopCategory('Outerwear')}
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#F5F5F5] hover:bg-[#FF2323] text-[#080808] hover:text-[#F5F5F5] text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
          >
            <span>Shop Outerwear</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
