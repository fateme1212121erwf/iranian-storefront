import React from 'react';

interface BrandEmblemProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  showWordmarks?: boolean;
  className?: string;
}

/**
 * Custom Modern Royal Emblem for IRANIAN (ایرانیان):
 * Intersecting octagonal Persian architectural arch, stepped regal pedestal,
 * and stylized geometric monogram pillar rendered in restrained bronze accents.
 */
export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  variant = 'light',
  compact = false,
  showWordmarks = true,
  className = '',
}) => {
  const strokePrimary = variant === 'light' ? '#E8E1D5' : '#191B1D';
  const accentBronze = variant === 'light' ? '#C4A57E' : '#8F6F49';
  const textPrimary = variant === 'light' ? 'text-[#E8E1D5]' : 'text-[#191B1D]';
  const textSecondary = variant === 'light' ? 'text-[#C4A57E]' : 'text-[#856746]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 32 : 40}
        height={compact ? 32 : 40}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural diamond-octagon frame */}
        <path
          d="M24 3L41 12.5V35.5L24 45L7 35.5V12.5L24 3Z"
          stroke={accentBronze}
          strokeWidth="1.25"
        />
        {/* Inner stepped horizon line */}
        <path
          d="M12.5 16L24 9.5L35.5 16V32L24 38.5L12.5 32V16Z"
          stroke={strokePrimary}
          strokeOpacity="0.32"
          strokeWidth="0.9"
        />
        {/* Central architectural 'I' royal pillar */}
        <path
          d="M24 13.5V34.5"
          stroke={strokePrimary}
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        {/* Capital & pedestal serifs */}
        <path
          d="M18.5 15.5H29.5M18.5 32.5H29.5"
          stroke={accentBronze}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        {/* Symmetrical Persian arch wings */}
        <path
          d="M17 20.5L24 16L31 20.5"
          stroke={accentBronze}
          strokeWidth="1.2"
        />
        <path
          d="M17 27.5L24 32L31 27.5"
          stroke={strokePrimary}
          strokeOpacity="0.7"
          strokeWidth="1.1"
        />
        {/* Minimal apex diamond */}
        <rect
          x="22.4"
          y="7"
          width="3.2"
          height="3.2"
          transform="rotate(45 24 8.6)"
          fill={accentBronze}
        />
      </svg>

      {showWordmarks && (
        <div className="flex flex-col leading-none">
          <span
            dir="ltr"
            className={`font-latin font-semibold tracking-[0.26em] whitespace-nowrap ${
              compact ? 'text-[15px]' : 'text-[18px]'
            } ${textPrimary}`}
          >
            IRANIAN
          </span>
          <span
            className={`mt-1 font-medium tracking-wide whitespace-nowrap ${
              compact ? 'text-[10px]' : 'text-[11px]'
            } ${textSecondary}`}
          >
            ایرانیان
          </span>
        </div>
      )}
    </div>
  );
};
