import type { CategoryId } from './categories';

import heroGiftShowcaseImg from '../assets/images/hero_gift_box_showcase_1796636424362.jpg';
import photoMugImg from '../assets/images/product_photo_mug_1796636424515.jpg';
import leatherMenSetImg from '../assets/images/product_leather_men_set_1796636425573.jpg';
import womenGiftBoxImg from '../assets/images/product_women_gift_box_1796636425896.jpg';
import professionGiftImg from '../assets/images/product_profession_gift_1796636425547.jpg';
import kidsNightlampImg from '../assets/images/product_kids_nightlamp_1796636425366.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-custom-gifts',
    eyebrow: 'هدیه خاص با امضای شما در سورپرایز کادو',
    title: 'چاپ عکس دلخواه و باکس‌های اختصاصی',
    subtitle: 'از ماگ و کوسن خاطره‌انگیز تا باکس‌های روبان‌دار زنانه و مردانه — هدیه‌ای ماندگار، ساخته به سلیقه شما',
    ctaLabel: 'مشاهده ماگ عکس دلخواه',
    targetProductId: 'kadoo-photo-mug',
    image: heroGiftShowcaseImg,
    gradientBg: 'from-[#1c191c] via-[#2d141d] to-[#18181b]',
  },
  {
    id: 'slide-professions',
    eyebrow: 'ویژه رشته‌های دانشگاهی و مشاغل',
    title: 'کادوهای اختصاصی پزشکان، مهندسان و دانش‌آموختگان',
    subtitle: 'ست‌های رومیزی، دفترچه جلد سخت و فلاسک با حکاکی اسم و نشان تخصصی هر رشته',
    ctaLabel: 'بررسی ست مشاغل',
    targetProductId: 'kadoo-profession-desk-set',
    image: professionGiftImg,
    gradientBg: 'from-[#171923] via-[#1e293b] to-[#28151d]',
  },
  {
    id: 'slide-boutique',
    eyebrow: 'چیدمان آماده بدون نیاز به کادوپیچی',
    title: 'باکس‌های هدیه زنانه، مردانه و بچگانه',
    subtitle: 'انتخاب سریع بر اساس سلیقه و مناسبت با بسته‌بندی شکیل و کارت یادداشت اختصاصی',
    ctaLabel: 'مشاهده باکس زنانه',
    targetCategory: 'women-gifts',
    image: womenGiftBoxImg,
    gradientBg: 'from-[#28181f] via-[#4c1d2d] to-[#1c191c]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-custom-print',
    tag: 'سفارش‌سازی با عکس شما',
    title: 'چاپ عکس روی اجسام',
    subtitle: 'ماگ، کوسن، پازل و پلاک',
    categoryId: 'custom-print',
    image: photoMugImg,
    surfaceGradient: 'from-[#23191d] via-[#4a1627] to-[#1c191c]',
  },
  {
    id: 'quad-women',
    tag: 'لطیف و چشم‌نواز',
    title: 'هدایای زنانه',
    subtitle: 'باکس اکسسوری و شمع معطر',
    categoryId: 'women-gifts',
    image: womenGiftBoxImg,
    surfaceGradient: 'from-[#2d1e24] via-[#5c2032] to-[#23191d]',
  },
  {
    id: 'quad-men',
    tag: 'شکیل و کاربردی',
    title: 'هدایای مردانه',
    subtitle: 'ست چرم و حکاکی نام',
    categoryId: 'men-gifts',
    image: leatherMenSetImg,
    surfaceGradient: 'from-[#1c191c] via-[#342622] to-[#18181b]',
  },
  {
    id: 'quad-kids',
    tag: 'شاد و خاطره‌ساز',
    title: 'هدایای بچگانه',
    subtitle: 'چراغ‌خواب اسم‌دار و پازل',
    categoryId: 'kids-gifts',
    image: kidsNightlampImg,
    surfaceGradient: 'from-[#281f1b] via-[#4b3124] to-[#1c191c]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'occ-birthday', name: 'Birthday Box', subtitle: 'هدایای تولد و سورپرایز' },
  { id: 'occ-anniversary', name: 'Anniversary', subtitle: 'یادگاری سالگرد و دو نفره' },
  { id: 'occ-photo', name: 'Photo Print', subtitle: 'چاپ عکس دلخواه روی اجسام' },
  { id: 'occ-medical', name: 'Medical Gift', subtitle: 'کادوهای رشته پزشکی و سلامت' },
  { id: 'occ-engineer', name: 'Engineering', subtitle: 'هدیه مهندسی و معماری' },
  { id: 'occ-kids', name: 'Kids & Baby', subtitle: 'یادگاری تولد و اتاق کودک' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'occ-grad', name: 'Graduation', subtitle: 'جشن فارغ‌التحصیلی و قبولی' },
  { id: 'occ-law', name: 'Law & Office', subtitle: 'هدایای حقوق و میز کار' },
  { id: 'occ-mothers', name: 'Women Collection', subtitle: 'باکس‌های ظریف بانوان' },
  { id: 'occ-fathers', name: 'Men Classic', subtitle: 'ست چرم و خودکار حکاکی‌شده' },
  { id: 'occ-teacher', name: 'Educators', subtitle: 'کادوهای تقدیر معلمان و اساتید' },
  { id: 'occ-corporate', name: 'Custom Laser', subtitle: 'حکاکی لیزری نام و تاریخ' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-men-leather',
    title: 'ست‌های کلاسیک مردانه و حکاکی اسم',
    subtitle: 'کیف پول چرم، جاکلیدی و خودکار در جعبه کادویی شکیل',
    categoryId: 'men-gifts',
    image: leatherMenSetImg,
  },
  {
    id: 'spot-professions',
    title: 'هدایای ویژه مشاغل و رشته‌های دانشگاهی',
    subtitle: 'طراحی اختصاصی برای پزشکان، مهندسان، وکلا و دانشجویان',
    categoryId: 'professions',
    image: professionGiftImg,
  },
];
