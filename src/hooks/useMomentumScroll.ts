import { RefObject, useCallback, useEffect, useRef, useState } from 'react';
import {
  useMotionValue,
  useMotionValueEvent,
  useSpring,
} from 'motion/react';

interface VelocitySample {
  x: number;
  t: number;
}

interface UseMomentumScrollOptions {
  /** Multiplier for flick throw distance (seconds of velocity projection). */
  momentumFactor?: number;
  /** Minimum travel in px before click suppression engages. */
  dragThresholdPx?: number;
  /** Spring stiffness for fluid inertial coasting and button step scrolling. */
  stiffness?: number;
  /** Baseline spring damping before applying friction. */
  damping?: number;
  /** Spring mass for weighted, luxury inertia. */
  mass?: number;
  /** Surface friction multiplier (> 1 brakes harder for a heavier, weighted stop). */
  friction?: number;
}

export function useMomentumScroll(
  railRef: RefObject<HTMLDivElement | null>,
  options: UseMomentumScrollOptions = {}
) {
  const {
    momentumFactor = 0.3,
    dragThresholdPx = 8,
    stiffness = 185,
    damping = 30,
    mass = 0.85,
    friction = 1.25,
  } = options;

  const effectiveDamping = Math.max(12, damping * friction);

  const isDraggingRef = useRef(false);
  const isSpringActiveRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const targetLeftRef = useRef(0);
  const draggedDistanceRef = useRef(0);
  const samplesRef = useRef<VelocitySample[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const scrollTargetMV = useMotionValue(0);
  const scrollSpring = useSpring(scrollTargetMV, {
    stiffness,
    damping: effectiveDamping,
    mass,
    restDelta: 0.4,
    restSpeed: 0.5,
  });

  const stopMomentum = useCallback(() => {
    isSpringActiveRef.current = false;
    const el = railRef.current;
    if (el) {
      scrollTargetMV.jump(el.scrollLeft);
      scrollSpring.jump(el.scrollLeft);
    }
  }, [railRef, scrollSpring, scrollTargetMV]);

  useMotionValueEvent(scrollSpring, 'change', (latest) => {
    if (!isSpringActiveRef.current) return;
    const el = railRef.current;
    if (!el) return;
    el.scrollLeft = latest;
    if (Math.abs(latest - targetLeftRef.current) < 0.6) {
      el.scrollLeft = targetLeftRef.current;
      isSpringActiveRef.current = false;
    }
  });

  const animateScrollTo = useCallback(
    (targetLeft: number) => {
      const el = railRef.current;
      if (!el) return;

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const clampedTarget = Math.max(0, Math.min(maxScroll, targetLeft));
      const startLeft = el.scrollLeft;

      if (Math.abs(clampedTarget - startLeft) < 0.5) return;

      targetLeftRef.current = clampedTarget;
      scrollTargetMV.jump(startLeft);
      scrollSpring.jump(startLeft);
      isSpringActiveRef.current = true;
      scrollTargetMV.set(clampedTarget);
    },
    [railRef, scrollSpring, scrollTargetMV]
  );

  const launchInertiaFromSamples = useCallback(() => {
    const el = railRef.current;
    if (!el) return;

    const now = performance.now();
    const samples = samplesRef.current.filter((s) => now - s.t <= 105);
    samplesRef.current = [];

    if (samples.length < 2) return;

    const first = samples[0];
    const last = samples[samples.length - 1];
    const dtSeconds = (last.t - first.t) / 1000;
    if (dtSeconds <= 0.004) return;

    const velocityPxPerSec = (last.x - first.x) / dtSeconds;
    if (Math.abs(velocityPxPerSec) < 95) return;

    // Aggressive non-linear deceleration curve damped by surface friction
    const clampedSpeed = Math.min(2800, Math.abs(velocityPxPerSec));
    const speedRatio = clampedSpeed / 2800;
    const curvedTravel = Math.pow(speedRatio, 0.78) * 2800;
    const effectiveThrow = momentumFactor / Math.max(0.45, friction);
    const throwDelta = -Math.sign(velocityPxPerSec) * curvedTravel * effectiveThrow;

    animateScrollTo(el.scrollLeft + throwDelta);
  }, [animateScrollTo, friction, momentumFactor, railRef]);

  // Axis-locked mobile touch handler: preserves native vertical scroll while applying unified spring inertia horizontally
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    let touchActive = false;
    let touchId: number | null = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchScrollStart = 0;
    let touchAxis: 'pending' | 'horizontal' | 'vertical' = 'pending';

    const handleTouchStart = (e: TouchEvent) => {
      stopMomentum();
      if (e.touches.length !== 1) {
        touchActive = false;
        return;
      }
      const touch = e.touches[0];
      touchActive = true;
      touchId = touch.identifier;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchScrollStart = el.scrollLeft;
      touchAxis = 'pending';
      draggedDistanceRef.current = 0;
      samplesRef.current = [{ x: touch.clientX, t: performance.now() }];
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchActive || touchId === null) return;
      const touch = Array.from(e.touches).find((t) => t.identifier === touchId);
      if (!touch) return;

      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;

      if (touchAxis === 'pending') {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) >= Math.abs(dx)) {
          touchAxis = 'vertical';
          touchActive = false;
          setIsDragging(false);
          return;
        }
        touchAxis = 'horizontal';
        setIsDragging(true);
      }

      if (touchAxis === 'horizontal') {
        if (e.cancelable) e.preventDefault();
        draggedDistanceRef.current = Math.max(draggedDistanceRef.current, Math.abs(dx));

        const nextLeft = touchScrollStart - dx;
        el.scrollLeft = nextLeft;
        scrollTargetMV.jump(el.scrollLeft);
        scrollSpring.jump(el.scrollLeft);

        const now = performance.now();
        samplesRef.current.push({ x: touch.clientX, t: now });
        const cutoff = now - 100;
        while (samplesRef.current.length > 2 && samplesRef.current[0].t < cutoff) {
          samplesRef.current.shift();
        }
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchActive || touchId === null) return;
      const ended = Array.from(e.changedTouches).some((t) => t.identifier === touchId);
      if (!ended) return;

      const wasHorizontal = touchAxis === 'horizontal';
      touchActive = false;
      touchId = null;
      touchAxis = 'pending';
      setIsDragging(false);

      if (wasHorizontal) {
        launchInertiaFromSamples();
      } else {
        samplesRef.current = [];
      }
    };

    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });
    el.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      isSpringActiveRef.current = false;
      setIsDragging(false);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [launchInertiaFromSamples, railRef, scrollSpring, scrollTargetMV, stopMomentum]);

  const scrollByStep = useCallback(
    (dir: -1 | 1, ratio = 0.65) => {
      const el = railRef.current;
      if (!el) return;
      const step = Math.max(240, Math.round(el.clientWidth * ratio));
      const base = isSpringActiveRef.current ? targetLeftRef.current : el.scrollLeft;
      animateScrollTo(base + dir * step);
    },
    [animateScrollTo, railRef]
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = railRef.current;
      if (!el) return;

      // Touch gestures are handled via axis-locked native touch listeners
      if (e.pointerType === 'touch') return;

      stopMomentum();
      if (e.button !== 0) return;

      isDraggingRef.current = true;
      setIsDragging(true);
      activePointerIdRef.current = e.pointerId;
      startXRef.current = e.clientX;
      scrollStartRef.current = el.scrollLeft;
      draggedDistanceRef.current = 0;
      samplesRef.current = [{ x: e.clientX, t: performance.now() }];
    },
    [railRef, stopMomentum]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current || e.pointerId !== activePointerIdRef.current) return;
      const el = railRef.current;
      if (!el) return;

      const dx = e.clientX - startXRef.current;
      draggedDistanceRef.current = Math.max(draggedDistanceRef.current, Math.abs(dx));

      if (draggedDistanceRef.current > dragThresholdPx && !el.hasPointerCapture?.(e.pointerId)) {
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer already released
        }
      }

      const nextLeft = scrollStartRef.current - dx;
      el.scrollLeft = nextLeft;
      scrollTargetMV.jump(el.scrollLeft);
      scrollSpring.jump(el.scrollLeft);

      const now = performance.now();
      samplesRef.current.push({ x: e.clientX, t: now });
      const cutoff = now - 100;
      while (samplesRef.current.length > 2 && samplesRef.current[0].t < cutoff) {
        samplesRef.current.shift();
      }
    },
    [dragThresholdPx, railRef, scrollSpring, scrollTargetMV]
  );

  const finishDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current || e.pointerId !== activePointerIdRef.current) return;
      const el = railRef.current;
      isDraggingRef.current = false;
      setIsDragging(false);
      activePointerIdRef.current = null;

      if (el?.hasPointerCapture?.(e.pointerId)) {
        try {
          el.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
      }

      if (!el) return;
      launchInertiaFromSamples();
    },
    [launchInertiaFromSamples, railRef]
  );

  const onClickCapture = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (draggedDistanceRef.current > dragThresholdPx) {
        e.preventDefault();
        e.stopPropagation();
        draggedDistanceRef.current = 0;
      }
    },
    [dragThresholdPx]
  );

  const wasDragged = useCallback(() => draggedDistanceRef.current > dragThresholdPx, [dragThresholdPx]);

  return {
    railHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onWheel: stopMomentum,
      onClickCapture,
    },
    isDragging,
    scrollSpring,
    scrollByStep,
    animateScrollTo,
    stopMomentum,
    wasDragged,
  };
}
