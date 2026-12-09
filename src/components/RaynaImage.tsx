import { useState } from 'react';

interface RaynaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function RaynaImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'راینا',
  loading = 'lazy',
}: RaynaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#122E23] via-[#0B2118] to-[#071610] text-[#D4A857] ${className}`}
      >
        <svg
          width="48"
          height="36"
          viewBox="0 0 48 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <rect
            x="2"
            y="2"
            width="44"
            height="32"
            rx="6"
            stroke="#C49A6C"
            strokeWidth="2.5"
          />
          <rect x="7" y="7" width="34" height="22" rx="3" fill="#071912" />
          <path
            d="M12 22L18 16L23 19L30 12L36 15"
            stroke="#D4A857"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-sm font-medium text-[#F5EFE4]/80">{fallbackLabel}</span>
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
}
