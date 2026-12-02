import React from 'react';
import { CAMPAIGN_IMAGES } from '../data/catalog';

export const StoryAndDropSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="Brand Story"
      className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200"
    >
      <div className="px-5 sm:px-8 py-6 border-b border-black/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            About OFF CREST
          </span>
          <h2
            className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-[0.88]"
            style={{ textWrap: 'balance' }}
          >
            Ink, Horsepower &amp; Heavyweight Cut
          </h2>
        </div>
        <p className="text-xs text-[#6B7280] dark:text-white/50 max-w-md leading-relaxed">
          Born in rebellion against disposable merch. Every comic panel, halftone plate, and boxy silhouette is drafted
          in-house for small-batch release.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-black/10 dark:bg-white/10">
        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] bg-[#0b0b0c] overflow-hidden group">
          <img
            src={CAMPAIGN_IMAGES.studioStory}
            alt="OFF CREST design bench with hand-inked comic pages, silkscreen ink, fabric swatches, and racing helmet"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/85 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <p className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#00ff66]">
            In-House Art Desk &amp; Screenprint Bay
          </p>
        </div>

        <div className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#141416] divide-y divide-black/10 dark:divide-white/10">
          <div className="p-6">
            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#008F39] dark:text-[#00ff66] block mb-1.5">
              01
            </span>
            <h3 className="text-base font-semibold text-[#0b0b0c] dark:text-white mb-1.5">
              Original Halftone Ink
            </h3>
            <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed">
              Hand-inked comic storyboards cured with multi-pass discharge ink so graphics breathe naturally with the
              cotton without cracking.
            </p>
          </div>

          <div className="p-6">
            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#008F39] dark:text-[#00ff66] block mb-1.5">
              02
            </span>
            <h3 className="text-base font-semibold text-[#0b0b0c] dark:text-white mb-1.5">
              280–460 GSM Custom Milled Fleece
            </h3>
            <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed">
              Structured drop-shoulder blocks drafted in custom combed cotton jersey, French terry, and 14 oz brushed
              duck canvas.
            </p>
          </div>

          <div className="p-6">
            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#008F39] dark:text-[#00ff66] block mb-1.5">
              03
            </span>
            <h3 className="text-base font-semibold text-[#0b0b0c] dark:text-white mb-1.5">
              Numbered Small-Batch Releases
            </h3>
            <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed">
              Zero mass restocks or disposable trends. Each capsule ships with woven care labeling and 14-day fit
              exchanges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
