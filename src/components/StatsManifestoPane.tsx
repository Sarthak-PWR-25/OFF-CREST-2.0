import React, { useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { GarmentSize, PRODUCTS, formatINR } from '../data/catalog';
import { SupportTab } from './SizingAndSupportSection';

interface StatsManifestoPaneProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
  onJumpToSupport: (tab: SupportTab) => void;
}

export const StatsManifestoPane: React.FC<StatsManifestoPaneProps> = ({
  cartCount,
  cartSubtotal,
  onOpenCart,
  onJumpToSupport,
}) => {
  const referenceProduct = PRODUCTS[0];
  const [previewSize, setPreviewSize] = useState<GarmentSize>('L');

  const activeMeasure =
    referenceProduct.measurements.find((m) => m.size === previewSize) ??
    referenceProduct.measurements[0];

  return (
    <aside
      aria-label="Brand Specifications and Bag Summary"
      className="hidden xl:flex flex-col justify-between gap-6 p-5 bg-[#FFFFFF] dark:bg-[#141416] border border-black/10 dark:border-white/10 overflow-y-auto no-scrollbar"
    >
      <div className="space-y-6">
        {/* Core Manifesto */}
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block">
            Core Manifesto
          </span>
          <h2 className="font-display text-lg tracking-[-0.03em] font-extrabold text-[#0b0b0c] dark:text-white mt-2.5 mb-2 uppercase leading-tight">
            Ink &amp; Horsepower
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed">
            Born in rebellion against disposable graphics. Every halftone plate and boxy pattern is drafted in-house for
            small-batch release.
          </p>
        </div>

        {/* Stat Boxes */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-4 bg-[#F4F5F6] dark:bg-black border border-black/10 dark:border-white/10">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#008F39] dark:text-[#00ff66] block">
              Divisions
            </span>
            <div className="font-display text-3xl font-extrabold text-[#0b0b0c] dark:text-white mt-1 tabular-nums">
              05
            </div>
          </div>

          <div className="p-4 bg-[#F4F5F6] dark:bg-black border border-black/10 dark:border-white/10">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#008F39] dark:text-[#00ff66] block">
              Peak GSM
            </span>
            <div className="font-display text-3xl font-extrabold text-[#0b0b0c] dark:text-white mt-1 tabular-nums">
              460
            </div>
          </div>
        </div>

        {/* Garment Matrix Quick Preview */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66]">
              Garment Matrix ({previewSize})
            </span>
          </div>

          <div className="flex items-center gap-1 mb-3">
            {referenceProduct.measurements.map((m) => (
              <button
                key={m.size}
                type="button"
                onClick={() => setPreviewSize(m.size)}
                className={`flex-1 py-1 text-[10px] font-mono border transition-colors cursor-pointer ${
                  previewSize === m.size
                    ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                    : 'bg-transparent text-[#6B7280] dark:text-white/50 border-black/15 dark:border-white/10 hover:text-[#0b0b0c] dark:hover:text-white'
                }`}
              >
                {m.size}
              </button>
            ))}
          </div>

          <div className="font-mono text-[11px] divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10 tabular-nums">
            <div className="flex justify-between py-2">
              <span className="text-[#6B7280] dark:text-white/45">CHEST</span>
              <span className="text-[#0b0b0c] dark:text-white">{activeMeasure.chestCm} CM</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#6B7280] dark:text-white/45">LENGTH</span>
              <span className="text-[#0b0b0c] dark:text-white">{activeMeasure.lengthCm} CM</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#6B7280] dark:text-white/45">SHOULDER</span>
              <span className="text-[#0b0b0c] dark:text-white">{activeMeasure.shoulderCm} CM</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onJumpToSupport('matrix')}
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#4B5563] dark:text-white/55 hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer"
          >
            <span>Full Size &amp; Tracking Hub</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live Shopping Bag Status Card */}
      <div className="p-4 bg-[#F4F5F6] dark:bg-black border border-black/10 dark:border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#008F39] dark:text-[#00ff66]">
            Shopping Bag
          </span>
          <span className="font-mono text-xs text-[#0b0b0c] dark:text-white tabular-nums">
            {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
          </span>
        </div>
        <div className="flex items-baseline justify-between text-xs">
          <span className="text-[#6B7280] dark:text-white/45">Subtotal</span>
          <span className="font-mono font-semibold text-[#0b0b0c] dark:text-white tabular-nums">
            {formatINR(cartSubtotal)}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenCart}
          className="w-full py-2.5 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:text-[#0b0b0c] dark:hover:bg-white font-mono text-[10px] uppercase tracking-[0.16em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Open Bag</span>
        </button>
      </div>
    </aside>
  );
};
