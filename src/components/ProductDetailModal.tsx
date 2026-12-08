import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Check,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { GarmentSize, Product, formatINR } from '../data/catalog';
import { LazyImage } from './LazyImage';

interface ProductDetailModalProps {
  product: Product | null;
  products: Product[];
  onClose: () => void;
  onAddToBag: (product: Product, size: GarmentSize, quantity?: number) => void;
  onSelectProduct: (product: Product) => void;
}

type GalleryView = 'studio' | 'alternate';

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
  const [justAdded, setJustAdded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (product) {
      const hasL = product.measurements.find((m) => m.size === 'L');
      setSelectedSize(hasL ? 'L' : product.measurements[0].size);
      setQuantity(1);
      setActiveView('studio');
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

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 4);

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

  const displayImage =
    activeView === 'alternate' && product.secondaryImage ? product.secondaryImage : product.image;

  return (
    <div
      ref={modalScrollRef}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#F6F5F0]/90 dark:bg-[#0E0E10]/88 backdrop-blur-2xl text-[#0E0E10] dark:text-[#F6F5F0] border border-black/[0.08] dark:border-white/[0.12] sm:rounded-3xl overflow-hidden shadow-2xl sm:my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#ECEAE2]/75 dark:bg-[#17171A]/70 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08]">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#575652] dark:text-[#A8A7A1]">
            {product.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail view"
            className="btn-interactive coloros-btn-surface p-2 rounded-full text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-5 sm:p-6 bg-[#ECEAE2] dark:bg-[#131316] border-b lg:border-b-0 lg:border-r border-black/[0.06] dark:border-white/[0.08] flex flex-col justify-between gap-4">
            <div
              onMouseMove={handleImageMouseMove}
              onClick={() => setIsZoomed((prev) => !prev)}
              className={`relative aspect-[3/4] max-h-[500px] w-full bg-[#17171A] rounded-2xl overflow-hidden ${
                isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <div
                style={
                  isZoomed
                    ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`, transform: 'scale(1.85)' }
                    : undefined
                }
                className="w-full h-full transition-transform duration-200 ease-out"
              >
                <LazyImage src={displayImage} alt={product.name} />
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed((prev) => !prev);
                }}
                aria-label={isZoomed ? 'Zoom out garment image' : 'Zoom in garment image'}
                className="btn-interactive glass-pill absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0E0E10]/70 hover:bg-[#0E0E10]/90 border border-white/15 text-[#FF4D00] font-mono text-[11px] uppercase tracking-wider cursor-pointer"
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
            </div>

            {product.secondaryImage && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setActiveView('studio')}
                  className={`btn-interactive py-2.5 px-2 rounded-[16px] text-xs uppercase tracking-[0.12em] font-semibold cursor-pointer ${
                    activeView === 'studio'
                      ? 'coloros-btn-primary'
                      : 'coloros-btn-surface text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0]'
                  }`}
                >
                  Look 01
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('alternate')}
                  className={`btn-interactive py-2.5 px-2 rounded-[16px] text-xs uppercase tracking-[0.12em] font-semibold cursor-pointer ${
                    activeView === 'alternate'
                      ? 'coloros-btn-primary'
                      : 'coloros-btn-surface text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0]'
                  }`}
                >
                  Look 02
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between gap-8">
            <div>
              <h3
                id="pdp-title"
                className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-[0.95] mb-3"
              >
                {product.name}
              </h3>

              <p className="text-2xl font-bold text-[#0E0E10] dark:text-[#F6F5F0] tabular-nums mb-8">
                {formatINR(product.price)}
              </p>

              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#575652] dark:text-[#A8A7A1] font-semibold mb-3">
                  Select Size
                </span>

                <div className="flex flex-wrap gap-2">
                  {product.measurements.map((m) => {
                    const active = selectedSize === m.size;
                    return (
                      <button
                        key={m.size}
                        type="button"
                        onClick={() => setSelectedSize(m.size)}
                        className={`btn-interactive min-w-[54px] px-4 py-2.5 rounded-[16px] text-sm font-semibold cursor-pointer ${
                          active
                            ? 'coloros-btn-primary'
                            : 'coloros-btn-surface text-[#0E0E10] dark:text-[#F6F5F0]'
                        }`}
                      >
                        {m.size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-stretch gap-3">
                <div className="coloros-btn-surface inline-flex items-center rounded-full px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3 py-3 text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-[#0E0E10] dark:text-[#F6F5F0] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="px-3 py-3 text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="btn-interactive coloros-btn-primary flex-1 py-4 px-6 rounded-full font-bold text-xs uppercase tracking-[0.16em] cursor-pointer flex items-center justify-center gap-2"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added {quantity}x Size {selectedSize}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Bag · {formatINR(product.price * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-[#575652] dark:text-[#A8A7A1] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF4D00]" aria-hidden="true" />
                  14-Day Unworn Returns
                </span>
                <span>Ships within 24 hours</span>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="px-5 sm:px-6 py-6 bg-[#ECEAE2]/70 dark:bg-[#131316]/75 backdrop-blur-xl border-t border-black/[0.06] dark:border-white/[0.08]">
            <h4 className="font-display font-bold text-2xl uppercase tracking-tight text-[#0E0E10] dark:text-[#F6F5F0] mb-4">
              More Drops
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProduct(rel)}
                  className="group text-left cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#17171A] rounded-xl overflow-hidden mb-2 border border-transparent group-hover:border-[#FF4D00]/40 transition-colors">
                    <LazyImage
                      src={rel.image}
                      alt={rel.name}
                      className="group-hover:scale-[1.06]"
                    />
                  </div>
                  <p className="text-xs font-medium text-[#0E0E10] dark:text-[#F6F5F0] group-hover:text-[#D93800] dark:group-hover:text-[#FF4D00] truncate transition-colors">
                    {rel.name}
                  </p>
                  <p className="text-xs font-semibold text-[#575652] dark:text-[#A8A7A1] tabular-nums">
                    {formatINR(rel.price)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="sm:hidden sticky bottom-0 z-20 bg-[#F6F5F0]/85 dark:bg-[#0E0E10]/85 backdrop-blur-xl border-t border-black/[0.08] dark:border-white/[0.1] px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#0E0E10] dark:text-[#F6F5F0] truncate">{product.name}</p>
            <p className="text-[11px] text-[#575652] dark:text-[#A8A7A1] tabular-nums">
              Size {selectedSize} · {formatINR(product.price * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="btn-interactive coloros-btn-primary px-5 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-bold shrink-0 cursor-pointer"
          >
            {justAdded ? 'Added' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </div>
  );
};
