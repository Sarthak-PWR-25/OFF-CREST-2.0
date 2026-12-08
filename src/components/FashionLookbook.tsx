import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { LOOKBOOK_ENTRIES, Product } from '../data/catalog';
import { LazyImage } from './LazyImage';

interface FashionLookbookProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const FashionLookbook: React.FC<FashionLookbookProps> = ({
  products,
  onSelectProduct,
}) => {
  const [look1, look2, look3, look4] = LOOKBOOK_ENTRIES;
  const findProduct = (id: string) => products.find((p) => p.id === id);

  return (
    <section
      id="lookbook"
      aria-label="Interactive Fashion Lookbook"
      className="py-20 lg:py-28 bg-[#ECEAE2] dark:bg-[#131316] border-b border-black/[0.06] dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-2">
              Season 04 Editorial
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-none">
              The Lookbook
            </h2>
          </div>
          <p className="text-sm text-[#575652] dark:text-[#A8A7A1] max-w-xs">
            Styled on streets and concrete rooftops. Select any frame to shop the worn piece.
          </p>
        </div>

        <div className="space-y-14 lg:space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {look1 && (
              <motion.div
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-7 group"
              >
                <div className="relative aspect-[3/4] max-h-[680px] w-full bg-[#17171A] rounded-3xl overflow-hidden mb-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.4)] group-hover:shadow-[0_26px_55px_-20px_rgba(0,0,0,0.55)] transition-all duration-300 group-hover:-translate-y-1">
                  <LazyImage
                    src={look1.image}
                    alt={`${look1.collectionLabel} — ${look1.location}`}
                    className="duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#0E0E10] dark:text-[#F6F5F0]">
                    {findProduct(look1.productId)?.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const p = findProduct(look1.productId);
                      if (p) onSelectProduct(p);
                    }}
                    className="btn-interactive coloros-btn-surface inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-bold text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer"
                  >
                    <span>Shop the Look</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}

            {look2 && (
              <motion.div
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="lg:col-span-5 lg:mt-24 group"
              >
                <div className="relative aspect-[3/4] w-full bg-[#17171A] rounded-2xl overflow-hidden mb-4 shadow-[0_14px_34px_-20px_rgba(0,0,0,0.4)] group-hover:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)] transition-all duration-300 group-hover:-translate-y-1">
                  <LazyImage
                    src={look2.image}
                    alt={`${look2.collectionLabel} — ${look2.location}`}
                    className="duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#0E0E10] dark:text-[#F6F5F0]">
                    {findProduct(look2.productId)?.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const p = findProduct(look2.productId);
                      if (p) onSelectProduct(p);
                    }}
                    className="btn-interactive coloros-btn-surface inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-bold text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer"
                  >
                    <span>Shop the Look</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {look4 && (
              <motion.div
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-5 group"
              >
                <div className="relative aspect-[3/4] w-full bg-[#17171A] rounded-2xl overflow-hidden mb-4 shadow-[0_14px_34px_-20px_rgba(0,0,0,0.4)] group-hover:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)] transition-all duration-300 group-hover:-translate-y-1">
                  <LazyImage
                    src={look4.image}
                    alt={`${look4.collectionLabel} — ${look4.location}`}
                    className="duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#0E0E10] dark:text-[#F6F5F0]">
                    {findProduct(look4.productId)?.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const p = findProduct(look4.productId);
                      if (p) onSelectProduct(p);
                    }}
                    className="btn-interactive coloros-btn-surface inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-bold text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer"
                  >
                    <span>Shop the Look</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}

            {look3 && (
              <motion.div
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="lg:col-span-7 group"
              >
                <div className="relative aspect-[4/3] w-full bg-[#17171A] rounded-3xl overflow-hidden mb-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.4)] group-hover:shadow-[0_26px_55px_-20px_rgba(0,0,0,0.55)] transition-all duration-300 group-hover:-translate-y-1">
                  <LazyImage
                    src={look3.image}
                    alt={`${look3.collectionLabel} — ${look3.location}`}
                    className="duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#0E0E10] dark:text-[#F6F5F0]">
                    {findProduct(look3.productId)?.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const p = findProduct(look3.productId);
                      if (p) onSelectProduct(p);
                    }}
                    className="btn-interactive coloros-btn-surface inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-bold text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-[#FF4D00] hover:text-[#0E0E10] cursor-pointer"
                  >
                    <span>Shop the Look</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
