import React, { useState, useEffect } from 'react';

export interface ScreenshotPlaceholderProps {
  id?: string;
  label: string;
  intendedScreen?: string;
  caption?: string;
  fileName?: string;
  aspectRatio?: 'portrait' | 'landscape' | 'wide' | 'square';
  customAspectRatio?: string;
  preFramed?: boolean;
  deviceType?: 'mobile' | 'desktop' | 'component';
  imageUrl?: string;
  imageAlt?: string;
  className?: string;
  number?: string;
}

export const ScreenshotPlaceholder: React.FC<ScreenshotPlaceholderProps> = ({
  id,
  label,
  intendedScreen,
  caption,
  fileName,
  aspectRatio = 'landscape',
  customAspectRatio,
  preFramed = false,
  deviceType = 'mobile',
  imageUrl,
  imageAlt,
  className = '',
  number,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const resolvedSrc = fileName ? (imageUrl || `/assets/${fileName}`) : imageUrl;

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [resolvedSrc]);

  // Map aspect ratio to Tailwind classes (used when customAspectRatio is not provided)
  const aspectClass = customAspectRatio
    ? ''
    : aspectRatio === 'portrait'
    ? 'aspect-[4/5]'
    : aspectRatio === 'wide'
    ? 'aspect-[21/9] sm:aspect-[16/9]'
    : aspectRatio === 'square'
    ? 'aspect-square'
    : 'aspect-[16/10]';

  // When fileName is provided (structured screen slots), show a clean light grey rounded box
  // with centered "id · fileName", while checking if the real asset exists at imageUrl.
  if (fileName) {
    const placeholderText = id ? `${id} · ${fileName}` : fileName;

    return (
      <figure className={`group ${className}`}>
        <div
          className={`relative ${aspectClass} w-full flex items-center justify-center transition-all duration-200 ${
            preFramed
              ? imgLoaded
                ? 'bg-transparent'
                : 'rounded-lg bg-[#E9E8E4]'
              : 'overflow-hidden rounded-lg bg-[#E9E8E4] border border-[#DED7CB] group-hover:border-[#C5BCAD]'
          }`}
          style={customAspectRatio ? { aspectRatio: customAspectRatio } : undefined}
          role={!imgLoaded ? 'img' : undefined}
          aria-label={!imgLoaded ? imageAlt || label : undefined}
        >
          {!imgError && resolvedSrc && (
            <img
              src={resolvedSrc}
              alt={imageAlt || label}
              className={`w-full h-full ${
                preFramed ? 'object-contain' : 'object-cover'
              } object-center transition-opacity duration-300 ${
                imgLoaded ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
              }`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
            />
          )}

          {!imgLoaded && (
            <span className="font-mono text-xs text-[#69695F] text-center px-4 select-all">
              {placeholderText}
            </span>
          )}
        </div>
      </figure>
    );
  }

  // Legacy placeholder behavior for other projects
  const defaultPlaceholder =
    aspectRatio === 'portrait'
      ? '/assets/mobile-placeholder.svg'
      : '/assets/placeholder.svg';

  const hasCustomImage = Boolean(imageUrl);
  const activeImage = imageUrl || defaultPlaceholder;
  const useFramelessContain = preFramed && hasCustomImage;

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative ${aspectClass} w-full flex items-center justify-center transition-all duration-200 ${
          useFramelessContain
            ? 'bg-transparent'
            : 'overflow-hidden rounded-lg bg-[#EEE8DE] border border-[#DED7CB] group-hover:border-[#C5BCAD]'
        }`}
        style={customAspectRatio ? { aspectRatio: customAspectRatio } : undefined}
      >
        <img
          src={activeImage}
          alt={imageAlt || label}
          className={`w-full h-full ${
            useFramelessContain
              ? 'object-contain object-center'
              : 'object-cover object-center group-hover:scale-[1.01] transition-transform duration-300'
          }`}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        {!useFramelessContain && (
          /* Subtle pill tag indicating screen title or device type */
          <div className="absolute top-2.5 left-2.5 bg-[#282923]/80 backdrop-blur-xs text-[10px] text-white px-2 py-0.5 rounded font-mono">
            {number || (deviceType === 'mobile' ? 'Mobile' : 'Web View')}
          </div>
        )}
      </div>
    </figure>
  );
};

interface CoverImageSlotProps {
  src: string;
  alt: string;
  fileName?: string;
  screenId?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export const CoverImageSlot: React.FC<CoverImageSlotProps> = ({
  src,
  alt,
  fileName,
  screenId,
  className = '',
  imgClassName = 'w-full h-full object-cover object-top',
  loading = 'lazy',
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [src, fileName]);

  const placeholderText = fileName
    ? screenId
      ? `${screenId} · ${fileName}`
      : fileName
    : '';

  return (
    <div
      className={`relative overflow-hidden bg-[#E9E8E4] flex items-center justify-center ${className}`}
      role={fileName && !imgLoaded ? 'img' : undefined}
      aria-label={fileName && !imgLoaded ? alt : undefined}
    >
      {!imgError && (
        <img
          src={src}
          alt={alt}
          className={`${imgClassName} ${
            fileName && !imgLoaded ? 'opacity-0 absolute inset-0 pointer-events-none' : 'opacity-100'
          }`}
          loading={fileName ? undefined : loading}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
        />
      )}

      {fileName && !imgLoaded && (
        <span className="font-mono text-xs text-[#69695F] text-center px-4 select-all">
          {placeholderText}
        </span>
      )}
    </div>
  );
};
