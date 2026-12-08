import React, { useMemo, useState } from 'react';
import { Heart, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { GarmentSize, Product, ProductCategory, formatINR } from '../data/catalog';
import { ColorOSDropdown, DropdownOption } from './ColorOSDropdown';
import { LazyImage } from './LazyImage';

interface CollectionSectionProps {
  products: Product[];
  activeCategory: 'All' | ProductCategory;
  onCategoryChange: (cat: 'All' | ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize) => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Oversized T-shirts',
  'Hoodies',
  'Jackets',
  'Outerwear',
  'Accessories',
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: DropdownOption[] = [
  { value: 'featured', label: 'Sort: Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.colorway.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortOrder === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortOrder === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeCategory, searchQuery, sortOrder]);

  return (
    <section
      id="shop"
      className="py-20 lg:py-28 bg-[#ECEAE2] dark:bg-[#131316] border-b border-black/[0.06] dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-2">
              Complete Archive
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-none">
              All Drops
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#575652] dark:text-[#A8A7A1] tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
          </p>
        </div>

        {/* Filter, Search & Sort Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-4 mb-12 border-y border-black/[0.06] dark:border-white/[0.08]">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`btn-interactive px-4 py-2 rounded-full text-xs uppercase tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'coloros-btn-primary font-bold'
                      : 'coloros-btn-surface text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search
                className="w-4 h-4 text-[#575652] dark:text-[#A8A7A1] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search garments..."
                aria-label="Search garments"
                className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white/70 dark:bg-white/[0.06] backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] text-sm text-[#0E0E10] dark:text-[#F6F5F0] placeholder:text-[#575652] dark:placeholder:text-[#A8A7A1] focus:outline-none focus:border-[#FF4D00] transition-colors"
              />
            </div>

            <ColorOSDropdown
              ariaLabel="Sort products"
              options={SORT_OPTIONS}
              value={sortOrder}
              onChange={(val) => setSortOrder(val as SortOrder)}
              align="right"
              variant="pill"
              className="sm:w-52"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 px-6 text-center rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.03] backdrop-blur-xl">
            <p className="font-display font-bold text-4xl uppercase text-[#0E0E10] dark:text-[#F6F5F0] mb-2">
              No Pieces Found
            </p>
            <p className="text-sm text-[#575652] dark:text-[#A8A7A1] mb-6">
              Clear your filter or search query to browse the full Drop 04 catalogue.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onSearchChange('');
              }}
              className="btn-interactive coloros-btn-primary px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-6 lg:gap-x-7 gap-y-12 sm:gap-y-14">
            {filteredProducts.map((product, index) => {
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.16) }}
                  className="group flex flex-col min-w-0 transition-transform duration-300 ease-out hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#17171A] rounded-2xl overflow-hidden mb-3.5 shadow-[0_12px_28px_-18px_rgba(0,0,0,0.4)] group-hover:shadow-[0_22px_45px_-16px_rgba(0,0,0,0.55)] transition-shadow duration-300">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
                      aria-label={`View ${product.name}`}
                    >
                      <span
                        className={`block w-full h-full transition-opacity duration-500 ease-out ${
                          product.secondaryImage ? 'group-hover:opacity-0' : ''
                        }`}
                      >
                        <LazyImage
                          src={product.image}
                          alt={product.name}
                          className={product.secondaryImage ? '' : 'group-hover:scale-[1.04]'}
                        />
                      </span>
                      {product.secondaryImage && (
                        <span className="absolute inset-0 block w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
                          <LazyImage
                            src={product.secondaryImage}
                            alt={`${product.name} alternate view`}
                          />
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                      aria-pressed={isWishlisted}
                      className="btn-interactive glass-pill absolute top-3 right-3 p-2 rounded-full bg-white/15 hover:bg-[#FF4D00] border border-white/25 hover:border-[#FF4D00] text-[#F6F5F0] hover:text-[#0E0E10] cursor-pointer"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${
                          isWishlisted ? 'fill-[#FF4D00] text-[#FF4D00]' : 'text-current'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="hidden sm:flex glass-pill absolute inset-x-2.5 bottom-2.5 rounded-xl bg-[#0E0E10]/65 border border-white/20 px-3 py-2 items-center justify-between gap-1.5 opacity-0 translate-y-3 blur-[6px] group-hover:opacity-100 group-hover:translate-y-0 group-hover:blur-none group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:blur-none transition-all duration-300 ease-out">
                      <span className="text-[10px] uppercase tracking-wider text-[#D4D4D4] shrink-0">
                        Quick Add
                      </span>
                      <div className="flex items-center gap-1 flex-wrap justify-end">
                        {product.measurements.map((m) => (
                          <button
                            key={m.size}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickAdd(product, m.size);
                            }}
                            aria-label={`Quick add ${product.name} size ${m.size}`}
                            className="min-w-[26px] h-6 px-1.5 rounded-md text-[11px] text-[#F6F5F0] bg-white/10 hover:bg-[#FF4D00] hover:text-[#0E0E10] hover:scale-105 active:scale-95 font-semibold transition-all duration-200 cursor-pointer"
                          >
                            {m.size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#0E0E10] dark:text-[#F6F5F0] leading-snug truncate">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors cursor-pointer truncate max-w-full"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <span className="text-sm font-semibold text-[#0E0E10] dark:text-[#F6F5F0] tabular-nums shrink-0">
                      {formatINR(product.price)}
                    </span>
                  </div>

                    <div className="sm:hidden mt-2 flex items-center gap-1 flex-wrap">
                    {product.measurements.map((m) => (
                      <button
                        key={m.size}
                        type="button"
                        onClick={() => onQuickAdd(product, m.size)}
                        aria-label={`Add ${product.name} size ${m.size}`}
                        className="btn-interactive coloros-btn-surface min-w-[28px] h-7 px-2 rounded-[10px] text-[10px] font-semibold text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer"
                      >
                        {m.size}
                      </button>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
