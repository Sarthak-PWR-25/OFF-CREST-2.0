interface FooterProps {
  onJumpToSupport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onJumpToSupport }) => {
  return (
    <footer className="bg-[#F6F5F0] dark:bg-[#0E0E10] pt-16 pb-12 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display font-extrabold text-5xl tracking-[0.06em] uppercase text-[#0E0E10] dark:text-[#F6F5F0] inline-block mb-3"
            >
              OFF CREST
            </a>
            <p className="text-sm text-[#575652] dark:text-[#A8A7A1] max-w-sm leading-relaxed">
              Independent streetwear built at the intersection of comic ink, performance automobiles, and heavyweight
              apparel craftsmanship.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#0E0E10] dark:text-[#F6F5F0] font-semibold mb-3">
              Storefront
            </h3>
            <ul className="space-y-2 text-sm text-[#575652] dark:text-[#A8A7A1]">
              <li>
                <a href="#shop" className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors">
                  Shop All Drops
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#newsletter" className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors">
                  Drop 05 Early Access
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#0E0E10] dark:text-[#F6F5F0] font-semibold mb-3">
              Client Care
            </h3>
            <ul className="space-y-2 text-sm text-[#575652] dark:text-[#A8A7A1]">
              <li>
                <button
                  type="button"
                  onClick={onJumpToSupport}
                  className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors cursor-pointer"
                >
                  Shipping &amp; 14-Day Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onJumpToSupport}
                  className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors cursor-pointer"
                >
                  Direct Studio Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#0E0E10] dark:text-[#F6F5F0] font-semibold mb-3">
              Community
            </h3>
            <ul className="space-y-2 text-sm text-[#575652] dark:text-[#A8A7A1]">
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors"
                >
                  Instagram @offcrest.shop
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors"
                >
                  TikTok Lookbooks
                </a>
              </li>
              <li>
                <a
                  href="https://www.offcrest.shop/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D93800] dark:hover:text-[#FF4D00] transition-colors"
                >
                  Official Storefront
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#575652] dark:text-[#A8A7A1]">
          <p>© 2026 OFF CREST. Unofficial Brand Redesign Concept.</p>
          <p>support@offcrest.shop</p>
        </div>
      </div>
    </footer>
  );
};
