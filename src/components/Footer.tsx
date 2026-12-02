import React from 'react';
import { SupportTab } from './SizingAndSupportSection';

interface FooterProps {
  onJumpToSupport: (tab: SupportTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onJumpToSupport }) => {
  return (
    <footer className="col-span-full bg-[#FFFFFF] dark:bg-[#141416] border border-black/10 dark:border-white/10 px-4 sm:px-6 py-3 transition-colors duration-200">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/45">
        <span className="text-[#008F39] dark:text-[#00ff66] font-medium">
          © 2026 OFF CREST · Unofficial Brand Redesign Concept
        </span>

        <div className="flex flex-wrap items-center gap-5 sm:gap-7">
          <button
            type="button"
            onClick={() => onJumpToSupport('matrix')}
            className="hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer"
          >
            Size Matrix
          </button>
          <button
            type="button"
            onClick={() => onJumpToSupport('policies')}
            className="hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer"
          >
            14-Day Returns
          </button>
          <button
            type="button"
            onClick={() => onJumpToSupport('tracker')}
            className="hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer"
          >
            Order Tracker
          </button>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#0b0b0c] dark:hover:text-white transition-colors"
          >
            Instagram / @offcrest.shop
          </a>
          <span>support@offcrest.shop</span>
        </div>
      </div>
    </footer>
  );
};
