import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Circular emblem inspired directly by the Mushalla Tahfiz logo in the PDF:
 * outer green seal ring with a central dome/arch and open Al-Qur'an motif.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  const dimension = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-20 w-20' : 'h-10 w-10';

  return (
    <div
      className={`${dimension} shrink-0 rounded-full bg-white ring-1 ring-brand-200 flex items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full p-1" fill="none">
        {/* Outer botanical green ring */}
        <circle cx="50" cy="50" r="46" stroke="#1E6B45" strokeWidth="4" />
        <circle cx="50" cy="50" r="39" stroke="#C5DDCF" strokeWidth="1" strokeDasharray="2 2.5" />

        {/* Subtle circular crescent/star accent at top */}
        <path
          d="M50 18c-3.5 0-6.2 2.5-6.6 5.8 1.1-1.3 2.7-2.2 4.6-2.2 3.3 0 6 2.7 6 6 0 .4 0 .8-.1 1.2 1.8-1.2 3-3.2 3-5.5 0-2.9-3.1-5.3-6.9-5.3Z"
          fill="#1E6B45"
        />

        {/* Stylized dome / mosque arch lines */}
        <path
          d="M32 54c0-10.5 8-18.5 18-23 10 4.5 18 12.5 18 23"
          stroke="#1E6B45"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M40 54c0-6 4.5-11 10-14 5.5 3 10 8 10 14"
          stroke="#33855C"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M50 31v22"
          stroke="#1E6B45"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Open Mushaf / book curve at base */}
        <path
          d="M27 59c8.5 1.5 16 5 23 10.5C57 64 64.5 60.5 73 59"
          stroke="#1E6B45"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31 66c6.8 1.4 13.3 4.2 19 8.5 5.7-4.3 12.2-7.1 19-8.5"
          stroke="#66A382"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle bottom dot */}
        <circle cx="50" cy="83" r="1.8" fill="#1E6B45" />
      </svg>
    </div>
  );
};

/**
 * Refined silhouette avatar with songkok/peci inspired by the Guru & Wali profile avatars in the PDF.
 */
export const PeciAvatar: React.FC<{ className?: string }> = ({ className = 'h-16 w-16' }) => (
  <div
    className={`${className} shrink-0 rounded-full bg-[#F1ECDF] border border-[#E3DAC5] flex items-center justify-center overflow-hidden`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 80 80" className="h-full w-full" fill="none">
      {/* Shoulders/Collar */}
      <path
        d="M17 78c1.5-10 8.5-16 19-18h8c10.5 2 17.5 8 19 18"
        fill="#1E3127"
      />
      {/* Head profile */}
      <path
        d="M31 32c0-7.5 5-13 11.5-13 6.2 0 10.8 4.4 11.5 11.5.5 2.5 2.5 4.8 3.2 6.8.4 1.2-.2 2.2-1.4 2.5l-1.8.4c-.3 3.2-.6 6.2-2.2 8.2-1.8 2.2-4.8 3.1-7.8 3.1h-1v7.5H34v-8.5c-2.5-2.5-3-6.5-3-11.5Z"
        fill="#1E3127"
      />
      {/* Ear subtle cutout */}
      <path
        d="M35.5 39c-1.8 0-3 1.4-3 3.3 0 2 1.2 3.4 3 3.4"
        stroke="#F1ECDF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Songkok / Peci */}
      <path
        d="M27.5 29.5c0-6.5 1-11.5 2-13.5 5-1.5 16.5-2.5 25-1.8 1 2 1.2 7 .5 13-9.2-.8-19-.2-27.5 2.3Z"
        fill="#16241C"
      />
      {/* Subtle rim accent on peci */}
      <path
        d="M28 29c8.5-2.4 18-3 26.8-2.2"
        stroke="#C5DDCF"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  </div>
);

/**
 * Subtle geometric Islamic 8-point lattice pattern used as a delicate background whisper.
 */
export const IslamicLatticeBackground: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`pointer-events-none select-none ${className}`}
    width="100%"
    height="100%"
    aria-hidden="true"
  >
    <defs>
      <pattern id="tahfiz-lattice" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" strokeWidth="0.75">
          <rect x="16" y="16" width="32" height="32" />
          <rect x="16" y="16" width="32" height="32" transform="rotate(45 32 32)" />
          <circle cx="32" cy="32" r="6" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#tahfiz-lattice)" />
  </svg>
);
