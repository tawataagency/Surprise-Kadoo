import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'camera'
  | 'gift'
  | 'briefcase'
  | 'heart'
  | 'sparkles'
  | 'coffee'
  | 'puzzle'
  | 'award';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-photo-mug',
    title: 'چاپ عکس ماگ',
    icon: 'coffee',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'خاطره دلخواهتان روی ماگ سرامیکی',
        caption: 'چاپ عکس با رنگ‌های زنده همراه با حاشیه طلایی و جعبه هدیه آماده تقدیم.',
        accentLabel: 'چاپ عکس دلخواه',
        targetProductId: 'kadoo-photo-mug',
        gradientClass: 'from-[#28141c] via-[#6b142d] to-[#1c191c]',
      },
      {
        id: 'st-1-2',
        headline: 'ماگ حرارتی برای لحظه غافلگیری',
        caption: 'در حالت عادی تیره است و با ریختن نوشیدنی داغ، تصویر دلخواه نمایان می‌شود.',
        accentLabel: 'ایده سورپرایز',
        targetProductId: 'kadoo-photo-mug',
        gradientClass: 'from-[#1c191c] via-[#4a1627] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-women-box',
    title: 'باکس زنانه',
    icon: 'heart',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'باکس آماده هدیه بانوان با روبان ساتن',
        caption: 'ترکیب هماهنگ شال لطیف، آویز مینیمال و شمع معطر در جعبه‌ای شکیل.',
        accentLabel: 'هدایای زنانه',
        targetProductId: 'kadoo-women-boutique-box',
        gradientClass: 'from-[#331a24] via-[#75203a] to-[#1c191c]',
      },
    ],
  },
  {
    id: 'story-men-set',
    title: 'ست مردانه',
    icon: 'gift',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست چرم و خودکار حکاکی‌شده',
        caption: 'انتخابی رسمی و ماندگار برای تولد، سالگرد و قدردانی از آقایان.',
        accentLabel: 'هدایای مردانه',
        targetProductId: 'kadoo-men-leather-set',
        gradientClass: 'from-[#1c191c] via-[#3d2922] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-professions',
    title: 'کادو مشاغل',
    icon: 'briefcase',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'هدایای اختصاصی رشته‌های دانشگاهی و مشاغل',
        caption: 'از پزشکی و مهندسی تا حقوق و معماری با درج نام و نشان تخصصی.',
        accentLabel: 'مشاغل و رشته‌ها',
        targetProductId: 'kadoo-profession-desk-set',
        gradientClass: 'from-[#172030] via-[#2b344d] to-[#1c191c]',
      },
    ],
  },
  {
    id: 'story-kids-lamp',
    title: 'چراغ‌خواب کودک',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-5-1',
        headline: 'چراغ‌خواب اسم‌دار اتاق کودک',
        caption: 'پایه چوبی ایمن با حکاکی نام کودک و نور گرم آرامش‌بخش برای شب.',
        accentLabel: 'هدایای بچگانه',
        targetProductId: 'kadoo-kids-nightlamp',
        gradientClass: 'from-[#2e2018] via-[#6b3b24] to-[#1c191c]',
      },
    ],
  },
  {
    id: 'story-cushion',
    title: 'کوسن اختصاصی',
    icon: 'camera',
    slides: [
      {
        id: 'st-6-1',
        headline: 'چاپ عکس روی مخمل نرم',
        caption: 'کوسن ۴۰×۴۰ و ۴۵×۴۵ سانتی‌متری با زیپ مخفی و چاپ مقاوم در برابر شست‌وشو.',
        accentLabel: 'چاپ روی پارچه',
        targetProductId: 'kadoo-velvet-cushion',
        gradientClass: 'from-[#2a1520] via-[#681833] to-[#1c191c]',
      },
    ],
  },
  {
    id: 'story-puzzle',
    title: 'پازل تصویری',
    icon: 'puzzle',
    slides: [
      {
        id: 'st-7-1',
        headline: 'خاطره‌ای که با هم می‌چینید',
        caption: 'پازل ۲۴۰ و ۵۰۰ قطعه‌ای با چاپ عکس دلخواه داخل جعبه کادویی.',
        accentLabel: 'هدیه سرگرمی',
        targetProductId: 'kadoo-photo-puzzle',
        gradientClass: 'from-[#24191c] via-[#591a2e] to-[#1c191c]',
      },
    ],
  },
  {
    id: 'story-thermos',
    title: 'فلاسک حکاکی',
    icon: 'award',
    slides: [
      {
        id: 'st-8-1',
        headline: 'فلاسک دوجداره با حکاکی نام و رشته',
        caption: 'هدیه‌ای کاربردی برای دانشگاه، بیمارستان، دفتر کار و سفرهای روزمره.',
        accentLabel: 'حکاکی لیزری',
        targetProductId: 'kadoo-engraved-thermos',
        gradientClass: 'from-[#1c191c] via-[#3b2029] to-[#18181b]',
      },
    ],
  },
];
