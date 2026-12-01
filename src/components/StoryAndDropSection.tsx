import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { CAMPAIGN_IMAGES, LOOKBOOK_ENTRIES, Product } from '../data/catalog';

interface StoryAndDropSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const StoryAndDropSection: React.FC<StoryAndDropSectionProps> = ({
  products,
  onSelectProduct,
}) => {
  const [secondsRemaining, setSecondsRemaining] = useState(11 * 86400 + 14 * 3600 + 38 * 60 + 22);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistStatus, setWaitlistStatus] = useState<'idle' | 'submitted'>('idle');
  const [waitlistError, setWaitlistError] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsRemaining / 86400);
  const hours = Math.floor((secondsRemaining % 86400) / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = waitlistEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setWaitlistError('Enter a valid email address for Drop 05 early access.');
      return;
    }
    setWaitlistError('');
    setWaitlistStatus('submitted');
  };

  return (
    <>
      {/* Contrast Editorial Interlude: Dark in Light Mode, Off-White in Dark Mode */}
      <section
        id="story"
        className="py-20 lg:py-28 bg-[#080808] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#080808] border-y border-white/10 dark:border-black/10 transition-colors duration-200"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.14em] text-[#A1A1A1] dark:text-[#525252] mb-3">
                BRAND MANIFESTO · IN-HOUSE UNIVERSE
              </p>
              <h2
                className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-[#F5F5F5] dark:text-[#080808] leading-[0.88]"
                style={{ textWrap: 'balance' }}
              >
                Built at the Intersection of Ink &amp; Horsepower
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#A1A1A1] dark:text-[#3F3F46] leading-relaxed">
                OFF CREST was founded in rebellion against disposable pop-culture merch. Every comic panel, halftone
                pattern, and garment block is drafted from scratch inside our own workshop.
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
              <div className="relative h-full min-h-[320px] lg:min-h-[480px] bg-[#080808] overflow-hidden">
                <img
                  src={CAMPAIGN_IMAGES.studioStory}
                  alt="OFF CREST design bench with hand-inked comic pages, crimson silkscreen ink, fabric swatches, and carbon racing helmet"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <p className="absolute bottom-5 left-6 text-xs font-mono tracking-wider text-[#F5F5F5]">
                  ART DESK &amp; SCREENPRINT BAY · ORIGINAL PLATES ONLY
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-white/12 dark:divide-black/12 border-y border-white/12 dark:border-black/12">
              <div className="py-7 first:pt-4">
                <span className="font-mono text-xs text-[#FF2323] font-semibold block mb-2">01</span>
                <h3 className="text-xl font-semibold text-[#F5F5F5] dark:text-[#080808] mb-2">
                  Original Comic-Panel Ink
                </h3>
                <p className="text-sm text-[#A1A1A1] dark:text-[#3F3F46] leading-relaxed">
                  Every halftone dot and motion line is hand-inked in-house and cured via multi-pass discharge ink so
                  graphics breathe with the cotton instead of cracking.
                </p>
              </div>

              <div className="py-7">
                <span className="font-mono text-xs text-[#FF2323] font-semibold block mb-2">02</span>
                <h3 className="text-xl font-semibold text-[#F5F5F5] dark:text-[#080808] mb-2">
                  Heavyweight Cut Architecture
                </h3>
                <p className="text-sm text-[#A1A1A1] dark:text-[#3F3F46] leading-relaxed">
                  Custom-milled 280 GSM combed jersey and 460 GSM loopback French terry drafted with drop-shoulder
                  proportion and twin-needle paddock seams.
                </p>
              </div>

              <div className="py-7 last:pb-4">
                <span className="font-mono text-xs text-[#FF2323] font-semibold block mb-2">03</span>
                <h3 className="text-xl font-semibold text-[#F5F5F5] dark:text-[#080808] mb-2">
                  Numbered Small-Batch Drops
                </h3>
                <p className="text-sm text-[#A1A1A1] dark:text-[#3F3F46] leading-relaxed">
                  Zero mass restocks or artificial flash-sale gimmicks. Each seasonal release carries transparent
                  release timing and collectible garment serialing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capsule 05 Release & Staggered Community Lookbook */}
      <section
        id="drops"
        className="py-20 lg:py-28 border-b border-black/10 dark:border-white/10 bg-[#EAEAEA] dark:bg-[#0A0A0A] transition-colors duration-200"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-black/10 dark:border-white/10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5 text-xs font-mono tracking-wider text-[#525252] dark:text-[#A1A1A1] mb-4">
                <span className="text-[#FF2323] font-semibold">NEXT RELEASE</span>
                <span aria-hidden="true">/</span>
                <span>CAPSULE 05: NIGHT TELEMETRY</span>
                <span aria-hidden="true">/</span>
                <span>DEC 12, 2026</span>
              </div>

              <h2
                className="font-display text-5xl sm:text-6xl tracking-wide text-[#080808] dark:text-[#F5F5F5] leading-[0.92] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Private Grid Access Before Public Launch
              </h2>
              <p className="text-sm sm:text-base text-[#525252] dark:text-[#A1A1A1] max-w-lg leading-relaxed mb-8">
                Capsule 05 introduces waxed motorsport pit coats, heavy comic knitwear, and numbered ceramic garage
                trays. Reserve your 24-hour early access dispatch below.
              </p>

              {waitlistStatus === 'submitted' ? (
                <div className="inline-flex items-center gap-3 py-3 border-b border-[#FF2323] text-sm text-[#080808] dark:text-[#F5F5F5]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF2323] shrink-0" aria-hidden="true" />
                  <span>
                    Confirmed for <span className="font-mono">{waitlistEmail}</span> — early access dispatch locked.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="max-w-md">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="you@domain.com"
                      aria-label="Email address for Drop 05 early access"
                      className="flex-1 px-0 py-3 bg-transparent border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] placeholder:text-[#525252] dark:placeholder:text-[#A1A1A1] focus:outline-none focus:border-[#FF2323]"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF2323] hover:bg-[#E01B1B] text-xs font-mono uppercase tracking-wider font-semibold text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Notify Me</span>
                    </button>
                  </div>
                  {waitlistError && <p className="text-xs text-[#FF2323] mt-2">{waitlistError}</p>}
                </form>
              )}
            </div>

            <div className="lg:col-span-6 grid grid-cols-4 border-t border-b border-black/15 dark:border-white/12 divide-x divide-black/15 dark:divide-white/12">
              {[
                { label: 'DAYS', value: pad(days) },
                { label: 'HOURS', value: pad(hours) },
                { label: 'MINS', value: pad(minutes) },
                { label: 'SECS', value: pad(seconds) },
              ].map((unit) => (
                <div key={unit.label} className="py-6 sm:py-8 px-3 text-center">
                  <span className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#080808] dark:text-[#F5F5F5] tabular-nums leading-none block">
                    {unit.value}
                  </span>
                  <span className="text-[11px] font-mono tracking-widest text-[#525252] dark:text-[#A1A1A1] mt-2 block">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Staggered Asymmetrical Community Lookbook */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-mono tracking-[0.14em] text-[#525252] dark:text-[#A1A1A1] mb-2">
                  COMMUNITY ARCHIVE · @OFFCREST.SHOP
                </p>
                <h3 className="font-display text-4xl sm:text-5xl tracking-wide text-[#080808] dark:text-[#F5F5F5] leading-none">
                  Worn on the Street &amp; Paddock
                </h3>
              </div>
              <p className="text-xs font-mono text-[#525252] dark:text-[#A1A1A1]">
                SELECT ANY LOOK TO INSPECT GARMENT SPECS
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
              {LOOKBOOK_ENTRIES.map((entry, idx) => {
                const linkedProduct = products.find((p) => p.id === entry.productId);
                const staggerClass = idx % 2 === 1 ? 'lg:mt-10' : '';
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => linkedProduct && onSelectProduct(linkedProduct)}
                    className={`group text-left transition-transform duration-200 hover:-translate-y-1 cursor-pointer ${staggerClass}`}
                  >
                    <div className="relative aspect-[4/3] bg-[#141414] overflow-hidden mb-3">
                      <img
                        src={entry.image}
                        alt={`${entry.handle} wearing ${linkedProduct?.name ?? 'OFF CREST'}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 right-3 p-2 bg-[#080808]/85 text-[#F5F5F5] opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2323]" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#525252] dark:text-[#A1A1A1] pb-2 mb-2 border-b border-black/12 dark:border-white/10">
                      <span className="text-[#080808] dark:text-[#F5F5F5] font-medium">{entry.handle}</span>
                      <span className="tabular-nums">
                        {entry.heightCm} CM · {entry.wornSize}
                      </span>
                    </div>
                    <p className="text-xs text-[#525252] dark:text-[#A1A1A1] leading-relaxed">{entry.caption}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
