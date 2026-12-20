import React, { useState } from 'react';
import { Image as ImageIcon, User } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

/**
 * Resilient image container with zero-broken-image fallback styling.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-brand-50 via-surface to-brand-100/70 text-brand-700 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="h-11 w-11 rounded-full bg-canvas border border-brand-200 flex items-center justify-center">
          <ImageIcon className="h-5 w-5" strokeWidth={1.6} />
        </div>
        {fallbackLabel && (
          <p className="mt-2.5 text-xs font-medium text-ink-secondary">{fallbackLabel}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface-muted ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
};

interface PersonAvatarPlaceholderProps {
  variant?: 'neutral' | 'male' | 'female';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Clean minimal circular avatar placeholder for teachers, pengurus, and santri.
 */
export const PersonAvatarPlaceholder: React.FC<PersonAvatarPlaceholderProps> = ({
  variant = 'neutral',
  size = 'md',
  className = '',
}) => {
  const sizeClass =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-16 w-16' : 'h-11 w-11';
  const iconClass =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-7 w-7' : 'h-5 w-5';

  const palette =
    variant === 'female'
      ? 'bg-[#EFE6E2] text-[#7A5044] border-[#E3D3CC]'
      : variant === 'male'
        ? 'bg-[#E5ECE8] text-[#2F4F3E] border-[#CEDCD4]'
        : 'bg-surface-muted text-ink-secondary border-border-subtle';

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-full border flex items-center justify-center ${palette} ${className}`}
      aria-hidden="true"
    >
      {variant === 'female' ? (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4.5a4.5 4.5 0 0 0-4.5 4.5c0 2.5.4 4.5 1.5 5.5C7 15.5 5.5 17 5 19.5h14c-.5-2.5-2-4-4-5 1.1-1 1.5-3 1.5-5.5A4.5 4.5 0 0 0 12 4.5Z" />
          <circle cx="12" cy="9.5" r="2.2" />
        </svg>
      ) : (
        <User className={iconClass} strokeWidth={1.7} />
      )}
    </div>
  );
};

interface TeacherPortraitPlaceholderProps {
  gender: 'male' | 'female';
  index: number;
}

/**
 * Dignified portrait-frame placeholder awaiting authentic teacher photos from the mushalla.
 */
export const TeacherPortraitPlaceholder: React.FC<TeacherPortraitPlaceholderProps> = ({
  gender,
  index,
}) => (
  <div
    className={`relative aspect-[4/5] w-24 sm:w-28 shrink-0 overflow-hidden rounded-xl border flex flex-col items-center justify-end ${
      gender === 'female'
        ? 'bg-gradient-to-b from-[#F6EFEA] to-[#EDE1DA] border-[#E3D3CC] text-[#7A5044]'
        : 'bg-gradient-to-b from-brand-50 to-brand-100/80 border-brand-200 text-brand-700'
    }`}
    aria-label={`Placeholder foto potret pengajar ${index}`}
  >
    {/* Subtle portrait silhouette */}
    <svg viewBox="0 0 100 120" className="h-full w-full" fill="none" aria-hidden="true">
      {gender === 'female' ? (
        <>
          <path d="M50 26c-13.5 0-21 10-21 24 0 9 2 18 7 23h28c5-5 7-14 7-23 0-14-7.5-24-21-24Z" fill="currentColor" opacity="0.22" />
          <circle cx="50" cy="50" r="13" fill="currentColor" opacity="0.34" />
          <path d="M18 120c2-24 14-39 32-39s30 15 32 39" fill="currentColor" opacity="0.26" />
        </>
      ) : (
        <>
          <path d="M34 31c0-6 1-9 2.5-10.5 7-1.6 20-1.6 27 0C65 22 66 25 66 31c-9-1-23-1-32 0Z" fill="currentColor" opacity="0.38" />
          <circle cx="50" cy="46" r="13.5" fill="currentColor" opacity="0.32" />
          <path d="M16 120c2.5-25 14.5-41 34-41s31.5 16 34 41" fill="currentColor" opacity="0.26" />
        </>
      )}
    </svg>
    <span className="absolute bottom-1.5 inset-x-1.5 rounded-md bg-canvas/85 py-0.5 text-center text-[10px] font-medium text-ink-secondary">
      Foto asli
    </span>
  </div>
);

/**
 * Clear, unmistakably illustrative example QR code matrix (non-scannable demo pattern)
 * strictly representing the e-TAhfiz donation QR placeholder.
 */
export const ExampleDonationQR: React.FC<{ className?: string }> = ({
  className = 'h-44 w-44',
}) => {
  // Deterministic geometric pattern simulating a crisp QR matrix
  const pattern: [number, number][] = [
    [8, 1], [10, 1], [12, 1],
    [9, 2], [11, 2], [13, 2],
    [8, 3], [12, 3],
    [10, 4], [11, 4], [13, 4],
    [8, 5], [9, 5], [12, 5],
    [1, 8], [3, 8], [5, 8], [7, 8], [9, 8], [13, 8], [15, 8], [17, 8], [19, 8],
    [2, 9], [6, 9], [8, 9], [14, 9], [16, 9], [18, 9],
    [1, 10], [4, 10], [7, 10], [13, 10], [17, 10], [19, 10],
    [3, 11], [5, 11], [6, 11], [14, 11], [15, 11], [18, 11],
    [1, 12], [2, 12], [5, 12], [7, 12], [8, 12], [12, 12], [14, 12], [16, 12], [19, 12],
    [8, 14], [10, 14], [12, 14], [14, 14], [17, 14], [19, 14],
    [9, 15], [11, 15], [15, 15], [16, 15], [18, 15],
    [8, 16], [10, 16], [13, 16], [14, 16], [17, 16], [19, 16],
    [9, 17], [12, 17], [15, 17], [18, 17],
    [8, 18], [11, 18], [13, 18], [16, 18], [19, 18],
    [9, 19], [10, 19], [12, 19], [14, 19], [17, 19],
  ];

  const renderFinder = (x: number, y: number) => (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width="6" height="6" rx="0.8" fill="#16241C" />
      <rect x="1" y="1" width="4" height="4" rx="0.4" fill="#FFFFFF" />
      <rect x="1.8" y="1.8" width="2.4" height="2.4" rx="0.3" fill="#1E6B45" />
    </g>
  );

  return (
    <div className={`relative rounded-xl bg-white p-3.5 border border-border-subtle ${className}`}>
      <svg viewBox="0 0 21 21" className="h-full w-full" aria-label="Ilustrasi QR Code Donasi Contoh">
        {renderFinder(0.5, 0.5)}
        {renderFinder(14.5, 0.5)}
        {renderFinder(0.5, 14.5)}

        {/* Matrix dots */}
        <g fill="#16241C" opacity="0.82">
          {pattern.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width="0.82" height="0.82" rx="0.18" />
          ))}
        </g>

        {/* Subtle center emblem placeholder */}
        <rect x="8.2" y="8.2" width="4.6" height="4.6" rx="1" fill="#FFFFFF" stroke="#1E6B45" strokeWidth="0.35" />
        <path
          d="M9.4 11.2c.6-.7 1.1-1.3 1.1-1.9 0 .6.5 1.2 1.1 1.9"
          stroke="#1E6B45"
          strokeWidth="0.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <line x1="9.3" y1="11.6" x2="11.7" y2="11.6" stroke="#1E6B45" strokeWidth="0.35" strokeLinecap="round" />
      </svg>
    </div>
  );
};
