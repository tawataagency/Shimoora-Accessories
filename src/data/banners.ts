import type { CategoryId } from './categories';

import heroShimoraImg from '../assets/images/hero_shimora_bow_accessories_1797941667798.jpg';
import necklaceImg from '../assets/images/product_shimora_necklace_1797941667625.jpg';
import earringsImg from '../assets/images/product_shimora_earrings_1797941667900.jpg';
import hairbowImg from '../assets/images/product_shimora_hairbow_1797941670097.jpg';
import braceletImg from '../assets/images/product_shimora_bracelet_1797941668477.jpg';
import bagcharmImg from '../assets/images/product_shimora_bagcharm_1797941667856.jpg';
import jewelryboxSvg from '../assets/images/product_shimora_jewelrybox.svg';
import clawclipSvg from '../assets/images/product_shimora_clawclip.svg';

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
    id: 'slide-signature',
    eyebrow: 'کالکشن ویژه شیمورا اکسسوری',
    title: 'درخشش ظریف، امضای استایل تو',
    subtitle: 'پاپیون‌های ساتن، گردنبندهای قلبی و گوشواره‌های پروانه‌ای در طیف آبی پاستلی و نقره‌ای',
    ctaLabel: 'مشاهده گردنبند قلبی',
    targetProductId: 'shimora-heart-necklace',
    image: heroShimoraImg,
    gradientBg: 'from-[#F4F9FF] via-[#E5F1FC] to-[#CFE4F8]',
  },
  {
    id: 'slide-hair-atelier',
    eyebrow: 'دنیای اکسسوری مو',
    title: 'گیره‌های پاپیونی ساتن دولایه',
    subtitle: 'جزئیات لطیف با پلاک قلب نقره‌ای برای تکمیل استایل‌های روزمره و مهمانی',
    ctaLabel: 'مشاهده اکسسوری مو',
    targetCategory: 'hair',
    image: hairbowImg,
    gradientBg: 'from-[#F5FAFF] via-[#E8F3FD] to-[#D4E8FA]',
  },
  {
    id: 'slide-pearl-edit',
    eyebrow: 'زیورآلات مرواریدی و نگین‌دار',
    title: 'گوشواره پروانه‌ای و دستبند مروارید',
    subtitle: 'ترکیب ظرافت مروارید و درخشش ملایم نگین‌های آبی یخی برای هدیه و استفاده روزانه',
    ctaLabel: 'بررسی گوشواره‌ها',
    targetProductId: 'shimora-butterfly-earrings',
    image: earringsImg,
    gradientBg: 'from-[#F4F9FE] via-[#E4F0FA] to-[#CEE3F6]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-necklaces',
    tag: 'زیورآلات ظریف',
    title: 'گردنبندهای قلبی',
    subtitle: 'مینای پاستلی و زنجیر نقره‌ای',
    categoryId: 'necklaces',
    image: necklaceImg,
    surfaceGradient: 'from-[#EFF6FE] via-[#E1EFFC] to-[#CEE4F9]',
  },
  {
    id: 'quad-hair',
    tag: 'اکسسوری مو',
    title: 'پاپیون و کلیپس',
    subtitle: 'ساتن دولایه و آکریلیک صدفی',
    categoryId: 'hair',
    image: clawclipSvg,
    surfaceGradient: 'from-[#F2F8FF] via-[#E4F1FD] to-[#D2E6FA]',
  },
  {
    id: 'quad-bracelets',
    tag: 'مروارید و نقره',
    title: 'دستبند و انگشتر',
    subtitle: 'سایزبندی و تنظیم آسان',
    categoryId: 'bracelets',
    image: braceletImg,
    surfaceGradient: 'from-[#EEF7FC] via-[#DFEEF8] to-[#CBE3F3]',
  },
  {
    id: 'quad-charms',
    tag: 'جزئیات روزمره',
    title: 'چارم کیف و باکس',
    subtitle: 'بند گوشی مهره‌ای و باکس مخملی',
    categoryId: 'charms',
    image: jewelryboxSvg,
    surfaceGradient: 'from-[#F1F7FE] via-[#E3EFFC] to-[#CFE3F7]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 's-pearl', name: 'Freshwater Pearl', subtitle: 'مرواریدهای لطیف و روشن' },
  { id: 's-satin', name: 'Silk Satin', subtitle: 'روبان و اسکرانچی نرم' },
  { id: 's-silver', name: 'Silver Tone', subtitle: 'جلوه نقره‌ای و درخشان' },
  { id: 's-enamel', name: 'Pastel Enamel', subtitle: 'رنگ‌های آبی پاستلی' },
  { id: 's-butterfly', name: 'Butterfly Motif', subtitle: 'طرح‌های ظریف پروانه‌ای' },
  { id: 's-heart', name: 'Heart Charm', subtitle: 'پلاک‌های قلبی امضا' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-bow', name: 'Ribbon Edit', subtitle: 'پاپیون‌های کلاسیک و شیک' },
  { id: 's-crystal', name: 'Ice Crystal', subtitle: 'نگین‌های شفاف یخی' },
  { id: 's-velvet', name: 'Velvet Case', subtitle: 'جعبه نگهداری مسافرتی' },
  { id: 's-lanyard', name: 'Phone Charms', subtitle: 'آویز کیف و موبایل' },
  { id: 's-gift', name: 'Gift Ready', subtitle: 'ست‌های مناسب هدیه' },
  { id: 's-minimal', name: 'Daily Minimal', subtitle: 'استفاده سبک و روزانه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-hair',
    title: 'اکسسوری‌های موی ساتن و صدفی',
    subtitle: 'از گیره پاپیونی قلبی تا کلیپس پروانه‌ای سبک',
    categoryId: 'hair',
    image: hairbowImg,
  },
  {
    id: 'spot-charms',
    title: 'بند گوشی، چارم کیف و باکس مخملی',
    subtitle: 'تکمیل‌کننده کیف روزمره و هدیه‌های کوچک',
    categoryId: 'charms',
    image: bagcharmImg,
  },
];
