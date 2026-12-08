import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES, ProductCategory } from '../data/catalog';
import { useImageLoader } from '../hooks/useImageLoader';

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
  const upcomingSlide = HERO_SLIDES[(activeIndex + 1) % HERO_SLIDES.length];
  const { isLoaded } = useImageLoader(slide.image, { preload: true });
  useImageLoader(upcomingSlide.image, { preload: true });

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="py-6 lg:py-10 bg-[#F6F5F0] dark:bg-[#0E0E10] transition-colors duration-300"
      aria-label="Featured Campaign Slider"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch min-h-[72vh] lg:min-h-[78vh]">
        {/* Left 7 Columns: Soft Rounded Editorial Media Frame */}
        <div className="lg:col-span-7 relative min-h-[50vh] lg:min-h-full rounded-3xl bg-[#17171A] overflow-hidden shadow-lg">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-[#1B1B20] transition-opacity duration-500 ease-out ${
              isLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,77,0,0.2),transparent_58%),radial-gradient(circle_at_75%_75%,rgba(255,255,255,0.1),transparent_60%)] blur-xl scale-110 animate-pulse" />
          </div>

          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={slide.headline.replace('\n', ' ')}
              loading={activeIndex === 0 ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
              animate={
                isLoaded
                  ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
                  : { opacity: 0, scale: 1.06, filter: 'blur(10px)' }
              }
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.75, ease: EASE }}
              className={`absolute inset-0 w-full h-full object-cover ${slide.mobileObjectPos} md:object-center`}
            />
          </AnimatePresence>

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/70 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex items-center justify-between gap-4 z-10">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F6F5F0]">
              0{activeIndex + 1} / 0{HERO_SLIDES.length} · {slide.collectionTitle}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous campaign slide"
                className="btn-interactive glass-pill p-2.5 rounded-full bg-white/15 hover:bg-[#FF4D00] border border-white/25 hover:border-[#FF4D00] text-[#F6F5F0] hover:text-[#0E0E10] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next campaign slide"
                className="btn-interactive glass-pill p-2.5 rounded-full bg-white/15 hover:bg-[#FF4D00] border border-white/25 hover:border-[#FF4D00] text-[#F6F5F0] hover:text-[#0E0E10] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Seamless Borderless Editorial Panel */}
        <div className="lg:col-span-5 py-4 lg:py-10 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#575652] dark:text-[#A8A7A1]">
            <span>Autumn / Winter 2026</span>
            <span className="font-mono text-[#D93800] dark:text-[#FF4D00] font-semibold">Drop 04</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.48, ease: EASE }}
              className="my-8 lg:my-0"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-4">
                {slide.collectionTitle}
              </p>

              <h1
                className="font-display font-extrabold text-[3.5rem] sm:text-[4.5rem] xl:text-[5.5rem] leading-[0.88] tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] mb-8 whitespace-pre-line"
                style={{ textWrap: 'balance' }}
              >
                {slide.headline}
              </h1>

              <button
                type="button"
                onClick={() => onShopCollection(slide.targetCategory)}
                className="btn-interactive coloros-btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.16em] cursor-pointer"
              >
                <span>Shop This Drop</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          </AnimatePresence>

          {/* ColorOS Squircle Indicator Buttons */}
          <div className="pt-6 border-t border-black/[0.07] dark:border-white/[0.08] grid grid-cols-3 gap-3">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`btn-interactive text-left p-3 rounded-[18px] transition-all cursor-pointer ${
                    isActive
                      ? 'coloros-btn-surface border-[#FF4D00]/45 text-[#0E0E10] dark:text-[#F6F5F0] ring-1 ring-[#FF4D00]/25'
                      : 'border border-transparent text-[#575652] dark:text-[#A8A7A1] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0]'
                  }`}
                >
                  <span className="font-mono text-[10px] block text-[#D93800] dark:text-[#FF4D00] mb-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-medium block truncate">
                    {s.collectionTitle.split('—')[1]?.trim() ?? s.collectionTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
