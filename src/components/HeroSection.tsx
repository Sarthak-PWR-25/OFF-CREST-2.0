import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { CAMPAIGN_IMAGES } from '../data/catalog';

const EASE = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="relative bg-[#080808] border-b border-black/10 dark:border-white/10 overflow-hidden">
      {/* Immersive Edge-to-Edge Fashion Campaign (LegDays-inspired bold framing) */}
      <div className="relative min-h-[82vh] lg:min-h-[88vh] w-full flex flex-col justify-end">
        <motion.img
          initial={{ scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          src={CAMPAIGN_IMAGES.hero}
          alt="OFF CREST Drop 04 model wearing matte black Pitlane hoodie beside widebody charcoal coupe in concrete pit garage"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-[64%_center]"
        />

        {/* Measured Contrast Scrims */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/60 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/30 to-[#080808]/25 pointer-events-none"
          aria-hidden="true"
        />

        {/* Top-Right Campaign Coordinate */}
        <div
          className="hidden lg:flex absolute top-8 right-12 items-center gap-4 text-[11px] font-mono tracking-[0.2em] text-[#A1A1A1]"
          aria-hidden="true"
        >
          <span>CAMPAIGN 04</span>
          <span className="w-10 h-[1px] bg-white/25" />
          <span className="text-[#F5F5F5]">INK &amp; HORSEPOWER</span>
        </div>

        {/* Monumental Foreground Branding & Primary CTA */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pt-32 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-9">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex items-center gap-3 text-xs font-mono tracking-[0.18em] text-[#A1A1A1] mb-5"
              >
                <span className="w-6 h-[2px] bg-[#FF2323]" aria-hidden="true" />
                <span className="text-[#F5F5F5]">DROP 04</span>
                <span aria-hidden="true">·</span>
                <span>APEX SYNDICATE</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                className="font-display text-[4.25rem] sm:text-[6.25rem] lg:text-[8.25rem] leading-[0.86] tracking-[0.01em] text-[#F5F5F5] mb-6"
                style={{ textWrap: 'balance' }}
              >
                Built for the Grid.
                <br />
                Cut for the Streets.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="text-[#D4D4D4] text-base sm:text-lg leading-relaxed max-w-lg mb-8"
              >
                Heavyweight 280–460 GSM silhouettes paired with original hand-inked comic storyboards. Zero shortcuts.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
                className="flex flex-wrap items-center gap-6"
              >
                <a
                  href="#collection"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#FF2323] hover:bg-[#E01B1B] text-[#F5F5F5] font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F5F5F5]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#story"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors"
                >
                  <span>Read Manifesto</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              className="lg:col-span-3 lg:text-right border-t lg:border-t-0 border-white/15 pt-4 lg:pt-0"
            >
              <p className="text-[11px] font-mono tracking-wider text-[#A1A1A1]">ON MODEL</p>
              <p className="text-sm font-medium text-[#F5F5F5] mt-1">Pitlane 460 Hoodie · Size L</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clean Architectural Spec Strip */}
      <div className="bg-[#EAEAEA] dark:bg-[#0B0B0B] border-t border-black/10 dark:border-white/10 transition-colors duration-200">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          <div className="lg:border-r border-black/10 dark:border-white/10 lg:pr-6">
            <p className="text-[11px] font-mono tracking-wider text-[#525252] dark:text-[#A1A1A1] mb-1">
              FABRIC WEIGHT
            </p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#080808] dark:text-[#F5F5F5] tabular-nums">
              280 – 460 GSM
            </p>
          </div>
          <div className="lg:border-r border-black/10 dark:border-white/10 lg:pr-6">
            <p className="text-[11px] font-mono tracking-wider text-[#525252] dark:text-[#A1A1A1] mb-1">
              ART DIRECTION
            </p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#080808] dark:text-[#F5F5F5]">
              100% In-House Ink
            </p>
          </div>
          <div className="lg:border-r border-black/10 dark:border-white/10 lg:pr-6">
            <p className="text-[11px] font-mono tracking-wider text-[#525252] dark:text-[#A1A1A1] mb-1">
              CUT ARCHITECTURE
            </p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#080808] dark:text-[#F5F5F5]">
              Engineered Boxy
            </p>
          </div>
          <div>
            <p className="text-[11px] font-mono tracking-wider text-[#525252] dark:text-[#A1A1A1] mb-1">
              DISPATCH &amp; EXCHANGE
            </p>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-[#080808] dark:text-[#F5F5F5] tabular-nums">
              24H Express · 14D Return
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
