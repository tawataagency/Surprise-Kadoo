export type CategoryId =
  | 'all'
  | 'custom-print'
  | 'women-gifts'
  | 'men-gifts'
  | 'kids-gifts'
  | 'professions';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه هدایا',
    shortTitle: 'همه',
    description: 'نمایش تمام هدایا و محصولات سفارش‌سازی‌شده در فروشگاه سورپرایز کادو',
  },
  {
    id: 'custom-print',
    title: 'چاپ عکس دلخواه',
    shortTitle: 'چاپ دلخواه',
    description: 'ماگ سرامیکی، کوسن مخمل، پازل و استند عکس با طرح و تصویر اختصاصی شما',
  },
  {
    id: 'women-gifts',
    title: 'هدایای زنانه',
    shortTitle: 'زنانه',
    description: 'باکس‌های هدیه بانوان، جعبه جواهرات، شمع معطر و اکسسوری‌های ظریف',
  },
  {
    id: 'men-gifts',
    title: 'هدایای مردانه',
    shortTitle: 'مردانه',
    description: 'ست کیف پول چرم، خودکار حکاکی‌شده و باکس‌های کادویی کلاسیک آقایان',
  },
  {
    id: 'kids-gifts',
    title: 'هدایای بچگانه',
    shortTitle: 'بچگانه',
    description: 'چراغ‌خواب اسم‌دار، پازل‌های تصویری کودک و پک‌های هدیه تولد کودک',
  },
  {
    id: 'professions',
    title: 'مشاغل و رشته‌های دانشگاهی',
    shortTitle: 'مشاغل و رشته‌ها',
    description: 'هدایای ویژه پزشکی، مهندسی، معماری، حقوق و دانش‌آموختگان',
  },
];
