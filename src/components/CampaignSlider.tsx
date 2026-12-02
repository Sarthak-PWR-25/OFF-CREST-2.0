import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES, ProductCategory } from '../data/catalog';

interface CampaignSliderProps {
  onShopCollection: (category: 'All' | ProductCategory) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export const CampaignSlider: React.FC<CampaignSliderProps> = ({ onShopCollection }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative border-b border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#141416] overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(circle at top right, rgba(0, 255, 102, 0.08), transparent 55%)',
      }}
      aria-label="Featured Campaign Slider"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Left Systematic Hero Copy */}
        <div className="md:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-4">
                {slide.collectionTitle}
              </span>

              <h1
                className="font-display font-extrabold text-5xl sm:text-6xl xl:text-[5.25rem] leading-[0.84] tracking-[-0.06em] uppercase text-[#0b0b0c] dark:text-white mb-5 whitespace-pre-line"
                style={{ textWrap: 'balance' }}
              >
                {slide.headline}
              </h1>

              <p className="text-sm text-[#6B7280] dark:text-white/50 max-w-md leading-relaxed mb-7">
                Precision structured canvas, 280–460 GSM custom fleece, and original halftone ink drafted in-house.
              </p>

              <button
                type="button"
                onClick={() => onShopCollection(slide.targetCategory)}
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:hover:bg-white dark:text-[#0b0b0c] font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Access Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators & Prev/Next Controls */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-black/10 dark:border-white/10">
            <div className="flex items-center gap-2" role="tablist" aria-label="Campaign slides">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View campaign slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-[2px] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-10 bg-[#008F39] dark:bg-[#00ff66]'
                        : 'w-5 bg-black/20 dark:bg-white/25 hover:bg-black/50 dark:hover:bg-white/60'
                    }`}
                  />
                );
              })}
              <span className="ml-2 font-mono text-[11px] text-[#6B7280] dark:text-white/45 tabular-nums">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous campaign slide"
                className="p-2 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white hover:border-[#008F39] dark:hover:border-[#00ff66] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next campaign slide"
                className="p-2 border border-black/15 dark:border-white/15 text-[#0b0b0c] dark:text-white hover:border-[#008F39] dark:hover:border-[#00ff66] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Campaign Frame */}
        <div className="md:col-span-5 relative min-h-[280px] sm:min-h-[360px] md:min-h-full border-t md:border-t-0 md:border-l border-black/10 dark:border-white/10 bg-[#0b0b0c] overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={slide.headline.replace('\n', ' ')}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0.35, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.75, ease: EASE }}
              className={`absolute inset-0 w-full h-full object-cover ${slide.mobileObjectPos} md:object-center grayscale-[35%] group-hover:grayscale-0 transition-all duration-500`}
            />
          </AnimatePresence>
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/80 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#00ff66]">
            {slide.collectionTitle}
          </span>
        </div>
      </div>
    </section>
  );
};
