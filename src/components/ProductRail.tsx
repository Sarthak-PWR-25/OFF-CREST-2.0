import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from 'lucide-react';
import { GarmentSize, Product, formatINR } from '../data/catalog';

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
  eyebrow = 'Drop 04 Index',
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
    const step = Math.max(260, Math.round(el.clientWidth * 0.7));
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
      className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200"
    >
      {/* Header + Controls */}
      <div className="px-5 sm:px-8 py-6 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            {eyebrow}
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-none">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] border-b border-current pb-0.5 transition-colors cursor-pointer"
            >
              View All ({products.length})
            </button>
          )}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="Previous new arrivals"
              className="p-2 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white disabled:opacity-30 hover:border-[#00ff66] transition-colors cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label="Next new arrivals"
              className="p-2 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white disabled:opacity-30 hover:border-[#00ff66] transition-colors cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Hairline-Divided Horizontal Snap Rail */}
      <div
        ref={railRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className="flex gap-px bg-black/10 dark:bg-white/10 overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none no-scrollbar"
      >
        {products.map((product) => {
          const isWishlisted = wishlistIds.includes(product.id);
          return (
            <article
              key={product.id}
              className="group snap-start shrink-0 w-[62vw] sm:w-[40vw] md:w-[33%] xl:w-[32%] bg-[#FFFFFF] dark:bg-[#141416] hover:bg-[#F4F5F6] dark:hover:bg-[#1c1c1f] p-5 flex flex-col min-w-0 transition-colors"
            >
              <div className="relative aspect-square w-full bg-[#0b0b0c] overflow-hidden mb-4">
                <button
                  type="button"
                  onClick={() => {
                    if (draggedDistanceRef.current > 8) return;
                    onSelectProduct(product);
                  }}
                  onDragStart={(e) => e.preventDefault()}
                  aria-label={`View ${product.name}`}
                  className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00ff66]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-400 ease-out ${
                      product.secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.03]'
                    }`}
                  />
                  {product.secondaryImage && (
                    <img
                      src={product.secondaryImage}
                      alt={`${product.name} alternate view`}
                      referrerPolicy="no-referrer"
                      draggable={false}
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

                <div className="hidden sm:flex absolute inset-x-0 bottom-0 bg-[#0b0b0c]/95 border-t border-white/15 px-3 py-2 items-center justify-between gap-2 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-200">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product, defaultSize(product));
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider font-semibold text-white hover:text-[#00ff66] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3 h-3" aria-hidden="true" />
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
                        className="min-w-[22px] h-5 px-1 font-mono text-[10px] text-white bg-[#1c1c1f] hover:bg-[#00ff66] hover:text-[#0b0b0c] transition-colors cursor-pointer"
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
              <div className="flex items-baseline justify-between gap-2 mt-2">
                <h3 className="text-sm font-medium text-[#0b0b0c] dark:text-white truncate">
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

              <div className="sm:hidden mt-3">
                <button
                  type="button"
                  onClick={() => onQuickAdd(product, defaultSize(product))}
                  className="w-full py-2 bg-[#F4F5F6] dark:bg-[#0b0b0c] border border-black/10 dark:border-white/10 hover:bg-[#00ff66] hover:text-[#0b0b0c] font-mono text-[10px] uppercase tracking-wider font-medium text-[#0b0b0c] dark:text-white transition-colors cursor-pointer"
                >
                  Quick Add ({defaultSize(product)})
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="px-5 sm:px-8 py-3 border-t border-black/10 dark:border-white/10 flex items-center gap-4">
        <div className="flex-1 h-[2px] bg-black/10 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#008F39] dark:bg-[#00ff66] transition-all duration-150"
            style={{ width: `${Math.max(22, scrollProgress)}%` }}
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-white/40 tabular-nums">
          Drag or Swipe
        </span>
      </div>
    </section>
  );
};
