import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  fallbackBg?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  priority = false,
  fallbackBg = '#1B1F2E',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: fallbackBg }}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center bg-halftone-dark"
          role="img"
          aria-label={alt}
        >
          <ImageOff className="h-8 w-8 text-[#FFD600]" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-[#FAF6EE]/85 max-w-xs">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
