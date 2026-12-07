import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="h-9 w-auto max-w-[140px] object-contain"
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Gift-Box & Ribbon Monogram Mark */}
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 ${
          compact ? 'w-8 h-8' : 'w-9 h-9'
        } ${
          isLightText
            ? 'bg-white text-[var(--brand-dark)]'
            : 'bg-[var(--brand-dark)] text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-5 h-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="6.5"
            y="12.5"
            width="19"
            height="13"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M5.5 12.5H26.5V16H5.5V12.5Z"
            fill="var(--brand-primary)"
            fillOpacity="0.18"
          />
          <path
            d="M16 12.5V25.5"
            stroke="var(--brand-primary)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M16 12.5C14.2 8.8 10.2 8.2 9.8 10.6C9.5 12.1 12.5 12.5 16 12.5ZM16 12.5C17.8 8.8 21.8 8.2 22.2 10.6C22.5 12.1 19.5 12.5 16 12.5Z"
            stroke="var(--brand-primary)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 ${
              isLightText ? 'text-rose-200/80' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
