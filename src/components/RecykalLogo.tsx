import React from 'react';

interface RecykalLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'white';
  showTagline?: boolean;
}

export const RecykalLogo: React.FC<RecykalLogoProps> = ({
  className = '',
  variant = 'dark',
  showTagline = true,
}) => {
  const isDarkBg = variant === 'white';
  const textColor = isDarkBg ? 'text-white' : 'text-slate-900';
  const taglineColor = isDarkBg ? 'text-emerald-300' : 'text-emerald-700';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Recykal Icon: Circular leaf recycling flow mark */}
      <div className="relative flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-sm transition-transform duration-300 hover:rotate-45"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer circle track */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="#00B050"
            strokeWidth="7"
            strokeDasharray="50 18"
            strokeLinecap="round"
            className="opacity-95"
          />
          {/* Leaf 1 / Arrow */}
          <path
            d="M50 14 C68 14 84 28 84 50 C84 62 76 72 66 78"
            stroke="#00B050"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Leaf 2 / Loop */}
          <path
            d="M50 86 C32 86 16 72 16 50 C16 38 24 28 34 22"
            stroke="#10B981"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Arrowheads */}
          <path
            d="M86 44 L84 54 L74 52"
            stroke="#00B050"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 56 L16 46 L26 48"
            stroke="#10B981"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center Organic Sprout Seed */}
          <circle cx="50" cy="50" r="10" fill="#00B050" />
          <circle cx="53" cy="47" r="4" fill="#86EFAC" />
        </svg>
      </div>

      {/* Recykal Wordmark & Subtitle */}
      <div className="flex flex-col">
        <div className="flex items-center">
          <span className={`text-2xl sm:text-[26px] font-extrabold tracking-tight leading-none ${textColor}`}>
            recykal
          </span>
          <span className="w-2 h-2 rounded-full bg-recykal-500 ml-0.5 mb-2.5 animate-pulse" />
        </div>
        {showTagline && (
          <span className={`text-[10px] font-semibold tracking-wider uppercase leading-none mt-0.5 ${taglineColor}`}>
            Driving Circular Economy
          </span>
        )}
      </div>
    </div>
  );
};
