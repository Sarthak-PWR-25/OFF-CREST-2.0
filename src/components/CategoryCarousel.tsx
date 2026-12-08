import React, { RefObject, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { CATEGORY_SHOWCASES, CategoryShowcase, ProductCategory } from '../data/catalog';
import { useMomentumScroll } from '../hooks/useMomentumScroll';
import { LazyImage } from './LazyImage';

interface CategoryCarouselProps {
  onSelectCategory: (category: ProductCategory) => void;
}

interface CategoryCardProps {
  cat: CategoryShowcase;
  railRef: RefObject<HTMLDivElement | null>;
  cardSkew: MotionValue<number>;
  prefersReducedMotion: boolean | null;
  wasDragged: () => boolean;
  onSelectCategory: (category: ProductCategory) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  cat,
  railRef,
  cardSkew,
  prefersReducedMotion,
  wasDragged,
  onSelectCategory,
}) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const { scrollXProgress: cardProgress } = useScroll({
    container: railRef,
    target: cardRef,
    axis: 'x',
    offset: ['start end', 'end start'],
  });

  const smoothCardProgress = useSpring(cardProgress, {
    stiffness: 240,
    damping: 28,
    mass: 0.35,
  });

  const activeCardProgress = prefersReducedMotion ? cardProgress : smoothCardProgress;
  const imageParallax = useTransform(activeCardProgress, [0, 1], ['-6%', '6%']);
  const cardScale = useTransform(activeCardProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => {
        if (wasDragged()) return;
        onSelectCategory(cat.id);
      }}
      onDragStart={(e) => e.preventDefault()}
      className="group text-left shrink-0 w-[46vw] sm:w-[30vw] md:w-[23vw] lg:w-[calc((100%-80px)/5)] transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { skewX: cardSkew, scale: cardScale, willChange: 'transform' }
        }
        className="relative aspect-[3/4] w-full rounded-2xl bg-[#17171A] overflow-hidden shadow-sm group-hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,0.55)] transition-shadow duration-300"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: imageParallax, scale: 1.12, willChange: 'transform' }
          }
          className="w-full h-full"
        >
          <LazyImage
            src={cat.image}
            alt={cat.title}
            draggable={false}
            className="group-hover:scale-[1.06]"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/75 via-transparent to-transparent group-hover:backdrop-blur-[1.5px] transition-all duration-500 pointer-events-none"
          aria-hidden="true"
        />
        <span className="glass-pill absolute top-3 right-3 p-2.5 rounded-full bg-white/15 border border-white/25 text-[#F6F5F0] group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] group-hover:text-[#0E0E10] opacity-0 scale-75 blur-[4px] group-hover:opacity-100 group-hover:scale-100 group-hover:blur-none transition-all duration-300">
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        <span className="absolute bottom-3.5 left-4 font-display font-bold text-2xl tracking-wide uppercase text-[#F6F5F0] leading-none transition-transform duration-300 group-hover:translate-x-1">
          {cat.title}
        </span>
      </motion.div>
    </button>
  );
};

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({ onSelectCategory }) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const { scrollX, scrollXProgress } = useScroll({ container: railRef });
  const smoothProgress = useSpring(scrollXProgress, {
    stiffness: 260,
    damping: 30,
    mass: 0.35,
  });
  const activeProgress = prefersReducedMotion ? scrollXProgress : smoothProgress;

  // Pixel-based velocity so momentum lean feels consistent across screen widths
  const pixelVelocity = useVelocity(scrollX);
  const smoothVelocity = useSpring(pixelVelocity, {
    stiffness: 320,
    damping: 34,
    mass: 0.25,
  });
  const cardSkew = useTransform(smoothVelocity, [-2400, 0, 2400], [2.2, 0, -2.2]);
  const progressScaleX = useTransform(activeProgress, [0, 1], [0.18, 1]);

  const { railHandlers, scrollByStep, wasDragged } = useMomentumScroll(railRef, {
    momentumFactor: 0.32,
    dragThresholdPx: 8,
  });

  const updateScrollButtons = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useMotionValueEvent(scrollXProgress, 'change', () => {
    updateScrollButtons();
  });

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    updateScrollButtons();
    const ro = new ResizeObserver(updateScrollButtons);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateScrollButtons]);

  return (
    <section
      aria-label="Shop by Category"
      className="py-14 lg:py-20 bg-[#ECEAE2] dark:bg-[#131316] transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-1.5">
              Core Silhouettes
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-none">
              Shop by Category
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByStep(-1, 0.55)}
              disabled={!canScrollPrev}
              aria-label="Scroll categories left"
              className="btn-interactive coloros-btn-surface p-2.5 rounded-full text-[#0E0E10] dark:text-[#F6F5F0] disabled:opacity-30 hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1, 0.55)}
              disabled={!canScrollNext}
              aria-label="Scroll categories right"
              className="btn-interactive coloros-btn-surface p-2.5 rounded-full text-[#0E0E10] dark:text-[#F6F5F0] disabled:opacity-30 hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          {...railHandlers}
          className="flex gap-5 overflow-x-auto touch-pan-y overscroll-x-contain pb-3 cursor-grab active:cursor-grabbing select-none no-scrollbar"
        >
          {CATEGORY_SHOWCASES.map((cat) => (
            <CategoryCard
              key={cat.id}
              cat={cat}
              railRef={railRef}
              cardSkew={cardSkew}
              prefersReducedMotion={prefersReducedMotion}
              wasDragged={wasDragged}
              onSelectCategory={onSelectCategory}
            />
          ))}
        </div>

        <div className="mt-3 h-[2px] w-full rounded-full bg-[#0E0E10]/10 dark:bg-white/10 overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
            className="h-full w-full rounded-full bg-[#FF4D00]"
          />
        </div>
      </div>
    </section>
  );
};
