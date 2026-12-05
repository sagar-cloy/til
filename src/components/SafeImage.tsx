import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#131D3A] to-[#1E1642] p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#93C5FD]"
        >
          <Code2 className="h-5 w-5" />
        </div>
        <p className="font-display text-base font-semibold text-[#F1F5F9]">
          {fallbackTitle}
        </p>
        {fallbackSubtitle ? (
          <p className="mt-1 text-xs text-[#94A3B8]">{fallbackSubtitle}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B1120] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
