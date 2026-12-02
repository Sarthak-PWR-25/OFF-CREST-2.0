import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CATEGORY_SHOWCASES, ProductCategory } from '../data/catalog';

interface ImmersiveCollectionsProps {
  onShopCollection: (category: ProductCategory) => void;
}

export const ImmersiveCollections: React.FC<ImmersiveCollectionsProps> = ({ onShopCollection }) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const draggedDistanceRef = useRef(0);

  const [activeIdx, setActiveIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(20);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const pct = Math.min(100, Math.max(20, (el.scrollLeft / maxScroll) * 100));
    setProgressPct(pct);
    setCanPrev(el.scrollLeft > 12);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
    const approx = Math.round((el.scrollLeft / maxScroll) * (CATEGORY_SHOWCASES.length - 1));
    setActiveIdx(Math.max(0, Math.min(CATEGORY_SHOWCASES.length - 1, approx)));
  };

  const scrollByStep = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.78));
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
      id="collections"
      aria-label="Immersive Collections Showcase"
      className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200"
    >
      {/* Top Header + Controls */}
      <div className="px-5 sm:px-8 py-6 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            Collection Showcase
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-none">
            The Edit — Drop 04
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] text-[#6B7280] dark:text-white/50 tabular-nums">
            0{activeIdx + 1} / 0{CATEGORY_SHOWCASES.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="Previous collection"
              className="p-2 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white disabled:opacity-30 hover:border-[#00ff66] transition-colors cursor-pointer disabled:cursor-default"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label="Next collection"
              className="p-2 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white disabled:opacity-30 hover:border-[#00ff66] transition-colors cursor-pointer disabled:cursor-default"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Drag & Snap Collection Panels (partial next panel visible) */}
      <div
        ref={railRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className="flex gap-px bg-black/10 dark:bg-white/10 overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none no-scrollbar"
      >
        {CATEGORY_SHOWCASES.map((col) => (
          <article
            key={col.id}
            className="group snap-start shrink-0 w-[85%] sm:w-[76%] bg-[#FFFFFF] dark:bg-[#141416] hover:bg-[#F4F5F6] dark:hover:bg-[#1c1c1f] grid grid-cols-1 md:grid-cols-12 transition-colors"
          >
            <div className="md:col-span-7 relative aspect-[4/3] md:aspect-auto md:min-h-[340px] bg-[#0b0b0c] overflow-hidden">
              <img
                src={col.image}
                alt={col.title}
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-black/10 dark:border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-display font-extrabold text-4xl text-[#D1D5DB] dark:text-white/15 leading-none tabular-nums">
                  {col.number}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#008F39] dark:text-[#00ff66] tabular-nums">
                  {col.count} {col.count === 1 ? 'Piece' : 'Pieces'}
                </span>
              </div>

              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-[0.9] mb-3">
                  {col.title}
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed mb-6">
                  {col.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (draggedDistanceRef.current > 8) return;
                    onShopCollection(col.id);
                  }}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:hover:bg-white dark:text-[#0b0b0c] font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Progress Bar */}
      <div className="px-5 sm:px-8 py-3 border-t border-black/10 dark:border-white/10 flex items-center gap-4">
        <div className="flex-1 h-[2px] bg-black/10 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#008F39] dark:bg-[#00ff66] transition-all duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/40">
          {CATEGORY_SHOWCASES[activeIdx]?.title}
        </span>
      </div>
    </section>
  );
};
