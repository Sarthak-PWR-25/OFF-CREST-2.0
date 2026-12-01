import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { GarmentSize, Product, ProductCategory } from '../data/catalog';
import { TechnicalGarmentPlate } from './TechnicalGarmentPlate';

interface CollectionSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize) => void;
  onOpenFitFinder: () => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Heavyweight Tees',
  'Hoodies',
  'Outerwear',
  'Accessories',
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  onSelectProduct,
  onQuickAdd,
  onOpenFitFinder,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, GarmentSize>>({});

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

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortOrder]);

  const getDefaultSize = (product: Product): GarmentSize => {
    if (selectedSizes[product.id]) return selectedSizes[product.id];
    const hasL = product.measurements.find((m) => m.size === 'L');
    return hasL ? 'L' : product.measurements[0].size;
  };

  return (
    <section id="collection" className="py-20 lg:py-28 bg-[#080808]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Asymmetrical Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-[0.14em] text-[#FF2323] mb-3">
              DROP 04 ARCHIVE · <span className="tabular-nums">{filteredProducts.length}</span> PIECES
            </p>
            <h2
              className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-[#F5F5F5] leading-[0.9]"
              style={{ textWrap: 'balance' }}
            >
              Curated Collection
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end sm:items-center gap-4">
            <p className="text-sm text-[#A1A1A1] max-w-xs lg:text-right">
              Every silhouette cut to heavyweight spec and finished with original screenprint artwork.
            </p>
            <button
              type="button"
              onClick={onOpenFitFinder}
              className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 bg-[#141414] hover:bg-[#1E1E1E] border border-white/15 text-xs font-mono uppercase tracking-wider text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF2323]" aria-hidden="true" />
              <span>Fit Finder</span>
            </button>
          </div>
        </div>

        {/* Clean Hairline Toolbar: Categories, Search & Sort */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-5 mb-12 border-y border-white/10">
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
                      ? 'text-[#F5F5F5] after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#FF2323]'
                      : 'text-[#A1A1A1] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#A1A1A1] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search garment, fabric, GSM..."
                aria-label="Search collection"
                className="w-full pl-7 pr-3 py-1.5 bg-transparent border-b border-white/15 text-sm text-[#F5F5F5] placeholder:text-[#A1A1A1] focus:outline-none focus:border-[#FF2323] transition-colors"
              />
            </div>

            <select
              aria-label="Sort products"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="px-3 py-1.5 bg-[#111111] border border-white/15 text-xs font-mono text-[#F5F5F5] focus:outline-none focus:border-[#FF2323] cursor-pointer"
            >
              <option value="featured">Sort: Featured Drop</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Borderless Editorial 3-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border border-white/10 bg-[#0E0E0E]">
            <p className="font-display text-4xl text-[#F5F5F5] mb-2">No Garments Match Your Filter</p>
            <p className="text-sm text-[#A1A1A1] mb-6">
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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProducts.map((product, index) => {
              const activeSize = getDefaultSize(product);

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}
                  className="group flex flex-col"
                >
                  {/* Sharp 4:3 Studio Visual Frame — Zero Boxy Card Borders */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full bg-[#121212] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF2323] mb-4"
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

                    {/* Subtle hover action overlay */}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#080808]/90 text-[11px] font-mono uppercase tracking-wider text-[#F5F5F5] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span>Inspect Specs</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2323]" aria-hidden="true" />
                    </span>
                  </button>

                  {/* Clean Open-Canvas Editorial Product Details */}
                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#A1A1A1] mb-1.5">
                        <span className="truncate">
                          {product.category} <span aria-hidden="true">·</span> {product.gsmOrSpec}
                        </span>
                        <span className="text-[#FF2323] shrink-0">{product.tag}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-base font-semibold text-[#F5F5F5] leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left hover:text-[#FF2323] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>
                        <span className="font-mono text-[15px] font-medium text-[#F5F5F5] tabular-nums shrink-0">
                          ${product.price}.00
                        </span>
                      </div>
                    </div>

                    {/* Minimalist Hairline Size & Quick-Add Row */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1" role="group" aria-label={`Select size for ${product.name}`}>
                        {product.measurements.map((m) => {
                          const isChosen = activeSize === m.size;
                          return (
                            <button
                              key={m.size}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [product.id]: m.size }))
                              }
                              className={`min-w-[26px] h-7 px-1.5 text-[11px] font-mono transition-colors cursor-pointer ${
                                isChosen
                                  ? 'bg-[#F5F5F5] text-[#080808] font-semibold'
                                  : 'text-[#A1A1A1] hover:text-[#F5F5F5]'
                              }`}
                            >
                              {m.size}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(product, activeSize)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141414] hover:bg-[#FF2323] border border-white/15 hover:border-[#FF2323] text-[11px] font-mono uppercase tracking-wider text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                        <span>Add ({activeSize})</span>
                      </button>
                    </div>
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
