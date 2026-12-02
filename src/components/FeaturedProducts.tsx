import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Product, formatINR } from '../data/catalog';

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

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200">
      <div className="px-5 sm:px-8 py-6 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            Curator Selection
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-none">
            Featured Signatures
          </h2>
        </div>
        <p className="text-xs text-[#6B7280] dark:text-white/50 max-w-xs">
          Three anchor silhouettes defining the current OFF CREST hardware and fleece block.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/10 dark:bg-white/10">
        {featured.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectProduct(item)}
            className="group bg-[#FFFFFF] dark:bg-[#141416] hover:bg-[#F4F5F6] dark:hover:bg-[#1c1c1f] p-5 text-left transition-colors cursor-pointer"
          >
            <div className="relative aspect-[3/4] w-full bg-[#0b0b0c] overflow-hidden mb-4">
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-400 group-hover:scale-[1.03]"
              />
              <span className="absolute top-2.5 right-2.5 p-2 bg-[#0b0b0c]/85 text-[#00ff66] opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#008F39] dark:text-[#00ff66] block">
              {item.sku} · {item.gsmOrSpec}
            </span>
            <div className="flex items-baseline justify-between gap-3 mt-2">
              <h3 className="text-sm font-medium text-[#0b0b0c] dark:text-white group-hover:text-[#008F39] dark:group-hover:text-[#00ff66] transition-colors truncate">
                {item.name}
              </h3>
              <span className="font-mono text-xs font-semibold text-[#008F39] dark:text-[#00ff66] tabular-nums shrink-0">
                {formatINR(item.price)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
