import React, { RefObject, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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

interface ImmersiveCollectionsProps {
  onShopCollection: (category: ProductCategory) => void;
}

const SHUFFLE_ROTATIONS = [-7.5, 6, -5.5, 7, -4.5];

const railVariants = {
  hidden: {},
  visible: {},
};

const passthroughVariants = {
  hidden: {},
  visible: {},
};

const shuffleCardVariants = {
  hidden: (index: number) => ({
    opacity: 0,
    scale: 0.86,
    rotate: SHUFFLE_ROTATIONS[index % SHUFFLE_ROTATIONS.length],
    x: -36 - index * 10,
    y: 26 + (index % 2 === 0 ? 10 : -6),
  }),
  visible: (index: number) => ({
    opacity: 1,
    scale: 1,
    rotate: 0,
    x: 0,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: Math.max(150, 195 - index * 7),
      damping: 20 + index * 0.8,
      mass: 0.8 + index * 0.05,
      delay: 0.04 + Math.pow(index, 0.88) * 0.11,
    },
  }),
};

interface CollectionCardProps {
  col: CategoryShowcase;
  index: number;
  railRef: RefObject<HTMLDivElement | null>;
  cardSkew: MotionValue<number>;
  prefersReducedMotion: boolean | null;
  wasDragged: () => boolean;
  onShopCollection: (category: ProductCategory) => void;
}

const CollectionCard: React.FC<CollectionCardProps> = ({
  col,
  index,
  railRef,
  cardSkew,
  prefersReducedMotion,
  wasDragged,
  onShopCollection,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { scrollXProgress: cardProgress } = useScroll({
    container: railRef,
    target: cardRef,
    axis: 'x',
    offset: ['start end', 'end start'],
  });

  const smoothCardProgress = useSpring(cardProgress, {
    stiffness: 220,
    damping: 28,
    mass: 0.35,
  });

  const activeCardProgress = prefersReducedMotion ? cardProgress : smoothCardProgress;
  const imageParallax = useTransform(activeCardProgress, [0, 1], ['-6%', '6%']);
  const cardScale = useTransform(activeCardProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  return (
    <div
      ref={cardRef}
      className="shrink-0 w-[82vw] sm:w-[62vw] md:w-[70vw] lg:w-[58vw] xl:w-[48vw] max-w-[780px]"
    >
      <motion.div
        variants={passthroughVariants}
        style={
          prefersReducedMotion
            ? undefined
            : { skewX: cardSkew, scale: cardScale, willChange: 'transform' }
        }
      >
        <motion.article
          variants={prefersReducedMotion ? undefined : shuffleCardVariants}
          custom={index}
          whileHover={
            prefersReducedMotion
              ? undefined
              : { y: -6, transition: { type: 'spring', stiffness: 320, damping: 24 } }
          }
          onDragStart={(e) => e.preventDefault()}
          className="group w-full rounded-2xl lg:rounded-3xl overflow-hidden bg-white/[0.04] hover:bg-white/[0.07] backdrop-blur-xl border border-white/[0.1] hover:border-[#FF4D00]/45 flex flex-col md:grid md:grid-cols-12 md:h-[440px] lg:h-[500px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] hover:shadow-[0_32px_70px_-18px_rgba(255,77,0,0.2)] transition-[background-color,border-color,box-shadow] duration-500"
        >
          <div className="aspect-[3/4] md:aspect-auto md:col-span-7 md:h-full w-full relative overflow-hidden bg-[#1D1D21]">
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: imageParallax, scale: 1.12, willChange: 'transform' }
              }
              className="w-full h-full"
            >
              <LazyImage
                src={col.image}
                alt={col.title}
                draggable={false}
                className="group-hover:scale-[1.06] group-hover:brightness-105"
              />
            </motion.div>
            <div
              className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0E0E10]/55 group-hover:backdrop-blur-[1.5px] transition-all duration-500 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          <div className="p-6 md:col-span-5 md:p-9 lg:p-11 flex-1 flex flex-col justify-between gap-4">
            <div>
              <span className="font-mono md:font-display md:font-extrabold text-xs md:text-5xl lg:text-6xl text-[#FF4D00] md:text-[#2A2A2F] md:group-hover:text-[#FF4D00]/40 transition-colors duration-500 leading-none tabular-nums">
                {col.number}
              </span>
            </div>

            <div>
              <h3 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl tracking-tight uppercase text-[#F6F5F0] leading-[0.92] mb-5 md:mb-7 transition-transform duration-500 group-hover:translate-x-1">
                {col.title}
              </h3>
              <button
                type="button"
                onClick={() => {
                  if (wasDragged()) return;
                  onShopCollection(col.id);
                }}
                className="btn-interactive coloros-btn-primary inline-flex items-center justify-center gap-2.5 w-full md:w-auto px-6 lg:px-7 py-3 lg:py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
              >
                <span>Shop Now</span>
                <ArrowRight
                  className="w-3.5 h-3.5 lg:w-4 lg:h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </motion.article>
      </motion.div>
    </div>
  );
};

