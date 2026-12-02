import React, { useState, useEffect } from 'react';
import { ArrowRight, Pause, Play, VolumeX } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CAMPAIGN_IMAGES, ProductCategory } from '../data/catalog';

interface VideoCampaignProps {
  onShopCollection: (category: 'All' | ProductCategory) => void;
}

const CAMPAIGN_FRAMES = [
  {
    image: CAMPAIGN_IMAGES.heroStudio,
    alt: 'OFF CREST Drop 04 studio campaign showcasing structured canvas jackets',
    label: '01 · Atelier Outerwear Film',
  },
  {
    image: CAMPAIGN_IMAGES.heroMidnight,
    alt: 'OFF CREST midnight parking deck streetwear motion lookbook',
    label: '02 · Midnight Telemetry Loop',
  },
];

export const VideoCampaign: React.FC<VideoCampaignProps> = ({ onShopCollection }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % CAMPAIGN_FRAMES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  const currentFrame = CAMPAIGN_FRAMES[frameIndex];

  return (
    <section
      aria-label="Cinematic Campaign Film"
      className="relative w-full min-h-[360px] sm:min-h-[420px] bg-[#0b0b0c] overflow-hidden flex items-end border-b border-black/10 dark:border-white/10"
    >
      <div className="absolute inset-0 overflow-hidden">
        {CAMPAIGN_FRAMES.map((frame, idx) => {
          const active = idx === frameIndex;
          return (
            <motion.img
              key={frame.label}
              src={frame.image}
              alt={frame.alt}
              referrerPolicy="no-referrer"
              initial={false}
              animate={{
                opacity: active ? 1 : 0,
                scale: active && isPlaying && !prefersReducedMotion ? 1.07 : 1,
              }}
              transition={{
                opacity: { duration: 1.0, ease: 'easeInOut' },
                scale: { duration: 5.2, ease: 'linear' },
              }}
              className="absolute inset-0 w-full h-full object-cover object-center grayscale-[30%]"
            />
          );
        })}
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/95 via-[#0b0b0c]/45 to-[#0b0b0c]/25 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 py-8 sm:py-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00ff66] block mb-2.5">
            Season 04 Motion · {currentFrame.label}
          </span>
          <h2
            className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase text-white leading-[0.86] mb-5"
            style={{ textWrap: 'balance' }}
          >
            Built Beyond the Season
          </h2>
          <button
            type="button"
            onClick={() => onShopCollection('Jackets')}
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#00ff66] hover:bg-white text-[#0b0b0c] font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>Shop the Collection</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-end">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0b0b0c]/85 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/60"
            aria-label="Muted playback"
          >
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Muted</span>
          </span>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause campaign playback' : 'Play campaign playback'}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#0b0b0c]/90 hover:bg-[#00ff66] hover:text-[#0b0b0c] border border-white/20 font-mono text-[10px] uppercase tracking-wider text-white transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
