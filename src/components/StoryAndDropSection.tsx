import React from 'react';
import { motion } from 'motion/react';
import { CAMPAIGN_IMAGES } from '../data/catalog';
import { LazyImage } from './LazyImage';

export const StoryAndDropSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="Brand Story"
      className="py-20 lg:py-28 bg-[#0E0E10] text-[#F6F5F0] dark:bg-[#F6F5F0] dark:text-[#0E0E10] border-b border-white/[0.08] dark:border-black/[0.08] transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF4D00] dark:text-[#D93800] font-semibold mb-3">
              About OFF CREST
            </p>
            <h2
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight uppercase text-[#F6F5F0] dark:text-[#0E0E10] leading-[0.88]"
              style={{ textWrap: 'balance' }}
            >
              Ink, Horsepower &amp; Heavyweight Cut
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#A8A7A1] dark:text-[#44433F] leading-relaxed">
              Born in rebellion against disposable graphic merch, OFF CREST drafts every comic panel, halftone plate,
              and boxy silhouette in-house for small-batch release.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="relative h-full min-h-[320px] lg:min-h-[440px] bg-[#17171A] rounded-3xl overflow-hidden shadow-[0_24px_60px_-28px_rgba(0,0,0,0.6)]">
              <LazyImage
                src={CAMPAIGN_IMAGES.studioStory}
                alt="OFF CREST design bench with hand-inked comic pages, silkscreen ink, fabric swatches, and racing helmet"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/70 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <p className="absolute bottom-5 left-6 font-mono text-xs uppercase tracking-[0.16em] text-[#F6F5F0]">
                In-House Art Desk &amp; Screenprint Bay
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-white/[0.08] dark:divide-black/[0.08] border-y border-white/[0.08] dark:border-black/[0.08]">
            <div className="py-7 first:pt-4">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#FF4D00] dark:text-[#D93800] block mb-2">
                01
              </span>
              <h3 className="text-xl font-semibold text-[#F6F5F0] dark:text-[#0E0E10] mb-2">
                Original Halftone Ink
              </h3>
              <p className="text-sm text-[#A8A7A1] dark:text-[#44433F] leading-relaxed">
                Hand-inked comic storyboards cured with multi-pass discharge ink so graphics breathe naturally with the
                cotton without cracking.
              </p>
            </div>

            <div className="py-7">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#FF4D00] dark:text-[#D93800] block mb-2">
                02
              </span>
              <h3 className="text-xl font-semibold text-[#F6F5F0] dark:text-[#0E0E10] mb-2">
                280–460 GSM Custom Milled Fleece
              </h3>
              <p className="text-sm text-[#A8A7A1] dark:text-[#44433F] leading-relaxed">
                Structured drop-shoulder blocks drafted in custom combed cotton jersey, French terry, and 14 oz brushed
                duck canvas.
              </p>
            </div>

            <div className="py-7 last:pb-4">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#FF4D00] dark:text-[#D93800] block mb-2">
                03
              </span>
              <h3 className="text-xl font-semibold text-[#F6F5F0] dark:text-[#0E0E10] mb-2">
                Numbered Small-Batch Releases
              </h3>
              <p className="text-sm text-[#A8A7A1] dark:text-[#44433F] leading-relaxed">
                Zero mass restocks or disposable trends. Each capsule ships from our studio with woven care labeling
                and 14-day fit exchanges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
