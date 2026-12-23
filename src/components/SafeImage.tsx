import React, { useState } from 'react';
import { BrandEmblem } from './BrandEmblem';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
  theme?: 'dark' | 'light';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
  theme = 'dark',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${
          theme === 'dark'
            ? 'surface-charcoal-gradient text-[#E8E1D5]/80'
            : 'surface-ivory-gradient text-[#34383A]'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandEmblem variant={theme === 'dark' ? 'light' : 'dark'} showWordmarks={false} compact />
        {fallbackLabel && <span className="text-xs tracking-wide">{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
