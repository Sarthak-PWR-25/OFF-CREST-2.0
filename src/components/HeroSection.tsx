import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CAMPAIGN_IMAGES } from '../data/catalog';

interface HeroSectionProps {
  onOpenFitFinder: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenFitFinder }) => {
  return (
    <section id="top" className="relative bg-[#080808] border-b border-white/10 overflow-hidden">
      {/* Immersive Edge-to-Edge Fashion Campaign Canvas */}
      <div className="relative min-h-[78vh] lg:min-h-[86vh] w-full flex flex-col justify-end">
        {/* Full-Bleed Campaign Photography */}
        <img
          src={CAMPAIGN_IMAGES.hero}
          alt="OFF CREST Drop 04 model wearing matte black Pitlane hoodie beside widebody charcoal coupe in concrete pit garage"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-[62%_center]"
        />

        {/* Directional Multi-Layer Contrast Scrims for High-Legibility Typography */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/65 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-[#080808]/30 pointer-events-none"
          aria-hidden="true"
        />

        {/* Subtle Motorsport Track-Sector Hairline Marker */}
        <div
          className="hidden lg:flex absolute top-8 right-12 items-center gap-4 text-[11px] font-mono tracking-[0.18em] text-[#A1A1A1]"
          aria-hidden="true"
        >
          <span>GRID 04</span>
          <span className="w-12 h-[1px] bg-white/25" />
          <span className="text-[#F5F5F5]">35.6762° N</span>
        </div>

        {/* Asymmetrical Foreground Typography & CTA Block */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pt-28 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex items-center gap-3 text-xs font-mono tracking-[0.14em] text-[#A1A1A1] mb-4"
              >
                <span className="text-[#FF2323] font-semibold">DROP 04</span>
                <span aria-hidden="true">/</span>
                <span>INK &amp; HORSEPOWER</span>
                <span aria-hidden="true">/</span>
                <span>APEX SYNDICATE</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                className="font-display text-[4rem] sm:text-[5.75rem] lg:text-[7.5rem] leading-[0.87] tracking-[0.015em] text-[#F5F5F5] mb-6"
                style={{ textWrap: 'balance' }}
              >
                Engineered for Street.
                <br />
                Drawn from the Grid.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                className="text-[#D4D4D4] text-base sm:text-lg leading-relaxed max-w-xl mb-8"
              >
                Heavyweight 280–460 GSM garments fused with original hand-inked comic storyboards and endurance
                paddock discipline. Built strictly in-house.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
                className="flex flex-wrap items-center gap-5"
              >
                <a
                  href="#collection"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#FF2323] hover:bg-[#E01B1B] text-[#F5F5F5] font-semibold text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F5F5F5]"
                >
                  <span>Shop Drop 04</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenFitFinder}
                  className="inline-flex items-center gap-2 py-3 text-sm font-medium text-[#F5F5F5] hover:text-[#FF2323] border-b border-white/30 hover:border-[#FF2323] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Calculate Your Fit</span>
                </button>
              </motion.div>
            </div>

            {/* Quiet Look Credit tucked on the bottom right */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              className="lg:col-span-4 lg:text-right border-t lg:border-t-0 border-white/15 pt-4 lg:pt-0"
            >
              <p className="text-[11px] font-mono tracking-wider text-[#A1A1A1]">FEATURED SILHOUETTE</p>
              <p className="text-sm font-medium text-[#F5F5F5] mt-1">
                Pitlane 460 Boxy Hoodie · Paddock Cargo
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Architectural 4-Column Motorsport Specification Strip */}
      <div className="bg-[#0B0B0B] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          <div className="lg:border-r border-white/10 lg:pr-6">
            <p className="text-[11px] font-mono tracking-wider text-[#A1A1A1] mb-1">FABRIC WEIGHT</p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F5] tabular-nums">280 – 460 GSM</p>
          </div>
          <div className="lg:border-r border-white/10 lg:pr-6">
            <p className="text-[11px] font-mono tracking-wider text-[#A1A1A1] mb-1">ART DIRECTION</p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F5]">100% In-House Ink</p>
          </div>
          <div className="lg:border-r border-white/10 lg:pr-6">
            <p className="text-[11px] font-mono tracking-wider text-[#A1A1A1] mb-1">CUT ARCHITECTURE</p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F5]">Engineered Boxy</p>
          </div>
          <div>
            <p className="text-[11px] font-mono tracking-wider text-[#A1A1A1] mb-1">DISPATCH &amp; EXCHANGE</p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F5] tabular-nums">
              24H Express · 14D Return
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