export const ImmersiveCollections: React.FC<ImmersiveCollectionsProps> = ({ onShopCollection }) => {
  const prefersReducedMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const { scrollX, scrollXProgress } = useScroll({ container: railRef });
  const smoothProgress = useSpring(scrollXProgress, {
    stiffness: 220,
    damping: 28,
    mass: 0.35,
  });
  const activeProgress = prefersReducedMotion ? scrollXProgress : smoothProgress;

  const pixelVelocity = useVelocity(scrollX);
  const smoothVelocity = useSpring(pixelVelocity, {
    stiffness: 300,
    damping: 32,
    mass: 0.25,
  });
  const cardSkew = useTransform(smoothVelocity, [-2400, 0, 2400], [2.0, 0, -2.0]);
  const progressScaleX = useTransform(activeProgress, [0, 1], [0.18, 1]);

  const { railHandlers, scrollByStep, wasDragged } = useMomentumScroll(railRef, {
    momentumFactor: 0.34,
    dragThresholdPx: 8,
    stiffness: 135,
    damping: 24,
    mass: 0.45,
  });

  const syncScrollMeta = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useMotionValueEvent(scrollXProgress, 'change', (latest) => {
    const approxIdx = Math.round(latest * (CATEGORY_SHOWCASES.length - 1));
    setActiveIdx(Math.max(0, Math.min(CATEGORY_SHOWCASES.length - 1, approxIdx)));
    syncScrollMeta();
  });

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    syncScrollMeta();
    const ro = new ResizeObserver(syncScrollMeta);
    ro.observe(el);
    return () => ro.disconnect();
  }, [syncScrollMeta]);

  return (
    <section
      id="collections"
      className="py-16 lg:py-24 bg-[#0E0E10] text-[#F6F5F0]"
      aria-label="Immersive Collections Showcase"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 flex items-end justify-between gap-4 mb-4 lg:mb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF4D00] font-semibold mb-1.5 lg:mb-2">
            Signature Collection Showcase
          </p>
          <h2 className="font-display font-extrabold text-4xl lg:text-5xl xl:text-6xl tracking-tight uppercase text-[#F6F5F0] leading-none">
            The Edit — Drop 04
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByStep(-1, 0.72)}
            disabled={!canScrollPrev}
            aria-label="Previous collection"
            className="btn-interactive glass-pill p-2.5 lg:p-3 rounded-full bg-white/10 hover:bg-[#FF4D00] border border-white/20 hover:border-[#FF4D00] text-[#F6F5F0] hover:text-[#0E0E10] disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1, 0.72)}
            disabled={!canScrollNext}
            aria-label="Next collection"
            className="btn-interactive glass-pill p-2.5 lg:p-3 rounded-full bg-white/10 hover:bg-[#FF4D00] border border-white/20 hover:border-[#FF4D00] text-[#F6F5F0] hover:text-[#0E0E10] disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <motion.div
        ref={railRef}
        variants={prefersReducedMotion ? undefined : railVariants}
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'visible'}
        viewport={{ once: true, amount: 0.15 }}
        {...railHandlers}
        className="flex gap-4 md:gap-6 lg:gap-8 overflow-x-auto touch-pan-y overscroll-x-contain px-5 lg:px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))] pt-5 pb-8 cursor-grab active:cursor-grabbing select-none no-scrollbar"
      >
        {CATEGORY_SHOWCASES.map((col, index) => (
          <CollectionCard
            key={col.id}
            col={col}
            index={index}
            railRef={railRef}
            cardSkew={cardSkew}
            prefersReducedMotion={prefersReducedMotion}
            wasDragged={wasDragged}
            onShopCollection={onShopCollection}
          />
        ))}
      </motion.div>

      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 mt-1 lg:mt-2 flex items-center gap-4">
        <div className="flex-1 h-[3px] rounded-full bg-white/15 overflow-hidden">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
            className="h-full w-full rounded-full bg-[#FF4D00]"
          />
        </div>
        <div className="flex items-center gap-3 font-mono text-xs text-[#A8A7A1] tabular-nums shrink-0">
          <span className="hidden sm:inline text-[#F6F5F0]/80">
            {CATEGORY_SHOWCASES[activeIdx]?.title}
          </span>
          <span>
            0{activeIdx + 1} / 0{CATEGORY_SHOWCASES.length}
          </span>
        </div>
      </div>
    </section>
  );
};
