import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATEGORY_SHOWCASES, ProductCategory } from '../data/catalog';
import { SupportTab } from './SizingAndSupportSection';

interface SidebarNavPaneProps {
  activeCategory: 'All' | ProductCategory;
  onNavigateSection: (sectionId: string) => void;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  onJumpToSupport: (tab: SupportTab) => void;
}

export const SidebarNavPane: React.FC<SidebarNavPaneProps> = ({
  activeCategory,
  onNavigateSection,
  onSelectCategory,
  onJumpToSupport,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <aside
      aria-label="Storefront Index Navigation"
      className="hidden lg:flex flex-col bg-[#FFFFFF] dark:bg-[#141416] border border-black/10 dark:border-white/10 overflow-y-auto no-scrollbar"
    >
      <div className="px-4 py-3 border-b border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66]">
          Navigation
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-white/40">
          Drop 04
        </span>
      </div>

      {/* Numbered Section Index */}
      <nav className="p-5 border-b border-black/10 dark:border-white/10" aria-label="Section Directory">
        <ul className="space-y-2.5">
          {[
            { num: '01', label: 'Home', action: () => onNavigateSection('center-top') },
            { num: '02', label: 'All Products', action: () => onSelectCategory('All') },
            { num: '03', label: 'Collections', action: () => onNavigateSection('collections') },
            { num: '04', label: 'Lookbook', action: () => onNavigateSection('lookbook') },
            { num: '05', label: 'Order Tracking', action: () => onJumpToSupport('tracker') },
            { num: '06', label: 'Brand Story', action: () => onNavigateSection('about') },
          ].map((item) => (
            <li key={item.num}>
              <button
                type="button"
                onClick={item.action}
                className="w-full group flex items-center justify-between py-1 text-left text-sm text-[#4B5563] dark:text-white/55 hover:text-[#008F39] dark:hover:text-[#00ff66] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#9CA3AF] dark:text-white/35 group-hover:text-[#008F39] dark:group-hover:text-[#00ff66] tabular-nums">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Quick Category Filter Index */}
      <div className="p-5 border-b border-black/10 dark:border-white/10">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7280] dark:text-white/40 mb-3">
          Divisions
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
              activeCategory === 'All'
                ? 'bg-[#00ff66] text-[#0b0b0c] font-semibold'
                : 'text-[#4B5563] dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#0b0b0c] dark:hover:text-white'
            }`}
          >
            <span>All Silhouettes</span>
            <span className="font-mono text-[10px] tabular-nums">08</span>
          </button>
          {CATEGORY_SHOWCASES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#00ff66] text-[#0b0b0c] font-semibold'
                    : 'text-[#4B5563] dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#0b0b0c] dark:hover:text-white'
                }`}
              >
                <span className="truncate">{cat.title}</span>
                <span className="font-mono text-[10px] tabular-nums">{cat.number}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Dispatch 05 Newsletter Pane */}
      <div className="mt-auto p-5 bg-black/[0.02] dark:bg-black/30">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block">
          Dispatch 05
        </span>
        <p className="text-xs text-[#6B7280] dark:text-white/45 mt-2 leading-relaxed">
          Early access before the public grid opens.
        </p>

        {subscribed ? (
          <div className="mt-3 flex items-center gap-2 text-xs text-[#008F39] dark:text-[#00ff66] font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Subscribed: {email}</span>
          </div>
        ) : (
          <form onSubmit={handleDispatchSubmit} className="mt-3 space-y-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="USER@STREET.SYS"
              aria-label="Early access email"
              className="w-full px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/10 text-xs font-mono text-[#0b0b0c] dark:text-white placeholder:text-[#9CA3AF] dark:placeholder:text-white/35 focus:outline-none focus:border-[#008F39] dark:focus:border-[#00ff66]"
            />
            <button
              type="submit"
              className="w-full py-2 bg-[#0b0b0c] dark:bg-[#00ff66] text-white dark:text-[#0b0b0c] hover:opacity-90 font-mono text-[10px] uppercase tracking-[0.16em] font-semibold transition-opacity cursor-pointer"
            >
              Join Dispatch
            </button>
          </form>
        )}
      </div>
    </aside>
  );
};
