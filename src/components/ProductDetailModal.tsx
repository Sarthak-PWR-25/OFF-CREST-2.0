import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Check,
  ShieldCheck,
  Layers,
  ZoomIn,
  ZoomOut,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { GarmentSize, Product, formatINR } from '../data/catalog';
import { TechnicalGarmentPlate } from './TechnicalGarmentPlate';

interface ProductDetailModalProps {
  product: Product | null;
  products: Product[];
  onClose: () => void;
  onAddToBag: (product: Product, size: GarmentSize, quantity?: number) => void;
  onSelectProduct: (product: Product) => void;
}

type GalleryView = 'studio' | 'alternate' | 'blueprint' | 'craft';

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  products,
  onClose,
  onAddToBag,
  onSelectProduct,
}) => {
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [quantity, setQuantity] = useState(1);
  const [activeView, setActiveView] = useState<GalleryView>('studio');
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [justAdded, setJustAdded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (product) {
      const hasL = product.measurements.find((m) => m.size === 'L');
      setSelectedSize(hasL ? 'L' : product.measurements[0].size);
      setQuantity(1);
      setActiveView(product.image ? 'studio' : 'blueprint');
      setJustAdded(false);
      setIsZoomed(false);
      modalScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product]);

  useEffect(() => {
    setIsZoomed(false);
  }, [activeView]);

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

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 4);

  const formatMetric = (cm: number) => {
    if (unit === 'cm') return `${cm} cm`;
    return `${(cm / 2.54).toFixed(1)} in`;
  };

  const handleAdd = () => {
    onAddToBag(product, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const isPhotoView =
    (activeView === 'studio' && Boolean(product.image)) ||
    (activeView === 'alternate' && Boolean(product.secondaryImage));
  const isBottom = product.plateType === 'cargo';
  const isCap = product.plateType === 'cap';

  return (
    <div
      ref={modalScrollRef}
      className="fixed inset-0 z-50 bg-black/85 flex items-start sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#FFFFFF] dark:bg-[#141416] text-[#0b0b0c] dark:text-white border border-black/15 dark:border-white/15 overflow-hidden sm:my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#F4F5F6] dark:bg-[#0b0b0c] border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50">
            <span className="text-[#008F39] dark:text-[#00ff66]">{product.sku}</span>
            <span aria-hidden="true">/</span>
            <span>{product.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail view"
            className="p-1.5 text-[#6B7280] dark:text-white/55 hover:text-[#0b0b0c] dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Multi-Image Gallery + Zoom */}
          <div className="lg:col-span-6 p-5 sm:p-6 bg-[#F4F5F6] dark:bg-[#0b0b0c] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div
              onMouseMove={handleImageMouseMove}
              onClick={() => isPhotoView && setIsZoomed((prev) => !prev)}
              className={`relative aspect-[3/4] max-h-[500px] w-full bg-[#0b0b0c] overflow-hidden ${
                isPhotoView ? (isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in') : ''
              }`}
            >
              {activeView === 'studio' && product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  style={
                    isZoomed
                      ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`, transform: 'scale(1.85)' }
                      : undefined
                  }
                  className="w-full h-full object-cover object-center transition-transform duration-200 ease-out"
                />
              ) : activeView === 'alternate' && product.secondaryImage ? (
                <img
                  src={product.secondaryImage}
                  alt={`${product.name} alternate view`}
                  referrerPolicy="no-referrer"
                  style={
                    isZoomed
                      ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`, transform: 'scale(1.85)' }
                      : undefined
                  }
                  className="w-full h-full object-cover object-center transition-transform duration-200 ease-out"
                />
              ) : activeView === 'blueprint' ? (
                <TechnicalGarmentPlate
                  type={product.plateType ?? 'tee'}
                  sku={product.sku}
                  specLabel={product.fitProfile}
                />
              ) : (
                <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-[#0b0b0c] text-white">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00ff66] font-semibold mb-2">
                      Material &amp; Construction
                    </p>
                    <h4 className="font-display font-extrabold text-2xl uppercase text-white mb-4">
                      {product.gsmOrSpec}
                    </h4>
                    <ul className="space-y-3 text-xs text-white/65">
                      {product.craftNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#00ff66] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-white/10 font-mono text-[11px] text-white/55">
                    <span className="text-white font-medium">Care:</span> {product.careInstructions}
                  </div>
                </div>
              )}

              {isPhotoView && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed((prev) => !prev);
                  }}
                  aria-label={isZoomed ? 'Zoom out garment image' : 'Zoom in garment image'}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b0b0c]/85 hover:bg-[#0b0b0c] text-[#00ff66] font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zoom</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className={`grid gap-2 ${product.secondaryImage ? 'grid-cols-4' : 'grid-cols-3'}`}>
              {product.image && (
                <button
                  type="button"
                  onClick={() => setActiveView('studio')}
                  className={`py-2 px-2 font-mono text-[10px] uppercase tracking-[0.12em] font-medium border transition-colors cursor-pointer ${
                    activeView === 'studio'
                      ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                      : 'bg-transparent text-[#6B7280] dark:text-white/55 border-black/15 dark:border-white/15 hover:text-[#0b0b0c] dark:hover:text-white'
                  }`}
                >
                  Look 01
                </button>
              )}
              {product.secondaryImage && (
                <button
                  type="button"
                  onClick={() => setActiveView('alternate')}
                  className={`py-2 px-2 font-mono text-[10px] uppercase tracking-[0.12em] font-medium border transition-colors cursor-pointer ${
                    activeView === 'alternate'
                      ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                      : 'bg-transparent text-[#6B7280] dark:text-white/55 border-black/15 dark:border-white/15 hover:text-[#0b0b0c] dark:hover:text-white'
                  }`}
                >
                  Look 02
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveView('blueprint')}
                className={`py-2 px-2 font-mono text-[10px] uppercase tracking-[0.12em] font-medium border transition-colors cursor-pointer ${
                  activeView === 'blueprint'
                    ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                    : 'bg-transparent text-[#6B7280] dark:text-white/55 border-black/15 dark:border-white/15 hover:text-[#0b0b0c] dark:hover:text-white'
                }`}
              >
                Pattern
              </button>
              <button
                type="button"
                onClick={() => setActiveView('craft')}
                className={`py-2 px-2 font-mono text-[10px] uppercase tracking-[0.12em] font-medium border transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeView === 'craft'
                    ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                    : 'bg-transparent text-[#6B7280] dark:text-white/55 border-black/15 dark:border-white/15 hover:text-[#0b0b0c] dark:hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" aria-hidden="true" />
                <span>Fabric</span>
              </button>
            </div>
          </div>

          {/* Right Column: Purchase Module */}
          <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/45 mb-2">
                <span className="text-[#008F39] dark:text-[#00ff66] font-semibold">{product.gsmOrSpec}</span>
                <span aria-hidden="true">·</span>
                <span>{product.colorway}</span>
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-4">
                <h3
                  id="pdp-title"
                  className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-none"
                >
                  {product.name}
                </h3>
                <span className="font-mono text-lg font-bold text-[#008F39] dark:text-[#00ff66] tabular-nums shrink-0">
                  {formatINR(product.price)}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#6B7280] dark:text-white/55 leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="mb-5">
                <div className="mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0b0b0c] dark:text-white font-semibold">
                    Select Size — <span className="text-[#6B7280] dark:text-white/45 font-normal">{product.fitProfile}</span>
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
                        className={`min-w-[46px] px-3.5 py-2 font-mono text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-bold'
                            : 'bg-[#F4F5F6] dark:bg-[#0b0b0c] text-[#0b0b0c] dark:text-white border-black/15 dark:border-white/15 hover:border-[#008F39] dark:hover:border-[#00ff66]'
                        }`}
                      >
                        {m.size}
                      </button>
                    );
                  })}
                </div>

                {/* Standard Size Chart */}
                <div className="p-4 bg-[#F4F5F6] dark:bg-[#0b0b0c] border border-black/10 dark:border-white/10">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50">
                      Size Chart ({activeMeasure.size})
                    </span>
                    <div className="flex items-center gap-1 font-mono text-[10px] font-medium">
                      <button
                        type="button"
                        onClick={() => setUnit('cm')}
                        className={`px-2 py-0.5 cursor-pointer ${
                          unit === 'cm'
                            ? 'bg-[#00ff66] text-[#0b0b0c] font-semibold'
                            : 'text-[#6B7280] dark:text-white/50'
                        }`}
                      >
                        CM
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnit('in')}
                        className={`px-2 py-0.5 cursor-pointer ${
                          unit === 'in'
                            ? 'bg-[#00ff66] text-[#0b0b0c] font-semibold'
                            : 'text-[#6B7280] dark:text-white/50'
                        }`}
                      >
                        IN
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                    <div>
                      <span className="text-[10px] text-[#6B7280] dark:text-white/45 block">
                        {isBottom ? 'Waist' : isCap ? 'Circumference' : 'Chest'}
                      </span>
                      <span className="text-[#0b0b0c] dark:text-white font-semibold tabular-nums">
                        {formatMetric(activeMeasure.chestCm)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#6B7280] dark:text-white/45 block">
                        {isCap ? 'Crown Depth' : 'Length'}
                      </span>
                      <span className="text-[#0b0b0c] dark:text-white font-semibold tabular-nums">
                        {formatMetric(activeMeasure.lengthCm)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#6B7280] dark:text-white/45 block">
                        {isBottom ? 'Thigh' : isCap ? 'Brim' : 'Shoulder'}
                      </span>
                      <span className="text-[#0b0b0c] dark:text-white font-semibold tabular-nums">
                        {formatMetric(activeMeasure.shoulderCm)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#6B7280] dark:text-white/45 block">
                        {isBottom ? 'Inseam' : isCap ? 'Max Strap' : 'Sleeve'}
                      </span>
                      <span className="text-[#0b0b0c] dark:text-white font-semibold tabular-nums">
                        {formatMetric(activeMeasure.sleeveOrInseamCm)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantity + Add to Bag */}
            <div className="space-y-3">
              <div className="flex items-stretch gap-3">
                <div className="inline-flex items-center border border-black/15 dark:border-white/15 bg-[#F4F5F6] dark:bg-[#0b0b0c]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-3 text-[#6B7280] dark:text-white/55 hover:text-[#0b0b0c] dark:hover:text-white cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-semibold text-[#0b0b0c] dark:text-white tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="px-3.5 py-3 text-[#6B7280] dark:text-white/55 hover:text-[#0b0b0c] dark:hover:text-white cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 py-3.5 px-5 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:hover:bg-white dark:text-[#0b0b0c] font-mono font-bold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added {quantity}x ({selectedSize})</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Bag · {formatINR(product.price * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] text-[#6B7280] dark:text-white/45 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#008F39] dark:text-[#00ff66]" aria-hidden="true" />
                  14-Day Unworn Returns
                </span>
                <span>Ships within 24h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="px-5 sm:px-6 py-5 bg-[#F4F5F6] dark:bg-[#0b0b0c] border-t border-black/10 dark:border-white/10">
            <div className="flex items-center justify-between mb-3.5">
              <h4 className="font-display font-extrabold text-lg uppercase tracking-[-0.03em] text-[#0b0b0c] dark:text-white">
                Complete the Look
              </h4>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#008F39] dark:text-[#00ff66]">
                Related Drops
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProduct(rel)}
                  className="group text-left bg-[#FFFFFF] dark:bg-[#141416] border border-black/10 dark:border-white/10 p-2.5 cursor-pointer"
                >
                  <div className="aspect-square w-full bg-[#0b0b0c] overflow-hidden mb-2">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="text-xs font-medium text-[#0b0b0c] dark:text-white group-hover:text-[#008F39] dark:group-hover:text-[#00ff66] truncate transition-colors">
                    {rel.name}
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-[#008F39] dark:text-[#00ff66] tabular-nums">
                    {formatINR(rel.price)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sticky Mobile Add-to-Bag Bar */}
        <div className="sm:hidden sticky bottom-0 z-20 bg-[#FFFFFF]/95 dark:bg-[#141416]/95 backdrop-blur-sm border-t border-black/15 dark:border-white/15 px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#0b0b0c] dark:text-white truncate">{product.name}</p>
            <p className="font-mono text-[11px] text-[#008F39] dark:text-[#00ff66] tabular-nums">
              {selectedSize} · {formatINR(product.price * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="px-4 py-2.5 bg-[#00ff66] text-[#0b0b0c] font-mono text-[11px] uppercase tracking-[0.12em] font-bold shrink-0 cursor-pointer"
          >
            {justAdded ? 'Added' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </div>
  );
};
