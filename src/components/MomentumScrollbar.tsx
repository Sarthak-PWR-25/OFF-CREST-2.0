import React, { RefObject, useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface MomentumScrollbarProps {
  railRef: RefObject<HTMLDivElement | null>;
  scrollXProgress: MotionValue<number>;
  isDragging?: boolean;
  tone?: 'light-adaptive' | 'dark-surface';
  className?: string;
}

export const MomentumScrollbar: React.FC<MomentumScrollbarProps> = ({
  railRef,
  scrollXProgress,
  isDragging = false,
  tone = 'light-adaptive',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const hideTimerRef = useRef<number | null>(null);
  const lastProgressRef = useRef<number>(0);

  const [isScrolling, setIsScrolling] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [thumbPct, setThumbPct] = useState(32);

  const smoothProgress = useSpring(scrollXProgress, {
    stiffness: 260,
    damping: 30,
    mass: 0.35,
  });
  const activeProgress = prefersReducedMotion ? scrollXProgress : smoothProgress;

  const scheduleHide = useCallback(() => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setIsScrolling(false);
      hideTimerRef.current = null;
    }, 850);
  }, []);

  const syncMetrics = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const overflow = el.scrollWidth - el.clientWidth > 6;
    setHasOverflow(overflow);
    if (overflow && el.scrollWidth > 0) {
      const ratio = Math.round((el.clientWidth / el.scrollWidth) * 100);
      setThumbPct(Math.max(18, Math.min(68, ratio)));
    }
  }, [railRef]);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    syncMetrics();
    const ro = new ResizeObserver(syncMetrics);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [railRef, syncMetrics]);

  useEffect(() => {
    if (isDragging && hasOverflow) {
      setIsScrolling(true);
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    } else if (!isDragging && isScrolling) {
      scheduleHide();
    }
  }, [hasOverflow, isDragging, isScrolling, scheduleHide]);

  useMotionValueEvent(scrollXProgress, 'change', (latest) => {
    const el = railRef.current;
    const overflow = el ? el.scrollWidth - el.clientWidth > 6 : hasOverflow;
    if (overflow && Math.abs(latest - lastProgressRef.current) > 0.0005) {
      lastProgressRef.current = latest;
      setHasOverflow(true);
      setIsScrolling(true);
      if (!isDragging) {
        scheduleHide();
      }
    } else {
      lastProgressRef.current = latest;
    }
  });

  const isVisible = hasOverflow && (isDragging || isScrolling);

  // Thumb position slides smoothly across the remaining track width
  const thumbLeft = useTransform(activeProgress, [0, 1], ['0%', `${100 - thumbPct}%`]);
  // Track fill width grows smoothly with progress
  const fillWidth = useTransform(activeProgress, [0, 1], ['14%', '100%']);

  const trackBg =
    tone === 'dark-surface'
      ? 'bg-white/12 border-white/15'
      : 'bg-black/[0.08] dark:bg-white/12 border-black/[0.06] dark:border-white/15';

  return (
    <div
      className={`h-3 flex items-center justify-center pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, width: '62%' }}
        animate={
          prefersReducedMotion
            ? { opacity: isVisible ? 1 : 0, width: '100%' }
            : {
                opacity: isVisible ? 1 : 0,
                width: isVisible ? '100%' : '62%',
              }
        }
        transition={{
          opacity: { duration: isVisible ? 0.16 : 0.42, ease: 'easeOut' },
          width: { type: 'spring', stiffness: 280, damping: 28, mass: 0.6 },
        }}
        className={`relative h-[4px] rounded-full border backdrop-blur-md overflow-hidden ${trackBg}`}
      >
        {/* Subtle progressive fill animating width */}
        <motion.div
          style={{ width: fillWidth }}
          className="absolute inset-y-0 left-0 rounded-full bg-[#FF4D00]/25"
        />

        {/* Active pill thumb with spring width expansion on drag */}
        <motion.div
          style={{ left: thumbLeft }}
          animate={{
            width: isDragging ? `${Math.min(76, thumbPct + 5)}%` : `${thumbPct}%`,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          className="absolute inset-y-0 rounded-full bg-[#FF4D00] shadow-[0_0_12px_rgba(255,77,0,0.6)]"
        />
      </motion.div>
    </div>
  );
};
