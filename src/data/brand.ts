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
  id: 'surprise_kadoo',
  persianName: 'سورپرایز کادو',
  latinName: 'SURPRISE KADOO',
  domainTitle: 'فروش و سفارش‌سازی انواع هدیه و کادو',
  slogan: 'هدیه‌ای ماندگار، ساخته به سلیقه شما',
  description:
    'فروشگاه اینترنتی سورپرایز کادو برای سفارش‌سازی و انتخاب انواع هدایای خاص، چاپ عکس دلخواه روی اجسام، ست‌های کادویی زنانه، مردانه و بچگانه و هدایای اختصاصی مشاغل و رشته‌های دانشگاهی.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها و شرایط سفارش نمونهاند.',
  palette: {
    primary: '#be123c',
    primaryHover: '#9f1239',
    primarySoft: 'rgba(190, 18, 60, 0.1)',
    secondary: '#0f766e',
    background: '#faf9f7',
    surface: '#ffffff',
    surfaceAlt: '#f3f1ed',
    text: '#18181b',
    muted: '#64748b',
    border: '#e5e2dc',
    dark: '#1c191c',
    darkElevated: '#282328',
  },
  searchKeywords: [
    'چاپ عکس روی ماگ',
    'باکس هدیه زنانه',
    'ست چرم مردانه',
    'کادو بچگانه',
    'هدیه پزشکی و مهندسی',
    'پازل و کوسن اختصاصی',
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
