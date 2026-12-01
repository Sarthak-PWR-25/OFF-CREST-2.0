import React, { useState, useEffect } from 'react';
import { X, Check, ShieldCheck, Layers } from 'lucide-react';
import { GarmentSize, Product } from '../data/catalog';
import { TechnicalGarmentPlate } from './TechnicalGarmentPlate';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: GarmentSize) => void;
}

type GalleryView = 'studio' | 'blueprint' | 'craft';

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToBag,
}) => {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [activeView, setActiveView] = useState<GalleryView>('studio');
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      const hasL = product.measurements.find((m) => m.size === 'L');
      setSelectedSize(hasL ? 'L' : product.measurements[0].size);
      setActiveView(product.image ? 'studio' : 'blueprint');
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeMeasure =
    product.measurements.find((m) => m.size === selectedSize) ?? product.measurements[0];

  const formatMetric = (cm: number) => {
    if (unit === 'cm') return `${cm} cm`;
    return `${(cm / 2.54).toFixed(1)} in`;
  };

  const handleAdd = () => {
    onAddToBag(product, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const isBottom = product.plateType === 'cargo';
  const isCap = product.plateType === 'cap';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#F5F5F5] dark:bg-[#0A0A0A] text-[#080808] dark:text-[#F5F5F5] border border-black/15 dark:border-white/15 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#EAEAEA] dark:bg-[#111111] border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#525252] dark:text-[#A1A1A1]">
            <span>{product.sku}</span>
            <span aria-hidden="true">/</span>
            <span>{product.category.toUpperCase()}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail view"
            className="p-1.5 text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Multi-View Gallery */}
          <div className="lg:col-span-6 p-6 bg-[#EFEFEF] dark:bg-[#0E0E0E] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div className="aspect-[4/3] w-full bg-[#141414] overflow-hidden">
              {activeView === 'studio' && product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              ) : activeView === 'blueprint' ? (
                <TechnicalGarmentPlate
                  type={product.plateType ?? 'tee'}
                  sku={product.sku}
                  specLabel={product.fitProfile}
                />
              ) : (
                <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-[#141414] text-[#F5F5F5]">
                  <div>
                    <p className="text-xs font-mono text-[#FF2323] mb-2">MATERIAL &amp; PRINT SPEC</p>
                    <h4 className="font-display text-3xl text-[#F5F5F5] mb-4">{product.gsmOrSpec}</h4>
                    <ul className="space-y-3 text-sm text-[#A1A1A1]">
                      {product.craftNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#FF2323] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-white/10 text-xs text-[#A1A1A1]">
                    <span className="text-[#F5F5F5] font-medium">Care:</span> {product.careInstructions}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {product.image && (
                <button
                  type="button"
                  onClick={() => setActiveView('studio')}
                  className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                    activeView === 'studio'
                      ? 'bg-[#080808] text-[#F5F5F5] border-[#080808] dark:bg-[#F5F5F5] dark:text-[#080808] dark:border-[#F5F5F5]'
                      : 'bg-transparent text-[#525252] dark:text-[#A1A1A1] border-black/15 dark:border-white/12 hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  Studio
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveView('blueprint')}
                className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  activeView === 'blueprint'
                    ? 'bg-[#080808] text-[#F5F5F5] border-[#080808] dark:bg-[#F5F5F5] dark:text-[#080808] dark:border-[#F5F5F5]'
                    : 'bg-transparent text-[#525252] dark:text-[#A1A1A1] border-black/15 dark:border-white/12 hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                }`}
              >
                Blueprint
              </button>
              <button
                type="button"
                onClick={() => setActiveView('craft')}
                className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeView === 'craft'
                    ? 'bg-[#080808] text-[#F5F5F5] border-[#080808] dark:bg-[#F5F5F5] dark:text-[#080808] dark:border-[#F5F5F5]'
                    : 'bg-transparent text-[#525252] dark:text-[#A1A1A1] border-black/15 dark:border-white/12 hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Specs</span>
              </button>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mb-2">
                <span className="text-[#FF2323] font-semibold">{product.tag.toUpperCase()}</span>
                <span aria-hidden="true">/</span>
                <span>{product.colorway}</span>
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-4">
                <h3
                  id="pdp-title"
                  className="font-display text-4xl tracking-wide text-[#080808] dark:text-[#F5F5F5] leading-none"
                >
                  {product.name}
                </h3>
                <span className="font-mono text-2xl font-semibold text-[#080808] dark:text-[#F5F5F5] tabular-nums shrink-0">
                  ${product.price}.00
                </span>
              </div>

              <p className="text-sm text-[#525252] dark:text-[#A1A1A1] leading-relaxed mb-6">{product.description}</p>

              <div className="mb-6">
                <div className="mb-2.5">
                  <span className="text-xs font-mono text-[#080808] dark:text-[#F5F5F5] font-semibold">
                    SIZE — <span className="text-[#525252] dark:text-[#A1A1A1] font-normal">{product.fitProfile}</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {product.measurements.map((m) => {
                    const active = selectedSize === m.size;
                    return (
                      <button
                        key={m.size}
                        type="button"
                        onClick={() => setSelectedSize(m.size)}
                        className={`min-w-[48px] px-4 py-2.5 text-sm font-mono border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FF2323] text-[#F5F5F5] border-[#FF2323] font-semibold'
                            : 'bg-[#FFFFFF] dark:bg-[#141414] text-[#080808] dark:text-[#F5F5F5] border-black/15 dark:border-white/12 hover:border-black/40 dark:hover:border-white/30'
                        }`}
                      >
                        {m.size}
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 bg-[#EAEAEA] dark:bg-[#111111] border-t border-black/10 dark:border-white/10">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-mono text-[#525252] dark:text-[#A1A1A1]">
                      DIMENSIONS (SIZE {activeMeasure.size})
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-mono">
                      <button
                        type="button"
                        onClick={() => setUnit('cm')}
                        className={`px-2 py-0.5 cursor-pointer ${
                          unit === 'cm'
                            ? 'bg-[#080808] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#080808]'
                            : 'text-[#525252] dark:text-[#A1A1A1]'
                        }`}
                      >
                        CM
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnit('in')}
                        className={`px-2 py-0.5 cursor-pointer ${
                          unit === 'in'
                            ? 'bg-[#080808] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#080808]'
                            : 'text-[#525252] dark:text-[#A1A1A1]'
                        }`}
                      >
                        IN
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-[#525252] dark:text-[#A1A1A1] block">
                        {isBottom ? 'Waist' : isCap ? 'Circumference' : 'Chest'}
                      </span>
                      <span className="font-mono text-[#080808] dark:text-[#F5F5F5] font-medium tabular-nums">
                        {formatMetric(activeMeasure.chestCm)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#525252] dark:text-[#A1A1A1] block">
                        {isCap ? 'Crown Depth' : 'Length'}
                      </span>
                      <span className="font-mono text-[#080808] dark:text-[#F5F5F5] font-medium tabular-nums">
                        {formatMetric(activeMeasure.lengthCm)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#525252] dark:text-[#A1A1A1] block">
                        {isBottom ? 'Thigh' : isCap ? 'Brim' : 'Shoulder'}
                      </span>
                      <span className="font-mono text-[#080808] dark:text-[#F5F5F5] font-medium tabular-nums">
                        {formatMetric(activeMeasure.shoulderCm)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#525252] dark:text-[#A1A1A1] block">
                        {isBottom ? 'Inseam' : isCap ? 'Max Strap' : 'Sleeve'}
                      </span>
                      <span className="font-mono text-[#080808] dark:text-[#F5F5F5] font-medium tabular-nums">
                        {formatMetric(activeMeasure.sleeveOrInseamCm)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-4 bg-[#FF2323] hover:bg-[#E01B1B] text-[#F5F5F5] font-semibold text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added Size {selectedSize} to Cart</span>
                  </>
                ) : (
                  <span>
                    Add to Cart — Size {selectedSize} · ${product.price}.00
                  </span>
                )}
              </button>

              <div className="flex items-center justify-between text-xs text-[#525252] dark:text-[#A1A1A1] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF2323]" aria-hidden="true" />
                  14-Day Unworn Returns
                </span>
                <span>Ships within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
