export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'shimora',
  persianName: 'شیمورا اکسسوری',
  latinName: 'SHIMORA Accessories & More',
  domainTitle: 'اکسسوری، بدلیجات و اکسسوری مو',
  slogan: 'درخشش ظریف، امضای استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی شیمورا اکسسوری (SHIMORA Accessories & More) برای نمایش گردنبند، گوشواره، دستبند مرواریدی، اکسسوری مو، چارم کیف و موبایل و جعبه جواهرات در فضایی روشن، لطیف و مدرن.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و شرایط خرید نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/902954851_18124285807950365_3891541354590455910_n_2062c2e7.jpg`,
  palette: {
    primary: '#3D6FA4',
    primaryHover: '#2E5A8A',
    primarySoft: 'rgba(91, 146, 204, 0.14)',
    secondary: '#377087',
    background: '#FAFDFE',
    surface: '#FFFFFF',
    surfaceAlt: '#EDF5FC',
    text: '#1B2D44',
    muted: '#536B86',
    border: '#D6E6F6',
    dark: '#E7F2FD',
    darkElevated: '#FFFFFF',
  },
  searchKeywords: [
    'گردنبند قلبی',
    'گوشواره پروانه‌ای',
    'گیره پاپیونی ساتن',
    'دستبند مروارید',
    'بند گوشی و چارم',
    'جعبه جواهرات',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
