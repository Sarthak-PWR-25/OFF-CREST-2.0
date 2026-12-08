import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from 'lucide-react';
import { GarmentSize, Product, formatINR } from '../data/catalog';
import { LazyImage } from './LazyImage';

interface ProductRailProps {
  title?: string;
  eyebrow?: string;
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize) => void;
  onViewAll?: () => void;
}

export const ProductRail: React.FC<ProductRailProps> = ({
  title = 'New Arrivals',
  eyebrow = 'Drop 04 Fresh Silhouettes',
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onViewAll,
}) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const draggedDistanceRef = useRef(0);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const pct = Math.min(100, Math.max(0, (el.scrollLeft / max) * 100));
    setScrollProgress(pct);
    setCanPrev(el.scrollLeft > 12);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
  };

  const scrollByStep = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = railRef.current;
    if (!el || e.button !== 0) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX;
    scrollStartRef.current = el.scrollLeft;
    draggedDistanceRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !railRef.current) return;
    e.preventDefault();
    const dx = e.pageX - startXRef.current;
    draggedDistanceRef.current = Math.abs(dx);
    railRef.current.scrollLeft = scrollStartRef.current - dx;
  };

  const stopDrag = () => {
    isDraggingRef.current = false;
  };

  const defaultSize = (product: Product): GarmentSize => {
    const l = product.measurements.find((m) => m.size === 'L');
    return l ? 'L' : product.measurements[0].size;
  };

  return (
    <section
      aria-label={title}
      className="py-16 lg:py-24 bg-[#F6F5F0] dark:bg-[#0E0E10] transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-2">
              {eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-none">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="btn-interactive coloros-btn-surface px-4 py-2 rounded-full text-xs uppercase tracking-[0.12em] font-semibold text-[#0E0E10] dark:text-[#F6F5F0] hover:text-[#D93800] dark:hover:text-[#FF4D00] cursor-pointer"
              >
                View All ({products.length})
              </button>
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={!canPrev}
                aria-label="Previous new arrivals"
                className="btn-interactive coloros-btn-surface p-2.5 rounded-full text-[#0E0E10] dark:text-[#F6F5F0] disabled:opacity-30 hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer disabled:cursor-default"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={!canNext}
                aria-label="Next new arrivals"
                className="btn-interactive coloros-btn-surface p-2.5 rounded-full text-[#0E0E10] dark:text-[#F6F5F0] disabled:opacity-30 hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer disabled:cursor-default"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          className="flex gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing select-none no-scrollbar"
        >
          {products.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group snap-start shrink-0 w-[44vw] sm:w-[42vw] md:w-[31vw] lg:w-[calc((100%-72px)/4)] flex flex-col min-w-0 transition-transform duration-300 ease-out hover:-translate-y-1.5"
              >
                <div className="relative aspect-[3/4] w-full rounded-2xl bg-[#17171A] overflow-hidden mb-3.5 shadow-sm group-hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,0.5)] transition-shadow duration-300">
                  <button
                    type="button"
                    onClick={() => {
                      if (draggedDistanceRef.current > 8) return;
                      onSelectProduct(product);
                    }}
                    onDragStart={(e) => e.preventDefault()}
                    aria-label={`View ${product.name}`}
                    className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
                  >
                    <span
                      className={`block w-full h-full transition-opacity duration-500 ease-out ${
                        product.secondaryImage ? 'group-hover:opacity-0' : ''
                      }`}
                    >
                      <LazyImage
                        src={product.image}
                        alt={product.name}
                        draggable={false}
                        className={product.secondaryImage ? '' : 'group-hover:scale-[1.04]'}
                      />
                    </span>
                    {product.secondaryImage && (
                      <span className="absolute inset-0 block w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
                        <LazyImage
                          src={product.secondaryImage}
                          alt={`${product.name} alternate view`}
                          draggable={false}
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

                  <div className="hidden sm:flex glass-pill absolute inset-x-2.5 bottom-2.5 rounded-xl bg-[#0E0E10]/65 border border-white/20 px-3 py-2 items-center justify-between gap-2 translate-y-4 opacity-0 blur-[6px] group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-none group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:blur-none transition-all duration-300 ease-out">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickAdd(product, defaultSize(product));
                      }}
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#F6F5F0] hover:text-[#FF4D00] transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add ({defaultSize(product)})</span>
                    </button>
                    <div className="flex items-center gap-1">
                      {product.measurements.slice(0, 4).map((m) => (
                        <button
                          key={m.size}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickAdd(product, m.size);
                          }}
                          aria-label={`Quick add ${product.name} size ${m.size}`}
                          className="min-w-[24px] h-6 px-1 rounded-md text-[10px] text-[#F6F5F0] bg-white/10 hover:bg-[#FF4D00] hover:text-[#0E0E10] hover:scale-105 active:scale-95 font-semibold transition-all duration-200 cursor-pointer"
                        >
                          {m.size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm sm:text-[15px] font-semibold text-[#0E0E10] dark:text-[#F6F5F0] truncate">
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

                <div className="sm:hidden mt-2">
                  <button
                    type="button"
                    onClick={() => onQuickAdd(product, defaultSize(product))}
                    className="btn-interactive coloros-btn-surface w-full py-2.5 rounded-[14px] hover:bg-[#FF4D00] hover:text-[#0E0E10] text-[11px] uppercase tracking-wider font-semibold text-[#0E0E10] dark:text-[#F6F5F0] cursor-pointer"
                  >
                    Quick Add ({defaultSize(product)})
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-4">
          <div className="flex-1 h-[3px] rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#FF4D00] transition-all duration-150"
              style={{ width: `${Math.max(22, scrollProgress)}%` }}
            />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#575652] dark:text-[#A8A7A1] tabular-nums">
            Drag or Swipe
          </span>
        </div>
      </div>
    </section>
  );
};
