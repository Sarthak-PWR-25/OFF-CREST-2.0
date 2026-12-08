import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface DropdownOption {
  value: string;
  label: string;
  hint?: string;
}

interface ColorOSDropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
  align?: 'left' | 'right';
  variant?: 'pill' | 'squircle';
}

export const ColorOSDropdown: React.FC<ColorOSDropdownProps> = ({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
  align = 'right',
  variant = 'pill',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const radiusClass = variant === 'pill' ? 'rounded-full' : 'rounded-[16px]';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`btn-interactive coloros-btn-surface w-full inline-flex items-center justify-between gap-3 px-4 py-2.5 ${radiusClass} text-xs font-semibold text-[#0E0E10] dark:text-[#F6F5F0] cursor-pointer transition-all ${
          isOpen
            ? 'border-[#FF4D00]/70 ring-2 ring-[#FF4D00]/25 bg-white/90 dark:bg-white/[0.12]'
            : ''
        }`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-black/[0.06] dark:bg-white/[0.1]"
        >
          <ChevronDown className="w-3.5 h-3.5 text-[#D93800] dark:text-[#FF4D00]" aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: 8, scale: 0.94, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 6, scale: 0.95, filter: 'blur(8px)' }}
            transition={{ type: 'spring', stiffness: 420, damping: 30, mass: 0.8 }}
            className={`coloros-panel absolute top-full mt-2 ${
              align === 'right' ? 'right-0' : 'left-0'
            } min-w-[210px] w-full rounded-[22px] p-1.5 z-50 origin-top`}
          >
            {options.map((opt, idx) => {
              const active = opt.value === value;
              return (
                <motion.button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.18 }}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-[15px] text-left text-xs font-medium flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#FF4D00]/16 dark:bg-[#FF4D00]/20 text-[#D93800] dark:text-[#FF4D00] font-semibold'
                      : 'text-[#0E0E10] dark:text-[#F6F5F0] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] hover:translate-x-0.5'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      active
                        ? 'bg-[#FF4D00] text-[#0E0E10] scale-100'
                        : 'scale-75 opacity-0'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[2.6]" aria-hidden="true" />
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
