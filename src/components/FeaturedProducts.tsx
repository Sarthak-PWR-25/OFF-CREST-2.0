import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Product, formatINR } from '../data/catalog';
import { LazyImage } from './LazyImage';

interface FeaturedProductsProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  onSelectProduct,
}) => {
  const featured = products.filter((p) => p.isFeatured).slice(0, 3);
  if (featured.length === 0) return null;

  const [lead, second, third] = featured;

  return (
    <section className="py-20 lg:py-28 bg-[#F6F5F0] dark:bg-[#0E0E10] border-b border-black/[0.06] dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-2">
              Curator Selection
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-none">
              Featured Signatures
            </h2>
          </div>
          <p className="text-sm text-[#575652] dark:text-[#A8A7A1] max-w-xs">
            Three anchor silhouettes defining the current OFF CREST silhouette language.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {lead && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              onClick={() => onSelectProduct(lead)}
              className="lg:col-span-6 group text-left transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-pointer"
            >
              <div className="relative aspect-[3/4] w-full bg-[#17171A] rounded-3xl overflow-hidden mb-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] group-hover:shadow-[0_26px_55px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-300">
                <LazyImage
                  src={lead.image}
                  alt={lead.name}
                  className="group-hover:scale-[1.04]"
                />
                <span className="glass-pill absolute top-4 right-4 p-3 rounded-full bg-white/15 border border-white/25 text-[#F6F5F0] group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] group-hover:text-[#0E0E10] opacity-0 scale-75 blur-[4px] group-hover:opacity-100 group-hover:scale-100 group-hover:blur-none transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display font-bold text-3xl uppercase text-[#0E0E10] dark:text-[#F6F5F0] group-hover:text-[#D93800] dark:group-hover:text-[#FF4D00] transition-colors">
                  {lead.name}
                </h3>
                <span className="text-base font-semibold text-[#0E0E10] dark:text-[#F6F5F0] tabular-nums shrink-0">
                  {formatINR(lead.price)}
                </span>
              </div>
            </motion.button>
          )}

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:mt-16">
            {[second, third].filter(Boolean).map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => onSelectProduct(item)}
                className={`group text-left transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-pointer ${idx === 1 ? 'sm:mt-12' : ''}`}
              >
                <div className="relative aspect-[3/4] w-full bg-[#17171A] rounded-2xl overflow-hidden mb-3.5 shadow-[0_14px_32px_-20px_rgba(0,0,0,0.4)] group-hover:shadow-[0_22px_45px_-18px_rgba(0,0,0,0.55)] transition-shadow duration-300">
                  <LazyImage
                    src={item.image}
                    alt={item.name}
                    className="group-hover:scale-[1.05]"
                  />
                  <span className="glass-pill absolute top-3 right-3 p-2.5 rounded-full bg-white/15 border border-white/25 text-[#F6F5F0] group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] group-hover:text-[#0E0E10] opacity-0 scale-75 blur-[4px] group-hover:opacity-100 group-hover:scale-100 group-hover:blur-none transition-all duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#0E0E10] dark:text-[#F6F5F0] group-hover:text-[#D93800] dark:group-hover:text-[#FF4D00] transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-sm font-semibold text-[#0E0E10] dark:text-[#F6F5F0] tabular-nums shrink-0">
                    {formatINR(item.price)}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
