import React from 'react';

interface CutoutAlagaPortraitProps {
  src: string;
  webpSrc?: string;
  alt: string;
  className?: string;
}

export const CutoutAlagaPortrait: React.FC<CutoutAlagaPortraitProps> = ({
  src,
  webpSrc,
  alt,
  className = '',
}) => {
  return (
    <picture className="block h-full w-full">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        className={className}
        draggable={false}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
      />
    </picture>
  );
};
