import { useCallback, useEffect, useRef, useState } from 'react';

const loadedImageCache = new Set<string>();

interface UseImageLoaderOptions {
  /** Preload via an offscreen Image instance before displaying (ideal for campaign/hero imagery). */
  preload?: boolean;
  referrerPolicy?: ReferrerPolicy;
}

export function useImageLoader(
  src: string | undefined | null,
  options: UseImageLoaderOptions = {}
) {
  const { preload = true, referrerPolicy = 'no-referrer' } = options;

  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(() =>
    src && loadedImageCache.has(src) ? src : null
  );
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const isLoaded = Boolean(src && (loadedSrc === src || loadedImageCache.has(src)));
  const hasError = Boolean(src && errorSrc === src);

  const markLoaded = useCallback((targetSrc: string) => {
    loadedImageCache.add(targetSrc);
    setLoadedSrc(targetSrc);
    setErrorSrc((prev) => (prev === targetSrc ? null : prev));
  }, []);

  const handleLoad = useCallback(() => {
    if (!src) return;
    const img = imgRef.current;
    if (img && typeof img.decode === 'function') {
      img
        .decode()
        .catch(() => {})
        .finally(() => markLoaded(src));
    } else {
      markLoaded(src);
    }
  }, [markLoaded, src]);

  const handleError = useCallback(() => {
    if (!src) return;
    setErrorSrc(src);
    setLoadedSrc(src);
  }, [src]);

  useEffect(() => {
    if (!src) return;

    if (loadedImageCache.has(src)) {
      setLoadedSrc(src);
      return;
    }

    const domImg = imgRef.current;
    if (domImg && domImg.complete && domImg.naturalWidth > 0) {
      markLoaded(src);
      return;
    }

    if (!preload) return;

    let cancelled = false;
    const preloader = new Image();
    preloader.referrerPolicy = referrerPolicy;

    const finalizeLoad = () => {
      if (cancelled) return;
      if (typeof preloader.decode === 'function') {
        preloader
          .decode()
          .catch(() => {})
          .finally(() => {
            if (!cancelled) markLoaded(src);
          });
      } else {
        markLoaded(src);
      }
    };

    preloader.onload = finalizeLoad;
    preloader.onerror = () => {
      if (cancelled) return;
      setErrorSrc(src);
      setLoadedSrc(src);
    };
    preloader.src = src;

    if (preloader.complete && preloader.naturalWidth > 0) {
      finalizeLoad();
    }

    return () => {
      cancelled = true;
      preloader.onload = null;
      preloader.onerror = null;
    };
  }, [markLoaded, preload, referrerPolicy, src]);

  return {
    imgRef,
    isLoaded,
    hasError,
    handleLoad,
    handleError,
  };
}
