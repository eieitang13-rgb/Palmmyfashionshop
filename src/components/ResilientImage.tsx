import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6F1EE] via-[#FAF6F4] to-[#EFE6E2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#984554]/60"
        >
          <circle cx="22" cy="22" r="19" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path
            d="M22 9C24.5 14 29 18.5 34 21C29 23.5 24.5 28 22 33C19.5 28 15 23.5 10 21C15 18.5 19.5 14 22 9Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="22" cy="21" r="2.5" fill="currentColor" />
        </svg>
        <p className="font-display text-lg font-semibold text-[#261E1D]">
          PALMMY fashion shop
        </p>
        {fallbackTitle && (
          <p className="mt-1 text-xs text-[#6E5F5C]">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
