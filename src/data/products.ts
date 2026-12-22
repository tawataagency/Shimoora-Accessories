import type { CategoryId } from './categories';

import necklaceImg from '../assets/images/product_shimora_necklace_1797941667625.jpg';
import earringsImg from '../assets/images/product_shimora_earrings_1797941667900.jpg';
import hairbowImg from '../assets/images/product_shimora_hairbow_1797941670097.jpg';
import braceletImg from '../assets/images/product_shimora_bracelet_1797941668477.jpg';
import bagcharmImg from '../assets/images/product_shimora_bagcharm_1797941667856.jpg';
import ringSvg from '../assets/images/product_shimora_ring.svg';
import clawclipSvg from '../assets/images/product_shimora_clawclip.svg';
import sunglassesSvg from '../assets/images/product_shimora_sunglasses.svg';
import jewelryboxSvg from '../assets/images/product_shimora_jewelrybox.svg';
import scrunchieSvg from '../assets/images/product_shimora_scrunchie.svg';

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
    id: 'shimora-heart-necklace',
    title: 'گردنبند ظریف آویز قلب آبی پاستلی شیمورا',
    englishModel: 'Pastel Heart Charm Necklace',
    brandName: 'SHIMORA',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و آویز',
    image: necklaceImg,
    gallery: [necklaceImg, braceletImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'گردنبند نمونه با زنجیر نقره‌ای ظریف و آویز قلب میناکاری‌شده به رنگ آبی آسمانی.',
    fullDescription:
      'این مدل نمایشی با تمرکز بر ظاهر لطیف و مینیمال طراحی شده است تا انتخاب رنگ آویز و طول زنجیر را به‌صورت شفاف نشان دهد. اطلاعات فنی و قیمت درج‌شده برای پیش‌نمایش فروشگاه نمونه هستند.',
    variants: [
      {
        id: 'neck-sky-40',
        label: 'آبی آسمانی · ۴۰ سانتی‌متر',
        colorName: 'آبی آسمانی',
        colorHex: '#8FBCE8',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۰ + ۵ سانتی‌متر قابل تنظیم',
        price: 490000,
        originalPrice: 580000,
        stock: 12,
        image: necklaceImg,
      },
      {
        id: 'neck-pearl-40',
        label: 'سفید صدفی · ۴۰ سانتی‌متر',
        colorName: 'سفید صدفی',
        colorHex: '#E8EFF7',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۰ + ۵ سانتی‌متر قابل تنظیم',
        price: 490000,
        stock: 8,
        image: necklaceImg,
      },
      {
        id: 'neck-sky-45',
        label: 'آبی آسمانی · ۴۵ سانتی‌متر',
        colorName: 'آبی آسمانی',
        colorHex: '#6393C4',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۵ + ۵ سانتی‌متر قابل تنظیم',
        price: 530000,
        stock: 0,
        image: necklaceImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'گردنبند زنجیری ظریف (نمونه نمایشی)' },
      { label: 'طرح آویز', value: 'قلب مینای براق' },
      { label: 'جنس نمونه', value: 'استیل ضدحساسیت با روکش رنگ ثابت' },
      { label: 'نوع قفل', value: 'قفل طوطی با زنجیر افزایش طول ۵ سانتی‌متری' },
      { label: 'نگهداری پیشنهادی', value: 'دور از عطر مستقیم و رطوبت طولانی' },
    ],
    faqs: [
      {
        question: 'آیا طول زنجیر این گردنبند نمونه قابل تنظیم است؟',
        answer: 'بله، در مشخصات نمایشی یک زنجیر افزایش طول ۵ سانتی‌متری برای تنظیم ارتفاع روی گردن در نظر گرفته شده است.',
      },
      {
        question: 'چطور رنگ مینای آویز را براق نگه داریم؟',
        answer: 'پس از استفاده با یک دستمال نخی نرم و خشک تمیز شود و داخل باکس مجزا نگهداری گردد.',
      },
    ],
  },
  {
    id: 'shimora-butterfly-earrings',
    title: 'گوشواره پروانه‌ای نگین آبی و آویز مروارید',
    englishModel: 'Butterfly Pearl Drop Earrings',
    brandName: 'SHIMORA',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره',
    image: earringsImg,
    gallery: [earringsImg, necklaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'گوشواره میخی نمونه با طرح پروانه نگین‌کاری‌شده به رنگ آبی یخی و آویز مروارید ظریف.',
    fullDescription:
      'طراحی سبک و چشم‌نواز این گوشواره برای استایل‌های روزمره و مهمانی مناسب است. ابعاد، وزن و قیمت‌های نمایش داده‌شده صرفاً به‌عنوان اطلاعات نمونه در پیش‌نمایش درج شده‌اند.',
    variants: [
      {
        id: 'ear-ice-pearl',
        label: 'نقره‌ای یخی · با آویز مروارید',
        colorName: 'نقره‌ای یخی',
        colorHex: '#9AC0E6',
        optionGroupLabel: 'نوع طرح',
        optionValue: 'آویز مروارید پرورشی (نمونه)',
        price: 420000,
        originalPrice: 495000,
        stock: 15,
        image: earringsImg,
      },
      {
        id: 'ear-silver-stud',
        label: 'نقره‌ای روشن · بدون آویز',
        colorName: 'نقره‌ای روشن',
        colorHex: '#CBD8E6',
        optionGroupLabel: 'نوع طرح',
        optionValue: 'میخی ساده بدون آویز (نمونه)',
        price: 360000,
        stock: 7,
        image: earringsImg,
      },
    ],
    specs: [
      { label: 'نوع گوشواره', value: 'میخی همراه آویز کوتاه' },
      { label: 'جلوه سطح', value: 'نگین‌کاری ظریف آبی روشن و مروارید' },
      { label: 'وزن حدودی (نمونه)', value: '۳.۶ گرم هر جفت' },
      { label: 'ارتفاع تقریبی', value: '۲.۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا وزن گوشواره برای استفاده طولانی سبک است؟',
        answer: 'در طراحی نمونه این مدل، ساختار ظریف و وزن پایین برای استفاده راحت در طول روز لحاظ شده است.',
      },
    ],
  },
  {
    id: 'shimora-satin-bow-clip',
    title: 'گیره مو پاپیونی ساتن آبی با آویز قلب نقره‌ای',
    englishModel: 'Silk Satin Bow Barrette',
    brandName: 'SHIMORA',
    categoryId: 'hair',
    categoryLabel: 'اکسسوری مو',
    image: hairbowImg,
    gallery: [hairbowImg, scrunchieSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب',
    bestSellerRank: 3,
    shortDescription:
      'گیره موی پاپیونی از روبان ساتن دولایه به رنگ آبی پاستلی با پلاک قلب نقره‌ای در مرکز.',
    fullDescription:
      'پاپیون ساتن دولایه با الهام از هویت بصری شیمورا اکسسوری، برای تکمیل استایل‌های لطیف و کلاسیک طراحی شده است. مشخصات و موجودی این محصول به‌صورت نمایشی ثبت شده‌اند.',
    variants: [
      {
        id: 'bow-baby-blue',
        label: 'آبی پاستلی · سایز متوسط',
        colorName: 'آبی پاستلی',
        colorHex: '#9AC3EC',
        optionGroupLabel: 'اندازه پاپیون',
        optionValue: 'متوسط (عرض ۱۲ سانتی‌متر)',
        price: 285000,
        originalPrice: 340000,
        stock: 18,
        image: hairbowImg,
      },
      {
        id: 'bow-mist-blue',
        label: 'آبی دودی ملایم · سایز بزرگ',
        colorName: 'آبی دودی ملایم',
        colorHex: '#6F99C2',
        optionGroupLabel: 'اندازه پاپیون',
        optionValue: 'بزرگ (عرض ۱۵ سانتی‌متر)',
        price: 325000,
        stock: 9,
        image: hairbowImg,
      },
      {
        id: 'bow-ice-white',
        label: 'سفید یخی · سایز متوسط',
        colorName: 'سفید یخی',
        colorHex: '#E5EEF7',
        optionGroupLabel: 'اندازه پاپیون',
        optionValue: 'متوسط (عرض ۱۲ سانتی‌متر)',
        price: 285000,
        stock: 6,
        image: hairbowImg,
      },
    ],
    specs: [
      { label: 'جنس روبان', value: 'ساتن براق دولایه (نمونه)' },
      { label: 'نوع گیره', value: 'گیره فرانسوی فلزی با روکش نرم' },
      { label: 'جزئیات تزیینی', value: 'پلاک قلب نقره‌ای کوچک آویز' },
      { label: 'روش شست‌وشو', value: 'تمیزکاری نقطه‌ای با دستمال مرطوب' },
    ],
    faqs: [
      {
        question: 'برای موهای پرپشت کدام اندازه مناسب‌تر است؟',
        answer: 'سایز بزرگ با گیره کشیده‌تر برای حجم موی بیشتر گزینه مناسب‌تری در این مدل نمونه است.',
      },
    ],
  },
  {
    id: 'shimora-pearl-bracelet',
    title: 'دستبند مرواریدی ظریف با چارم قلب و پروانه',
    englishModel: 'Pearl Heart & Butterfly Bracelet',
    brandName: 'SHIMORA',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و انگشتر',
    image: braceletImg,
    gallery: [braceletImg, necklaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'دستبند ترکیبی از مرواریدهای ریز و زنجیر نقره‌ای همراه با پلاک قلب آبی و پروانه.',
    fullDescription:
      'این دستبند نمونه ترکیبی از لطافت مروارید و ظرافت زنجیر فلزی است و با سایز قابل تنظیم ارائه می‌شود. تمام اعداد مربوط به قیمت و موجودی نمونه و نمایشی هستند.',
    variants: [
      {
        id: 'brac-sky-16',
        label: 'مروارید سفید و قلب آبی · ۱۶ تا ۱۹ سانتی‌متر',
        colorName: 'آبی پاستلی و صدفی',
        colorHex: '#A7C8EA',
        optionGroupLabel: 'محدوده سایز مچ',
        optionValue: '۱۶ تا ۱۹ سانتی‌متر (قابل تنظیم)',
        price: 460000,
        originalPrice: 540000,
        stock: 11,
        image: braceletImg,
      },
      {
        id: 'brac-pearl-18',
        label: 'مروارید سفید و نقره‌ای · ۱۸ تا ۲۱ سانتی‌متر',
        colorName: 'نقره‌ای و صدفی',
        colorHex: '#CFDCEB',
        optionGroupLabel: 'محدوده سایز مچ',
        optionValue: '۱۸ تا ۲۱ سانتی‌متر (قابل تنظیم)',
        price: 485000,
        stock: 5,
        image: braceletImg,
      },
    ],
    specs: [
      { label: 'ساختار', value: 'زنجیر نقره‌ای همراه مهره‌های مرواریدی' },
      { label: 'چارم‌ها', value: 'قلب میناکاری آبی و پلاک پروانه' },
      { label: 'بازه تنظیم سایز', value: 'زنجیر اضافه ۳ سانتی‌متری' },
      { label: 'بسته‌بندی نمونه', value: 'کیسه پارچه‌ای ضدخط‌وخش' },
    ],
    faqs: [
      {
        question: 'آیا مرواریدها در تماس با الکل آسیب می‌بینند؟',
        answer: 'بله، بهتر است قبل از زدن عطر یا کرم دست، دستبند را از مچ باز کنید تا جلای سطح حفظ شود.',
      },
    ],
  },
  {
    id: 'shimora-beaded-bag-charm',
    title: 'بند گوشی و چارم کیف مهره‌ای آبی با پاپیون ساتن',
    englishModel: 'Sky Bead & Bow Phone Charm',
    brandName: 'SHIMORA',
    categoryId: 'charms',
    categoryLabel: 'چارم و جانبی',
    image: bagcharmImg,
    gallery: [bagcharmImg, hairbowImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'آویز مهره‌ای دست‌ساز با ترکیب مهره شیشه‌ای آبی، مروارید، پاپیون ساتن و قلاب قلبی.',
    fullDescription:
      'یک اکسسوری کاربردی و شیک برای تزئین کیف دستی، کلید یا قاب موبایل. طراحی مهره‌های شفاف آبی در کنار مروارید سفید حس تازگی و هماهنگی با کلکسیون شیمورا ایجاد می‌کند.',
    variants: [
      {
        id: 'charm-blue-pearl',
        label: 'آبی شفاف و مروارید سفید',
        colorName: 'آبی شفاف',
        colorHex: '#80B1E3',
        optionGroupLabel: 'نوع اتصال',
        optionValue: 'قلاب فلزی + بند موبایل',
        price: 265000,
        originalPrice: 315000,
        stock: 20,
        image: bagcharmImg,
      },
      {
        id: 'charm-frost-white',
        label: 'صدفی یخی و نقره‌ای',
        colorName: 'صدفی یخی',
        colorHex: '#DCE8F5',
        optionGroupLabel: 'نوع اتصال',
        optionValue: 'قلاب فلزی کیف',
        price: 245000,
        stock: 10,
        image: bagcharmImg,
      },
    ],
    specs: [
      { label: 'نوع کاربرد', value: 'بند مچی موبایل، چارم کیف و جاکلیدی' },
      { label: 'ترکیب مهره‌ها', value: 'مهره شیشه‌ای مات و شفاف + مروارید' },
      { label: 'طول حلقه (نمونه)', value: 'حدود ۱۷ سانتی‌متر' },
      { label: 'اتصال', value: 'قلاب استیل نقره‌ای با پلاک قلب' },
    ],
    faqs: [
      {
        question: 'آیا به همه قاب‌های موبایل وصل می‌شود؟',
        answer: 'در صورتی که قاب گوشی دارای جای بند یا کارت نگهدارنده بند باشد، به‌راحتی متصل می‌شود.',
      },
    ],
  },
  {
    id: 'shimora-heart-ring',
    title: 'انگشتر نگین قلب آبی با رکاب نقره‌ای ظریف',
    englishModel: 'Crystal Heart Silver Ring',
    brandName: 'SHIMORA',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و انگشتر',
    image: ringSvg,
    gallery: [ringSvg, necklaceImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'انگشتر تک‌نگین با تراش قلب آبی روشن و دو نگین ریز جانبی روی رکاب براق.',
    fullDescription:
      'مدل نمایشی انگشتر قلبی شیمورا با امکان انتخاب سایز انگشت در صفحه محصول طراحی شده است. مشخصات و تصویر این کالا برای پیش‌نمایش فروشگاه آماده شده‌اند.',
    variants: [
      {
        id: 'ring-size-6',
        label: 'سایز ۶ · آبی یخی',
        colorName: 'آبی یخی',
        colorHex: '#8BB9E8',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۶ (قطر داخلی ۱۶.۵ میلی‌متر)',
        price: 390000,
        originalPrice: 450000,
        stock: 9,
        image: ringSvg,
      },
      {
        id: 'ring-size-7',
        label: 'سایز ۷ · آبی یخی',
        colorName: 'آبی یخی',
        colorHex: '#8BB9E8',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۷ (قطر داخلی ۱۷.۳ میلی‌متر)',
        price: 390000,
        stock: 11,
        image: ringSvg,
      },
      {
        id: 'ring-size-8',
        label: 'سایز ۸ · نقره‌ای آبی',
        colorName: 'نقره‌ای آبی',
        colorHex: '#6390BF',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'سایز ۸ (قطر داخلی ۱۸.۱ میلی‌متر)',
        price: 390000,
        stock: 4,
        image: ringSvg,
      },
    ],
    specs: [
      { label: 'نوع نگین', value: 'کریستال تراش قلب آبی روشن (نمونه)' },
      { label: 'رکاب', value: 'باریک با آبکاری براق نقره‌ای' },
      { label: 'انتخاب سایز', value: 'سایزهای ۶، ۷ و ۸' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب انگشتر را انتخاب کنم؟',
        answer: 'قطر داخلی یکی از انگشترهای راحت خود را با خط‌کش اندازه بگیرید و با اعداد درج‌شده در گزینه‌ها مقایسه کنید.',
      },
    ],
  },
  {
    id: 'shimora-butterfly-claw',
    title: 'کلیپس مو پروانه‌ای آکریلیک صدفی آبی',
    englishModel: 'Pearl Butterfly Claw Clip',
    brandName: 'SHIMORA',
    categoryId: 'hair',
    categoryLabel: 'اکسسوری مو',
    image: clawclipSvg,
    gallery: [clawclipSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کلیپس نشکن سبک با طرح پروانه نیمه‌شفاف و فنر فلزی مقاوم برای جمع‌کردن سریع مو.',
    fullDescription:
      'کلیپس پروانه‌ای شیمورا با رنگ‌بندی آبی صدفی و لبه‌های صیقلی، برای جمع‌کردن مو در طول روز بدون ایجاد کشیدگی یا شکستگی مو طراحی شده است.',
    variants: [
      {
        id: 'claw-ice-blue',
        label: 'آبی صدفی شفاف',
        colorName: 'آبی صدفی',
        colorHex: '#93BCE5',
        optionGroupLabel: 'ابعاد',
        optionValue: '۸.۵ سانتی‌متر',
        price: 215000,
        originalPrice: 260000,
        stock: 22,
        image: clawclipSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'آکریلیک نیمه‌شفاف با سطح صیقلی' },
      { label: 'طول کلیپس', value: '۸.۵ سانتی‌متر' },
      { label: 'مناسب برای', value: 'موهای متوسط و نازک (جمع‌کردن کامل یا نیمه)' },
    ],
    faqs: [],
  },
  {
    id: 'shimora-scrunchie-set',
    title: 'ست دوعددی اسکرانچی ساتن آبی و صدفی',
    englishModel: 'Silk Satin Scrunchie Duo',
    brandName: 'SHIMORA',
    categoryId: 'hair',
    categoryLabel: 'اکسسوری مو',
    image: scrunchieSvg,
    gallery: [scrunchieSvg, hairbowImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ست کش موی ساتن نرم در دو رنگ هماهنگ آبی پاستلی و سفید صدفی با آویز مروارید ریز.',
    fullDescription:
      'سطح لطیف پارچه ساتن در این ست دوعددی از گره‌خوردن و شکستن ساقه مو هنگام بستن مو یا استراحت جلوگیری می‌کند.',
    variants: [
      {
        id: 'scrunchie-duo-std',
        label: 'ست آبی آسمانی و سفید صدفی',
        colorName: 'آبی و صدفی',
        colorHex: '#9AC0E8',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: '۲ عدد اسکرانچی',
        price: 195000,
        stock: 26,
        image: scrunchieSvg,
      },
    ],
    specs: [
      { label: 'تعداد', value: '۲ عدد در یک ست نمونه' },
      { label: 'جنس', value: 'ساتن براق لطیف با کش داخلی منعطف' },
      { label: 'رنگ‌ها', value: 'آبی آسمانی · سفید صدفی' },
    ],
    faqs: [],
  },
  {
    id: 'shimora-jewelry-box',
    title: 'جعبه مسافرتی زیورآلات مخملی پاپیون‌دار',
    englishModel: 'Velvet Travel Jewelry Case',
    brandName: 'SHIMORA',
    categoryId: 'charms',
    categoryLabel: 'چارم و جانبی',
    image: jewelryboxSvg,
    gallery: [jewelryboxSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'باکس فشرده مخملی با زیپ نقره‌ای، آویز قلب و بخش‌بندی داخلی انگشتر و گوشواره.',
    fullDescription:
      'برای نگهداری منظم گردنبند، گوشواره و انگشتر داخل کیف یا چمدان سفر، این جعبه مخملی سبک با طرح پاپیون انتخابی کاربردی و هدیه‌پسند است.',
    variants: [
      {
        id: 'jbox-sky-velvet',
        label: 'مخمل آبی پاستلی',
        colorName: 'آبی پاستلی',
        colorHex: '#9AC2EB',
        optionGroupLabel: 'ابعاد',
        optionValue: '۱۰ × ۱۰ × ۵ سانتی‌متر',
        price: 380000,
        originalPrice: 440000,
        stock: 14,
        image: jewelryboxSvg,
      },
    ],
    specs: [
      { label: 'روکش بیرونی', value: 'مخمل نرم با دوخت لبه تمیز' },
      { label: 'زیپ و سرزیپ', value: 'زیپ نقره‌ای همراه پلاک قلب' },
      { label: 'فضای داخلی', value: 'جایگاه انگشتر، محفظه جداگانه و قلاب زنجیر' },
    ],
    faqs: [
      {
        question: 'آیا برای نگهداری اکسسوری‌های کوچک در سفر مناسب است؟',
        answer: 'بله، ابعاد جمع‌وجور آن به راحتی درون کیف دستی روزانه یا چمدان قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'shimora-ice-sunglasses',
    title: 'عینک آفتابی فریم باریک نقره‌ای با عدسی آبی یخی',
    englishModel: 'Slim Ice Tint Sunglasses',
    brandName: 'SHIMORA',
    categoryId: 'charms',
    categoryLabel: 'چارم و جانبی',
    image: sunglassesSvg,
    gallery: [sunglassesSvg],
    hasVariants: true,
    shortDescription:
      'عینک فشن سبک با فریم فلزی ظریف نقره‌ای و عدسی دودی-آبی ملایم مناسب استایل روزمره.',
    fullDescription:
      'مدل فریم باریک با الهام از طراحی‌های مینیمال روز، ظاهری هماهنگ با اکسسوری‌های نقره‌ای و پاستلی شیمورا دارد. جزئیات فنی درج‌شده برای پیش‌نمایش فروشگاه نمونه هستند.',
    variants: [
      {
        id: 'sun-ice-tint',
        label: 'عدسی آبی یخی · فریم نقره‌ای',
        colorName: 'آبی یخی',
        colorHex: '#5B84B0',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'آبی-دودی ملایم (نمونه)',
        price: 590000,
        originalPrice: 690000,
        stock: 7,
        image: sunglassesSvg,
      },
      {
        id: 'sun-soft-gray',
        label: 'عدسی دودی روشن · فریم نقره‌ای',
        colorName: 'دودی روشن',
        colorHex: '#64748B',
        optionGroupLabel: 'نوع عدسی',
        optionValue: 'دودی کلاسیک (نمونه)',
        price: 590000,
        stock: 5,
        image: sunglassesSvg,
      },
    ],
    specs: [
      { label: 'جنس فریم', value: 'آلیاژ فلزی باریک نقره‌ای' },
      { label: 'عرض حدودی فریم', value: '۱۴ سانتی‌متر' },
      { label: 'پد بینی', value: 'سیلیکونی نرم و قابل تنظیم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
