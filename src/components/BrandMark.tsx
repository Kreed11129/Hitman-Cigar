import { useState } from 'react';

interface BrandMarkProps {
  compact?: boolean;
}

export function FedoraEmblem({ className = 'w-9 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Fedora crown */}
      <path
        d="M17.5 23.5L21.5 9.5C22.1 7.6 24.3 6.5 26.2 7.2L32 9.4L37.8 7.2C39.7 6.5 41.9 7.6 42.5 9.5L46.5 23.5"
        fill="#D7B26A"
      />
      {/* Dark crown ribbon crease */}
      <path
        d="M18.6 19.6C24.2 21.8 39.8 21.8 45.4 19.6"
        stroke="#0B0A08"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Sweeping fedora brim */}
      <path
        d="M4 25.2C14.5 28.4 49.5 28.4 60 25.2C56.2 29.8 46.8 32.4 32 32.4C17.2 32.4 7.8 29.8 4 25.2Z"
        fill="#D7B26A"
      />
      {/* Subtle noir collar / lapel silhouette underneath */}
      <path
        d="M21 34.5L32 42.5L43 34.5L39.6 33.4L32 37.8L24.4 33.4L21 34.5Z"
        fill="#D7B26A"
      />
      <path
        d="M25.5 34.2L29.2 36.2L27.4 37.8Z"
        fill="#0B0A08"
      />
      <path
        d="M38.5 34.2L34.8 36.2L36.6 37.8Z"
        fill="#0B0A08"
      />
    </svg>
  );
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
      <FedoraEmblem className={compact ? 'w-8 h-6 shrink-0' : 'w-10 h-7 shrink-0'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display uppercase text-ivory tracking-[0.04em] ${
            compact ? 'text-[20px]' : 'text-[23px]'
          }`}
        >
          HITMAN
        </span>
        <span className="mt-[3px] text-[9px] font-medium uppercase tracking-[0.34em] text-brass">
          CIGARS
        </span>
      </span>
    </span>
  );
}

interface CigarImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CigarImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'HITMAN',
}: CigarImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#19150f] via-[#0f0d0a] to-[#080705] text-brass/80 ${className}`}
        role="img"
        aria-label={alt}
      >
        <FedoraEmblem className="w-12 h-9 opacity-70" />
        <span className="mt-3 text-[10px] tracking-[0.28em] uppercase text-stone/70">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function BodyMeter({ score, label }: { score: 1 | 2 | 3; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((pip) => (
          <span
            key={pip}
            className={`w-[6px] h-[6px] rounded-full ${
              pip <= score ? 'bg-brass' : 'bg-[#3c3428]'
            }`}
          />
        ))}
      </span>
      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ash">
        {label}
      </span>
    </span>
  );
}
