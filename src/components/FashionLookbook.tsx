import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_ENTRIES, Product } from '../data/catalog';

interface FashionLookbookProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const FashionLookbook: React.FC<FashionLookbookProps> = ({
  products,
  onSelectProduct,
}) => {
  const findProduct = (id: string) => products.find((p) => p.id === id);

  return (
    <section
      id="lookbook"
      aria-label="Interactive Fashion Lookbook"
      className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200"
    >
      <div className="px-5 sm:px-8 py-6 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            Season 04 Editorial
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-none">
            The Lookbook
          </h2>
        </div>
        <p className="text-xs text-[#6B7280] dark:text-white/50 max-w-xs">
          Styled on concrete rooftops and midnight decks. Select any plate to inspect the garment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 dark:bg-white/10">
        {LOOKBOOK_ENTRIES.map((look, idx) => (
          <div
            key={look.id}
            className="group bg-[#FFFFFF] dark:bg-[#141416] hover:bg-[#F4F5F6] dark:hover:bg-[#1c1c1f] p-5 sm:p-7 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="relative aspect-[4/5] w-full bg-[#0b0b0c] overflow-hidden">
              <img
                src={look.image}
                alt={`${look.collectionLabel} — ${look.location}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 left-3 px-2 py-1 bg-[#0b0b0c]/85 font-mono text-[10px] text-[#00ff66]">
                0{idx + 1} · {look.location}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#008F39] dark:text-[#00ff66]">
                  {look.collectionLabel}
                </p>
                <p className="text-xs text-[#4B5563] dark:text-white/65 mt-1">{look.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const p = findProduct(look.productId);
                  if (p) onSelectProduct(p);
                }}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#0b0b0c] dark:text-white hover:text-[#008F39] dark:hover:text-[#00ff66] border-b border-current pb-0.5 transition-colors cursor-pointer"
              >
                <span>Shop the Look</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
