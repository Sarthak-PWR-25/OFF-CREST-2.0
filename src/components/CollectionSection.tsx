import React, { useMemo, useState } from 'react';
import { Heart, Search } from 'lucide-react';
import { GarmentSize, Product, ProductCategory, formatINR } from '../data/catalog';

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
      className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200"
    >
      {/* Archive Header */}
      <div className="px-5 sm:px-8 py-6 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            Complete Archive
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-none">
            All Products
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/45 tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
        </p>
      </div>

      {/* Filter, Search & Sort Toolbar */}
      <div className="px-5 sm:px-8 py-4 border-b border-black/10 dark:border-white/10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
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
                className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                    : 'bg-transparent text-[#4B5563] dark:text-white/55 border-black/15 dark:border-white/20 hover:border-[#008F39] dark:hover:border-[#00ff66] hover:text-[#0b0b0c] dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:w-52">
            <Search
              className="w-3.5 h-3.5 text-[#6B7280] dark:text-white/45 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search SKUs or garments..."
              aria-label="Search garments"
              className="w-full pl-8 pr-2 py-1.5 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white placeholder:text-[#6B7280] dark:placeholder:text-white/35 focus:outline-none focus:border-[#00ff66]"
            />
          </div>

          <select
            aria-label="Sort products"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            className="px-3 py-1.5 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Signature 1px-Hairline Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 px-6 text-center bg-[#F4F5F6] dark:bg-[#0b0b0c]">
          <p className="font-display font-extrabold text-3xl uppercase text-[#0b0b0c] dark:text-white mb-2">
            No Pieces Found
          </p>
          <p className="text-xs font-mono text-[#6B7280] dark:text-white/50 mb-6">
            Clear your filter or search query to view the full Drop 04 grid.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All');
              onSearchChange('');
            }}
            className="px-6 py-3 bg-[#00ff66] text-[#0b0b0c] font-mono text-xs font-bold uppercase tracking-widest cursor-pointer"
          >
            Reset Grid
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-black/10 dark:bg-white/10">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group bg-[#FFFFFF] dark:bg-[#141416] hover:bg-[#F4F5F6] dark:hover:bg-[#1c1c1f] p-4 sm:p-6 flex flex-col min-w-0 transition-colors"
              >
                <div className="relative aspect-square w-full bg-[#0b0b0c] overflow-hidden mb-4">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00ff66]"
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-400 ease-out ${
                        product.secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.03]'
                      }`}
                    />
                    {product.secondaryImage && (
                      <img
                        src={product.secondaryImage}
                        alt={`${product.name} alternate view`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-out"
                      />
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
                    className="absolute top-2.5 right-2.5 p-2 bg-[#0b0b0c]/80 hover:bg-[#0b0b0c] text-white transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors ${
                        isWishlisted ? 'fill-[#00ff66] text-[#00ff66]' : 'text-white'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div className="hidden sm:flex absolute inset-x-0 bottom-0 bg-[#0b0b0c]/95 border-t border-white/15 px-3 py-2 items-center justify-between gap-1.5 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-200">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/55 shrink-0">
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
                          className="min-w-[24px] h-5 px-1 font-mono text-[10px] text-white bg-[#1c1c1f] hover:bg-[#00ff66] hover:text-[#0b0b0c] transition-colors cursor-pointer"
                        >
                          {m.size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#008F39] dark:text-[#00ff66]">
                  {product.sku}
                </span>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3 mt-2">
                  <h3 className="text-sm font-medium text-[#0b0b0c] dark:text-white leading-snug truncate">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer truncate max-w-full"
                    >
                      {product.name}
                    </button>
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#008F39] dark:text-[#00ff66] tabular-nums shrink-0">
                    {formatINR(product.price)}
                  </span>
                </div>

                <div className="sm:hidden mt-3 flex items-center gap-1 flex-wrap">
                  {product.measurements.map((m) => (
                    <button
                      key={m.size}
                      type="button"
                      onClick={() => onQuickAdd(product, m.size)}
                      aria-label={`Add ${product.name} size ${m.size}`}
                      className="min-w-[24px] h-6 px-1.5 font-mono text-[10px] bg-[#F4F5F6] dark:bg-[#0b0b0c] border border-black/10 dark:border-white/10 text-[#0b0b0c] dark:text-white hover:bg-[#00ff66] hover:text-[#0b0b0c] transition-colors cursor-pointer"
                    >
                      {m.size}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
