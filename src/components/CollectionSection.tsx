import React, { useMemo, useRef, useState } from 'react';
import { Search, ArrowLeft, ArrowRight, LayoutGrid, GalleryHorizontalEnd } from 'lucide-react';
import { motion } from 'motion/react';
import { GarmentSize, Product, ProductCategory } from '../data/catalog';
import { TechnicalGarmentPlate } from './TechnicalGarmentPlate';

interface CollectionSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize) => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Heavyweight Tees',
  'Hoodies',
  'Outerwear',
  'Accessories',
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';
type BrowseMode = 'runway' | 'grid';

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [browseMode, setBrowseMode] = useState<BrowseMode>('runway');
  const [scrollProgress, setScrollProgress] = useState(0);
  const railRef = useRef<HTMLDivElement | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.gsmOrSpec.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortOrder === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortOrder === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeCategory, searchQuery, sortOrder]);

  const handleRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(Math.min(100, Math.round((el.scrollLeft / maxScroll) * 100)));
  };

  const scrollRailBy = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const renderProductCard = (product: Product, index: number, isRunway: boolean) => {
    return (
      <motion.article
        key={product.id}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.16) }}
        className={`group flex flex-col ${
          isRunway ? 'snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-[31vw] max-w-[440px]' : ''
        }`}
      >
        {/* Clean 4:3 Studio Frame with Hover Scale & Quick-Size Bar */}
        <div className="relative aspect-[4/3] w-full bg-[#121212] overflow-hidden mb-4">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF2323]"
            aria-label={`Inspect ${product.name}`}
          >
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <TechnicalGarmentPlate
                type={product.plateType ?? 'cargo'}
                sku={product.sku}
                specLabel={product.gsmOrSpec}
                compact
              />
            )}
          </button>

          {/* Selective Top Tag */}
          <span className="absolute top-3 left-3 text-[10px] font-mono tracking-[0.14em] uppercase px-2 py-0.5 bg-[#080808] text-[#F5F5F5]">
            {product.tag}
          </span>

          {/* ZENIN-Inspired Quick-Size Hover Bar (Flush Bottom Edge, Zero Rounded Pills) */}
          <div className="absolute inset-x-0 bottom-0 bg-[#080808]/95 border-t border-white/15 px-3 py-2.5 flex items-center justify-between gap-2 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-200">
            <span className="text-[10px] font-mono tracking-wider text-[#A1A1A1] uppercase shrink-0">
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
                  className="min-w-[28px] h-7 px-1.5 text-[11px] font-mono text-[#F5F5F5] bg-[#161616] hover:bg-[#FF2323] transition-colors cursor-pointer"
                >
                  {m.size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Minimal Editorial Caption */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-black/10 dark:border-white/10">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-[#080808] dark:text-[#F5F5F5] leading-snug truncate">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="text-left hover:text-[#FF2323] transition-colors cursor-pointer"
              >
                {product.name}
              </button>
            </h3>
            <p className="text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mt-1 truncate">
              {product.category} · {product.gsmOrSpec}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold text-[#080808] dark:text-[#F5F5F5] tabular-nums shrink-0 pt-0.5">
            ${product.price}.00
          </span>
        </div>

        {/* Mobile Touch Quick-Add Row (visible on touch screens where hover isn't used) */}
        <div className="sm:hidden pt-2.5 flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono text-[#525252] dark:text-[#A1A1A1] uppercase">Quick Add:</span>
          <div className="flex items-center gap-1">
            {product.measurements.map((m) => (
              <button
                key={m.size}
                type="button"
                onClick={() => onQuickAdd(product, m.size)}
                className="min-w-[28px] h-7 px-1.5 text-[11px] font-mono bg-[#EAEAEA] dark:bg-[#141414] text-[#080808] dark:text-[#F5F5F5] cursor-pointer"
              >
                {m.size}
              </button>
            ))}
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="collection"
      className="py-20 lg:py-28 bg-[#F5F5F5] dark:bg-[#080808] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Asymmetrical Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-[0.16em] text-[#525252] dark:text-[#A1A1A1] mb-3">
              ARCHIVE 04 · <span className="tabular-nums text-[#080808] dark:text-[#F5F5F5]">{filteredProducts.length}</span>{' '}
              PIECES
            </p>
            <h2
              className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-[#080808] dark:text-[#F5F5F5] leading-[0.88]"
              style={{ textWrap: 'balance' }}
            >
              Curated Collection
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end sm:items-end gap-4">
            <p className="text-sm text-[#525252] dark:text-[#A1A1A1] max-w-xs lg:text-right">
              Scroll the runway rail or switch to grid view. Hover any garment to quick-add a size.
            </p>
          </div>
        </div>

        {/* Minimalist Control Strip: Categories, Search, Sort & Runway/Grid Switcher */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 py-4 mb-10 border-y border-black/10 dark:border-white/10">
          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-6"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`py-1.5 text-xs font-mono uppercase tracking-wider transition-colors relative whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#080808] dark:text-[#F5F5F5] font-semibold after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#FF2323]'
                      : 'text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 sm:w-56">
              <Search
                className="w-4 h-4 text-[#525252] dark:text-[#A1A1A1] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search garment or GSM..."
                aria-label="Search collection"
                className="w-full pl-6 pr-2 py-1.5 bg-transparent border-b border-black/20 dark:border-white/15 text-sm text-[#080808] dark:text-[#F5F5F5] placeholder:text-[#525252] dark:placeholder:text-[#A1A1A1] focus:outline-none focus:border-[#FF2323] transition-colors"
              />
            </div>

            <select
              aria-label="Sort products"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="px-3 py-1.5 bg-[#FFFFFF] dark:bg-[#111111] border border-black/15 dark:border-white/15 text-xs font-mono text-[#080808] dark:text-[#F5F5F5] focus:outline-none focus:border-[#FF2323] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            {/* Runway Scroll vs Grid View Switcher */}
            <div
              className="inline-flex border border-black/15 dark:border-white/15"
              role="group"
              aria-label="Collection browsing layout"
            >
              <button
                type="button"
                onClick={() => setBrowseMode('runway')}
                aria-pressed={browseMode === 'runway'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  browseMode === 'runway'
                    ? 'bg-[#080808] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#080808]'
                    : 'text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                }`}
              >
                <GalleryHorizontalEnd className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Runway</span>
              </button>
              <button
                type="button"
                onClick={() => setBrowseMode('grid')}
                aria-pressed={browseMode === 'grid'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  browseMode === 'grid'
                    ? 'bg-[#080808] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#080808]'
                    : 'text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Collection Display */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border border-black/10 dark:border-white/10 bg-[#EAEAEA] dark:bg-[#0E0E0E]">
            <p className="font-display text-4xl text-[#080808] dark:text-[#F5F5F5] mb-2">
              No Garments Match Your Filter
            </p>
            <p className="text-sm text-[#525252] dark:text-[#A1A1A1] mb-6">
              Clear your search term or return to all Drop 04 pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="px-6 py-3 bg-[#FF2323] hover:bg-[#E01B1B] text-xs font-mono uppercase tracking-wider text-[#F5F5F5] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : browseMode === 'runway' ? (
          /* ZENIN-Inspired Smooth Horizontal Runway Scroll Rail */
          <div>
            <div
              ref={railRef}
              onScroll={handleRailScroll}
              className="flex gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filteredProducts.map((product, idx) => renderProductCard(product, idx, true))}
            </div>

            {/* Precision Rail Track Progress + Prev/Next Controls */}
            <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-6">
              <div className="flex-1 h-[2px] bg-black/10 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#080808] dark:bg-[#F5F5F5] transition-all duration-150"
                  style={{ width: `${Math.max(18, scrollProgress)}%` }}
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollRailBy(-1)}
                  aria-label="Scroll collection left"
                  className="p-2.5 border border-black/15 dark:border-white/15 text-[#080808] dark:text-[#F5F5F5] hover:border-[#FF2323] hover:text-[#FF2323] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRailBy(1)}
                  aria-label="Scroll collection right"
                  className="p-2.5 border border-black/15 dark:border-white/15 text-[#080808] dark:text-[#F5F5F5] hover:border-[#FF2323] hover:text-[#FF2323] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Clean 3-Column Grid Mode */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProducts.map((product, idx) => renderProductCard(product, idx, false))}
          </div>
        )}
      </div>
    </section>
  );
};
