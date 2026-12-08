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
      className="py-10 lg:py-14 bg-[#F6F5F0] dark:bg-[#0E0E10] transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="relative w-full min-h-[64vh] lg:min-h-[74vh] rounded-3xl bg-[#0E0E10] overflow-hidden flex items-end shadow-xl">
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
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              );
            })}
          </div>

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/90 via-[#0E0E10]/35 to-[#0E0E10]/15 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full px-6 sm:px-10 lg:px-12 py-10 lg:py-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D00] font-semibold mb-3">
                Season 04 Motion Campaign · {currentFrame.label}
              </p>
              <h2
                className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight uppercase text-[#F6F5F0] leading-[0.88] mb-6"
                style={{ textWrap: 'balance' }}
              >
                Built Beyond the Season
              </h2>
              <button
                type="button"
                onClick={() => onShopCollection('Jackets')}
                className="btn-interactive coloros-btn-primary inline-flex items-center gap-3 px-7 py-4 rounded-full text-xs font-bold uppercase tracking-[0.16em] cursor-pointer"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>

            <div className="flex items-center gap-3 self-start md:self-end">
              <span
                className="glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-[11px] uppercase tracking-wider text-[#F6F5F0]"
                aria-label="Muted playback"
              >
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Muted</span>
              </span>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause campaign playback' : 'Play campaign playback'}
                className="btn-interactive glass-pill inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-[#FF4D00] border border-white/25 hover:border-[#FF4D00] text-xs uppercase tracking-wider text-[#F6F5F0] hover:text-[#0E0E10] cursor-pointer"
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
        </div>
      </div>
    </section>
  );
};
