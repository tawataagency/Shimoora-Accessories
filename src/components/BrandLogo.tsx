import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-full bg-[#ecf4fc] overflow-hidden shrink-0 ring-1 ring-[#c8dff5] shadow-xs ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-full shrink-0 font-bold ${
            compact ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-base'
          } ${
            isLightText
              ? 'bg-[#ecf4fc] text-[var(--brand-text)]'
              : 'bg-[var(--brand-primary)] text-white'
          }`}
          aria-hidden="true"
        >
          S
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[13px]' : 'text-base'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-medium tracking-[0.12em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-sky-200/85' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
