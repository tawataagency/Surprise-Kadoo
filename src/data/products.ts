import type { CategoryId } from './categories';

import photoMugImg from '../assets/images/product_photo_mug_1796636424515.jpg';
import leatherMenSetImg from '../assets/images/product_leather_men_set_1796636425573.jpg';
import womenGiftBoxImg from '../assets/images/product_women_gift_box_1796636425896.jpg';
import professionGiftImg from '../assets/images/product_profession_gift_1796636425547.jpg';
import kidsNightlampImg from '../assets/images/product_kids_nightlamp_1796636425366.jpg';
import velvetCushionSvg from '../assets/images/product_velvet_cushion.svg';
import photoPuzzleSvg from '../assets/images/product_photo_puzzle.svg';
import crystalFrameSvg from '../assets/images/product_crystal_frame.svg';
import engravedThermosSvg from '../assets/images/product_engraved_thermos.svg';
import jewelryBoxSvg from '../assets/images/product_jewelry_organizer.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'kadoo-photo-mug',
    title: 'ماگ سرامیکی چاپ عکس دلخواه با حاشیه طلایی و جعبه کادویی',
    englishModel: 'Custom Photo Keepsake Mug',
    brandName: 'سورپرایز کادو',
    categoryId: 'custom-print',
    categoryLabel: 'چاپ عکس دلخواه',
    image: photoMugImg,
    gallery: [photoMugImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ماگ سرامیکی سفید یا کرم با امکان چاپ تصویر، تاریخ و متن دلخواه به همراه جعبه کادویی روبان‌دار.',
    fullDescription:
      'این محصول نمونه برای سفارش‌سازی هدیه با عکس اختصاصی طراحی شده است. چاپ حرارتی با کیفیت بالا روی بدنه سرامیکی انجام می‌شود و امکان افزودن جمله یادگاری یا تاریخ مناسبت در زیر تصویر روی کارت محصول پیش‌نمایش در نظر گرفته شده است.',
    variants: [
      {
        id: 'mug-ivory-std',
        label: 'کرم با حاشیه طلایی · چاپ ثابت',
        colorName: 'کرم حاشیه طلایی',
        colorHex: '#e7dcc8',
        optionGroupLabel: 'نوع ماگ و چاپ',
        optionValue: 'سرامیک ۳۳۰ میلی‌لیتر · چاپ تمام‌رنگ',
        price: 485000,
        originalPrice: 560000,
        stock: 18,
        image: photoMugImg,
      },
      {
        id: 'mug-magic-black',
        label: 'مشکی حرارتی جادویی · چاپ مخفی',
        colorName: 'مشکی حرارتی',
        colorHex: '#1f2937',
        optionGroupLabel: 'نوع ماگ و چاپ',
        optionValue: 'ماگ حرارتی · آشکار شدن عکس با آب داغ',
        price: 590000,
        originalPrice: 650000,
        stock: 9,
        image: photoMugImg,
      },
      {
        id: 'mug-ruby-inner',
        label: 'دسته و داخل زرشکی · چاپ استاندارد',
        colorName: 'سفید و زرشکی',
        colorHex: '#be123c',
        optionGroupLabel: 'نوع ماگ و چاپ',
        optionValue: 'سرامیک ۳۳۰ میلی‌لیتر · با جعبه کادو',
        price: 520000,
        stock: 0,
        image: photoMugImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'سرامیک لعاب‌دار مقاوم (مدل نمونه)' },
      { label: 'ظرفیت', value: '۳۳۰ میلی‌لیتر' },
      { label: 'نوع سفارشی‌سازی', value: 'چاپ عکس دلخواه + متن یا تاریخ اختصاصی' },
      { label: 'بسته‌بندی', value: 'جعبه کادویی سفید یا کرم آماده هدیه' },
      { label: 'نگهداری', value: 'شست‌وشوی دستی با اسفنج نرم برای ماندگاری بیشتر چاپ' },
    ],
    faqs: [
      {
        question: 'چه نوع عکسی برای چاپ روی ماگ مناسب‌تر است؟',
        answer: 'تصاویر روشن با وضوح مناسب و کادر افقی یا مربعی نتیجه واضح‌تر و خوش‌رنگ‌تری روی بدنه ماگ ایجاد می‌کنند.',
      },
      {
        question: 'تفاوت ماگ ساده و ماگ حرارتی چیست؟',
        answer: 'در حالت عادی بدنه ماگ حرارتی تیره است و با ریختن نوشیدنی داغ، تصویر دلخواه به‌تدریج ظاهر می‌شود.',
      },
    ],
  },
  {
    id: 'kadoo-women-boutique-box',
    title: 'باکس هدیه زنانه شامل گردنبند، شال لطیف و شمع معطر دست‌ساز',
    englishModel: 'Boutique Women Gift Box',
    brandName: 'سورپرایز کادو',
    categoryId: 'women-gifts',
    categoryLabel: 'هدایای زنانه',
    image: womenGiftBoxImg,
    gallery: [womenGiftBoxImg, jewelryBoxSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پک کادویی آماده بانوان با جعبه روبان‌دار، آویز مینیمال، شال و شمع معطر برای تولد و سالگرد.',
    fullDescription:
      'باکس هدیه زنانه با چیدمان هماهنگ رنگ و بسته‌بندی روبان‌دار آماده تقدیم است. این مجموعه نمونه ترکیبی از اکسسوری ظریف، شال طرح‌دار و شمع معطر در جعبه‌ای محکم است تا بدون نیاز به کادوپیچی مجدد هدیه داده شود.',
    variants: [
      {
        id: 'wbox-rose-full',
        label: 'رز بژ و طلایی · پک کامل سه‌تکه',
        colorName: 'رز بژ',
        colorHex: '#d8b4a6',
        optionGroupLabel: 'چیدمان باکس',
        optionValue: 'شال + آویز مینیمال + شمع معطر + کارت متن',
        price: 1890000,
        originalPrice: 2200000,
        stock: 11,
        image: womenGiftBoxImg,
      },
      {
        id: 'wbox-ruby-classic',
        label: 'یاقوتی و کرم · پک دوتکه',
        colorName: 'یاقوتی',
        colorHex: '#9f1239',
        optionGroupLabel: 'چیدمان باکس',
        optionValue: 'آویز مینیمال + شمع معطر + کارت اختصاصی',
        price: 1380000,
        stock: 6,
        image: womenGiftBoxImg,
      },
    ],
    specs: [
      { label: 'اقلام نمونه پک', value: 'آویز ظریف، شال، شمع معطر گلدانی و کارت یادداشت' },
      { label: 'جنس جعبه', value: 'هاردباکس روکش کتان همراه با روبان ساتن' },
      { label: 'ابعاد باکس', value: '۲۸ × ۲۱ × ۱۰ سانتی‌متر (نمونه)' },
      { label: 'سفارشی‌سازی', value: 'امکان درج متن تبریک اختصاصی روی کارت داخل باکس' },
    ],
    faqs: [
      {
        question: 'آیا امکان تغییر متن کارت یادداشت داخل جعبه وجود دارد؟',
        answer: 'بله، در نسخه فروشگاهی واقعی امکان ثبت متن دلخواه برای چاپ روی کارت هدیه در نظر گرفته می‌شود.',
      },
    ],
  },
  {
    id: 'kadoo-men-leather-set',
    title: 'ست هدیه مردانه کیف پول چرمی، جاکلیدی و خودکار فلزی در باکس مشکی',
    englishModel: 'Classic Men Leather Gift Set',
    brandName: 'سورپرایز کادو',
    categoryId: 'men-gifts',
    categoryLabel: 'هدایای مردانه',
    image: leatherMenSetImg,
    gallery: [leatherMenSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست کادویی آقایان شامل کیف پول دوخت ظریف، جاکلیدی هم‌رنگ و خودکار مات با قابلیت حکاکی نام.',
    fullDescription:
      'ست کادویی مردانه در باکس فوم‌دار تیره قرار گرفته و گزینه‌ای رسمی و کاربردی برای هدیه تولد، روز مرد، سالگرد یا قدردانی همکاران است. قابلیت حکاکی اسم یا تاریخ روی بدنه خودکار و پلاک جاکلیدی جلوه شخصی‌سازی‌شده‌ای به هدیه می‌دهد.',
    variants: [
      {
        id: 'mset-espresso-3pc',
        label: 'قهوه‌ای اسپرسو · ست سه‌تکه کامل',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b362b',
        optionGroupLabel: 'ترکیب ست',
        optionValue: 'کیف پول + جاکلیدی + خودکار حکاکی‌شدنی',
        price: 1650000,
        originalPrice: 1920000,
        stock: 14,
        image: leatherMenSetImg,
      },
      {
        id: 'mset-obsidian-3pc',
        label: 'مشکی کلاسیک · ست سه‌تکه کامل',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'ترکیب ست',
        optionValue: 'کیف پول + جاکلیدی + خودکار حکاکی‌شدنی',
        price: 1690000,
        stock: 7,
        image: leatherMenSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'کیف پول جیبی، جاکلیدی حلقه‌دار و خودکار فلزی مات' },
      { label: 'بخش قابل حکاکی', value: 'بدنه خودکار و بخش فلزی جاکلیدی' },
      { label: 'جعبه ارائه', value: 'هاردباکس مشکی با جایگاه فومی اختصاصی' },
      { label: 'مناسبت پیشنهادی', value: 'تولد، روز پدر و مرد، سالگرد و هدایای رسمی' },
    ],
    faqs: [
      {
        question: 'حکاکی نام روی کدام بخش‌ها انجام می‌شود؟',
        answer: 'در طراحی این ست، امکان حکاکی نام یا تاریخ کوتاه روی بدنه خودکار فلزی و پلاک جاکلیدی پیش‌بینی شده است.',
      },
    ],
  },
  {
    id: 'kadoo-profession-desk-set',
    title: 'ست رومیزی هدیه مشاغل و رشته‌های دانشگاهی (دفترچه، ماگ و خودکار)',
    englishModel: 'Academic & Profession Gift Set',
    brandName: 'سورپرایز کادو',
    categoryId: 'professions',
    categoryLabel: 'مشاغل و رشته‌های دانشگاهی',
    image: professionGiftImg,
    gallery: [professionGiftImg, engravedThermosSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'باکس کادویی ویژه پزشکان، مهندسان، معماران، وکلا و دانش‌آموختگان با نشان رشته و نام فرد.',
    fullDescription:
      'این ست رومیزی برای تبریک قبولی دانشگاه، فارغ‌التحصیلی و مناسبت‌های شغلی مثل روز پزشک، روز مهندس یا روز معلم آماده شده است. جلد دفترچه، بدنه خودکار و ماگ سرامیکی بر اساس رشته یا عنوان شغلی مخاطب شما شخصی‌سازی می‌شوند.',
    variants: [
      {
        id: 'prof-navy-med',
        label: 'سرمه‌ای · طرح پزشکی و علوم سلامت',
        colorName: 'سرمه‌ای کلاسیک',
        colorHex: '#1e3a5f',
        optionGroupLabel: 'تم رشته و شغل',
        optionValue: 'طرح پزشکی / پرستاری + درج نام روی جلد و ماگ',
        price: 1490000,
        originalPrice: 1750000,
        stock: 15,
        image: professionGiftImg,
      },
      {
        id: 'prof-navy-eng',
        label: 'ذغالی · طرح مهندسی و معماری',
        colorName: 'ذغالی مهندسی',
        colorHex: '#334155',
        optionGroupLabel: 'تم رشته و شغل',
        optionValue: 'طرح مهندسی / معماری + حکاکی عنوان شغلی',
        price: 1490000,
        stock: 10,
        image: professionGiftImg,
      },
      {
        id: 'prof-ruby-grad',
        label: 'زرشکی · طرح فارغ‌التحصیلی و حقوق',
        colorName: 'زرشکی آکادمیک',
        colorHex: '#881337',
        optionGroupLabel: 'تم رشته و شغل',
        optionValue: 'طرح عمومی دانش‌آموختگی / حقوق / آموزش',
        price: 1420000,
        stock: 8,
        image: professionGiftImg,
      },
    ],
    specs: [
      { label: 'محتویات پک', value: 'دفترچه جلد سخت، ماگ سرامیکی طلاکوب و خودکار فلزی' },
      { label: 'تم‌های قابل انتخاب', value: 'پزشکی، مهندسی، معماری، حقوق، معلمی و دانش‌آموختگی' },
      { label: 'شخصی‌سازی', value: 'درج نام کامل، عنوان رشته و سال یادبود' },
      { label: 'نوع جعبه', value: 'هاردباکس لوکس سرمه‌ای با روکش مخملی داخلی' },
    ],
    faqs: [
      {
        question: 'آیا برای رشته‌های کمتر رایج هم امکان سفارش‌سازی هست؟',
        answer: 'بله، این قالب نمونه برای افزودن عنوان هر رشته دانشگاهی یا لوگوی اختصاصی مشاغل قابل تنظیم است.',
      },
    ],
  },
  {
    id: 'kadoo-kids-nightlamp',
    title: 'چراغ‌خواب کودک پایه چوبی با حکاکی اسم و طرح ماه و ستاره',
    englishModel: 'Kids Custom Engraved Night Lamp',
    brandName: 'سورپرایز کادو',
    categoryId: 'kids-gifts',
    categoryLabel: 'هدایای بچگانه',
    image: kidsNightlampImg,
    gallery: [kidsNightlampImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'چراغ‌خواب رومیزی ایمن با نور ملایم و امکان حکاکی نام کودک روی صفحه شفاف و پایه چوبی.',
    fullDescription:
      'چراغ‌خواب اختصاصی کودک با نور گرم و ملایم برای اتاق خواب فرزندان طراحی شده است. حکاکی لیزری نام کودک روی صفحه پلکسی شفاف و پایه چوب طبیعی، این محصول را به یادگاری دوست‌داشتنی برای جشن تولد و سیسمونی تبدیل می‌کند.',
    variants: [
      {
        id: 'lamp-warm-15',
        label: 'پایه چوب روشن · نور آفتابی ملایم (۱۵ سانتی‌متر)',
        colorName: 'چوب روشن · نور آفتابی',
        colorHex: '#d4a373',
        optionGroupLabel: 'نوع نور و سایز',
        optionValue: '۱۵×۱۵ سانتی‌متر · تک‌رنگ آفتابی USB',
        price: 740000,
        originalPrice: 860000,
        stock: 16,
        image: kidsNightlampImg,
      },
      {
        id: 'lamp-rgb-20',
        label: 'پایه چوب طبیعی · نور هفت‌رنگ با ریموت (۲۰ سانتی‌متر)',
        colorName: 'چوب طبیعی · چندرنگ',
        colorHex: '#9c6644',
        optionGroupLabel: 'نوع نور و سایز',
        optionValue: '۲۰×۲۰ سانتی‌متر · ریموت تغییر رنگ',
        price: 920000,
        stock: 7,
        image: kidsNightlampImg,
      },
    ],
    specs: [
      { label: 'جنس صفحه و پایه', value: 'پلکسی شفاف مقاوم در برابر ضربه + پایه چوب طبیعی' },
      { label: 'تغذیه برق', value: 'کابل USB کم‌مصرف (بدون ولتاژ خطرناک)' },
      { label: 'سفارشی‌سازی', value: 'حکاکی نام کودک و تاریخ تولد' },
      { label: 'مناسبت', value: 'تولد کودک، سیسمونی و دکوراسیون اتاق کودک' },
    ],
    faqs: [
      {
        question: 'آیا نور چراغ‌خواب چشم کودک را اذیت نمی‌کند؟',
        answer: 'خیر، نور LED داخل پایه چوبی به‌صورت غیرمستقیم و ملایم روی خطوط حکاکی‌شده می‌تابد.',
      },
    ],
  },
  {
    id: 'kadoo-velvet-cushion',
    title: 'کوسن مخمل چاپ عکس و متن دلخواه دوطرفه',
    englishModel: 'Custom Velvet Photo Cushion',
    brandName: 'سورپرایز کادو',
    categoryId: 'custom-print',
    categoryLabel: 'چاپ عکس دلخواه',
    image: velvetCushionSvg,
    gallery: [velvetCushionSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کوسن نرم مخملی با زیپ مخفی و چاپ تمام‌رنگ عکس خانوادگی یا طرح اختصاصی بدون کمرنگ شدن.',
    fullDescription:
      'کوسن مخمل شانل نرم همراه با بالشتک داخلی آماده هدیه‌دادن است. بافت مخملی تصویر دلخواه شما را با رنگ‌های زنده نمایش می‌دهد و برای دکوراسیون اتاق، هدیه زوج‌ها و یادگاری خانوادگی بسیار محبوب است.',
    variants: [
      {
        id: 'cushion-cream-40',
        label: 'کرم شیری · ۴۰×۴۰ سانتی‌متر',
        colorName: 'کرم شیری',
        colorHex: '#efe8df',
        optionGroupLabel: 'ابعاد کوسن',
        optionValue: '۴۰×۴۰ سانتی‌متر · چاپ یک‌رو',
        price: 540000,
        originalPrice: 620000,
        stock: 20,
        image: velvetCushionSvg,
      },
      {
        id: 'cushion-ruby-45',
        label: 'یاقوتی حاشیه‌دار · ۴۵×۴۵ سانتی‌متر',
        colorName: 'یاقوتی',
        colorHex: '#be123c',
        optionGroupLabel: 'ابعاد کوسن',
        optionValue: '۴۵×۴۵ سانتی‌متر · چاپ دورو',
        price: 680000,
        stock: 9,
        image: velvetCushionSvg,
      },
    ],
    specs: [
      { label: 'پارچه روکش', value: 'مخمل نرم با زیپ مخفی قابل شست‌وشو' },
      { label: 'الیاف داخلی', value: 'لایکو ضدحساسیت همراه با رویه جداشونده' },
      { label: 'روش چاپ', value: 'سابلیمیشن نفوذی داخل بافت پارچه' },
    ],
    faqs: [
      {
        question: 'آیا روکش کوسن قابل شست‌وشو است؟',
        answer: 'بله، زیپ مخفی دارد و روکش با آب سرد و بدون مواد سفیدکننده به‌راحتی شسته می‌شود.',
      },
    ],
  },
  {
    id: 'kadoo-photo-puzzle',
    title: 'پازل عکس دلخواه در جعبه کادویی (۲۴۰ و ۵۰۰ قطعه)',
    englishModel: 'Personalized Photo Jigsaw Puzzle',
    brandName: 'سورپرایز کادو',
    categoryId: 'kids-gifts',
    categoryLabel: 'هدایای بچگانه',
    image: photoPuzzleSvg,
    gallery: [photoPuzzleSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'پازل تصویری با چاپ عکس دلخواه کودک یا خانواده روی قطعات ضخیم همراه با جعبه راهنما.',
    fullDescription:
      'یک سرگرمی احساسی و خاطره‌انگیز برای کودکان و بزرگسالان؛ تصویر ارسالی شما با برش لیزری دقیق به قطعات هم‌جور تبدیل می‌شود و همراه با تصویر راهنما داخل جعبه کادویی قرار می‌گیرد.',
    variants: [
      {
        id: 'puzzle-240',
        label: 'جعبه یاقوتی · ۲۴۰ قطعه (مناسب کودک و نوجوان)',
        colorName: 'یاقوتی',
        colorHex: '#be123c',
        optionGroupLabel: 'تعداد قطعه',
        optionValue: '۲۴۰ قطعه · ابعاد ۲۹×۴۰ سانتی‌متر',
        price: 410000,
        stock: 22,
        image: photoPuzzleSvg,
      },
      {
        id: 'puzzle-500',
        label: 'جعبه مشکی · ۵۰۰ قطعه لمینت براق',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1c191c',
        optionGroupLabel: 'تعداد قطعه',
        optionValue: '۵۰۰ قطعه · ابعاد ۳۵×۵۰ سانتی‌متر',
        price: 560000,
        originalPrice: 630000,
        stock: 11,
        image: photoPuzzleSvg,
      },
    ],
    specs: [
      { label: 'جنس قطعات', value: 'مقوای سخت لمینت‌شده با روکش ضدخش' },
      { label: 'نوع چاپ', value: 'تمام‌رنگ با وضوح بالا' },
      { label: 'اقلام همراه', value: 'جعبه کادویی با تصویر کامل راهنما روی درِ جعبه' },
    ],
    faqs: [],
  },
  {
    id: 'kadoo-engraved-thermos',
    title: 'فلاسک استیل دوجداره با حکاکی اسم و نشان رشته یا شغل',
    englishModel: 'Engraved Profession Thermos Flask',
    brandName: 'سورپرایز کادو',
    categoryId: 'professions',
    categoryLabel: 'مشاغل و رشته‌های دانشگاهی',
    image: engravedThermosSvg,
    gallery: [engravedThermosSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'فلاسک دوجداره ۵۰۰ میلی‌لیتری با حکاکی لیزری ماندگار اسم و نماد مشاغل برای محل کار و دانشگاه.',
    fullDescription:
      'این فلاسک دوجداره هدیه‌ای کاربردی برای پزشکان، مهندسان، معلمان، دانشجویان و کارمندان است. حکاکی لیزری روی رنگ مات بدنه انجام می‌شود و به مرور زمان پاک نمی‌شود.',
    variants: [
      {
        id: 'thermos-charcoal',
        label: 'ذغالی مات · حکاکی طلایی‌رنگ',
        colorName: 'ذغالی مات',
        colorHex: '#27272a',
        optionGroupLabel: 'نشان حکاکی',
        optionValue: 'نام دلخواه + آیکون رشته یا شغل',
        price: 790000,
        originalPrice: 890000,
        stock: 13,
        image: engravedThermosSvg,
      },
      {
        id: 'thermos-ruby',
        label: 'زرشکی مات · حکاکی نقره‌ای',
        colorName: 'زرشکی مات',
        colorHex: '#9f1239',
        optionGroupLabel: 'نشان حکاکی',
        optionValue: 'نام دلخواه + تاریخ یادبود',
        price: 790000,
        stock: 8,
        image: engravedThermosSvg,
      },
    ],
    specs: [
      { label: 'گنجایش', value: '۵۰۰ میلی‌لیتر (مدل نمونه)' },
      { label: 'جنس جداره', value: 'استیل ضدزنگ دوجداره عایق حرارت' },
      { label: 'نوع سفارشی‌سازی', value: 'حکاکی لیزری دائمی اسم، عنوان شغلی یا لوگو' },
    ],
    faqs: [],
  },
  {
    id: 'kadoo-crystal-photo-plaque',
    title: 'استند شیشه‌ای و پایه چوبی چاپ عکس و متن یادگاری',
    englishModel: 'Engraved Photo Stand Plaque',
    brandName: 'سورپرایز کادو',
    categoryId: 'custom-print',
    categoryLabel: 'چاپ عکس دلخواه',
    image: crystalFrameSvg,
    gallery: [crystalFrameSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'پلاک شفاف رومیزی با پایه چوب گردویی، چاپ مستقیم عکس دلخواه و درج جمله اختصاصی.',
    fullDescription:
      'جایگزینی مدرن و ماندگار برای قاب‌عکس‌های قدیمی؛ عکس دلخواه شما همراه با جمله یا کد موسیقی مورد علاقه روی صفحه شفاف چاپ و روی پایه چوبی قرار می‌گیرد.',
    variants: [
      {
        id: 'plaque-walnut-std',
        label: 'پایه چوب گردویی · سایز ۱۵×۲۰ سانتی‌متر',
        colorName: 'چوب گردویی',
        colorHex: '#8b5e3c',
        optionGroupLabel: 'ابعاد استند',
        optionValue: '۱۵×۲۰ سانتی‌متر + چاپ مستقیم UV',
        price: 640000,
        originalPrice: 720000,
        stock: 15,
        image: crystalFrameSvg,
      },
    ],
    specs: [
      { label: 'متریال صفحه', value: 'اکریلیک شفاف ضخامت ۸ میلی‌متر' },
      { label: 'پایه نگهدارنده', value: 'چوب گردویی تراش‌خورده با شیار دقیق' },
      { label: 'تکنیک چاپ', value: 'چاپ مستقیم UV مقاوم در برابر نور' },
    ],
    faqs: [],
  },
  {
    id: 'kadoo-jewelry-velvet-box',
    title: 'جعبه نظم‌دهنده زیورآلات مخملی قفل‌دار هدیه بانوان',
    englishModel: 'Velvet Jewelry Keepsake Box',
    brandName: 'سورپرایز کادو',
    categoryId: 'women-gifts',
    categoryLabel: 'هدایای زنانه',
    image: jewelryBoxSvg,
    gallery: [jewelryBoxSvg],
    hasVariants: true,
    shortDescription:
      'جعبه مخمل لطیف با قفل فلزی طلایی‌رنگ و محفظه‌های جداگانه برای انگشتر، گوشواره و گردنبند.',
    fullDescription:
      'یک هدیه شکیل و کاربردی برای نگهداری زیورآلات روزمره؛ روکش مخمل ضدخش از اکسسوری‌ها محافظت می‌کند و قفل فلزی ظاهری کلاسیک به میز آرایش می‌دهد.',
    variants: [
      {
        id: 'jbox-ruby',
        label: 'مخمل زرشکی یاقوتی · دوطبقه',
        colorName: 'زرشکی یاقوتی',
        colorHex: '#881337',
        optionGroupLabel: 'مدل و ابعاد',
        optionValue: 'دوطبقه قفل‌دار · ۲۳×۱۷ سانتی‌متر',
        price: 1120000,
        stock: 10,
        image: jewelryBoxSvg,
      },
      {
        id: 'jbox-emerald',
        label: 'مخمل سبز زمردی · دوطبقه',
        colorName: 'سبز زمردی',
        colorHex: '#0f766e',
        optionGroupLabel: 'مدل و ابعاد',
        optionValue: 'دوطبقه قفل‌دار · ۲۳×۱۷ سانتی‌متر',
        price: 1120000,
        stock: 5,
        image: jewelryBoxSvg,
      },
    ],
    specs: [
      { label: 'روکش بیرونی و داخلی', value: 'مخمل نرم ضدخش' },
      { label: 'بخش‌های داخلی', value: 'جایگاه انگشتر، آویز گردنبند و محفظه ساعت' },
      { label: 'قفل', value: 'یراق فلزی طلایی‌رنگ' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
