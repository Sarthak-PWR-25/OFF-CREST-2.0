import React, { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORY_SHOWCASES, ProductCategory } from '../data/catalog';

interface CategoryCarouselProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({ onSelectCategory }) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const draggedDistanceRef = useRef(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollButtons = () => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 10);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  const scrollByStep = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(240, Math.round(el.clientWidth * 0.55));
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

  return (
    <section
      aria-label="Shop by Category"
      className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200"
    >
      {/* Variation 6 Tag Row Filter Strip */}
      <div className="px-5 sm:px-8 py-4 border-b border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_SHOWCASES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border border-black/20 dark:border-white/25 text-[#4B5563] dark:text-white/55 hover:border-[#008F39] dark:hover:border-[#00ff66] hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!canScrollPrev}
            aria-label="Scroll categories left"
            className="p-1.5 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white disabled:opacity-30 hover:border-[#00ff66] transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!canScrollNext}
            aria-label="Scroll categories right"
            className="p-1.5 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white disabled:opacity-30 hover:border-[#00ff66] transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontally Scrollable Visual Category Cards */}
      <div
        ref={railRef}
        onScroll={updateScrollButtons}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className="flex gap-px bg-black/10 dark:bg-white/10 overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none no-scrollbar"
      >
        {CATEGORY_SHOWCASES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              if (draggedDistanceRef.current > 8) return;
              onSelectCategory(cat.id);
            }}
            onDragStart={(e) => e.preventDefault()}
            className="group text-left snap-start shrink-0 w-[44vw] sm:w-[30vw] md:w-[24vw] lg:w-[220px] xl:flex-1 bg-[#FFFFFF] dark:bg-[#141416] hover:bg-[#F4F5F6] dark:hover:bg-[#1c1c1f] p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00ff66]"
          >
            <div className="relative aspect-[3/4] w-full bg-[#0b0b0c] overflow-hidden mb-3">
              <img
                src={cat.image}
                alt={cat.title}
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-400 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute top-2 right-2 p-1.5 bg-[#0b0b0c]/85 text-[#00ff66] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0b0b0c] dark:text-white group-hover:text-[#008F39] dark:group-hover:text-[#00ff66] truncate">
                {cat.title}
              </h3>
              <span className="font-mono text-[10px] text-[#6B7280] dark:text-white/40 tabular-nums">
                {cat.number}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
