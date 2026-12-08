import React from 'react';
import { useImageLoader } from '../hooks/useImageLoader';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  wrapperClassName?: string;
  preload?: boolean;
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  className = '',
  wrapperClassName = '',
  preload,
  onLoad,
  onError,
  ...rest
}) => {
  const { imgRef, isLoaded, handleLoad, handleError } = useImageLoader(src, {
    preload: preload ?? loading === 'eager',
    referrerPolicy,
  });

  return (
    <span className={`relative block w-full h-full overflow-hidden ${wrapperClassName}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#1B1B20] transition-opacity duration-500 ease-out ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,77,0,0.18),transparent_58%),radial-gradient(circle_at_75%_75%,rgba(255,255,255,0.09),transparent_60%)] blur-xl scale-110 animate-pulse" />
      </span>

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        referrerPolicy={referrerPolicy}
        onLoad={(e) => {
          handleLoad();
          onLoad?.(e);
        }}
        onError={(e) => {
          handleError();
          onError?.(e);
        }}
        className={`w-full h-full object-cover object-center transition-[opacity,filter,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-lg scale-105'
        } ${className}`}
        {...rest}
      />
    </span>
  );
};
