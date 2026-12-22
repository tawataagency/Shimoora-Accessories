import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'heart'
  | 'sparkles'
  | 'ribbon'
  | 'gem'
  | 'crown'
  | 'gift'
  | 'glasses'
  | 'bag';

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
    id: 'story-heart-necklace',
    title: 'گردنبند قلبی',
    icon: 'heart',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'گردنبند ظریف با قلب مینای آبی',
        caption: 'در دو رنگ آبی آسمانی و سفید صدفی با قابلیت تنظیم طول زنجیر.',
        accentLabel: 'کالکشن قلبی',
        targetProductId: 'shimora-heart-necklace',
        gradientClass: 'from-[#F6FAFF] via-[#E7F2FD] to-[#D6E8FA]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب آسان رنگ و طول زنجیر',
        caption: 'پیش از افزودن به سبد خرید می‌توانید جزئیات و موجودی نمونه هر نسخه را بررسی کنید.',
        accentLabel: 'تنوع محصول',
        targetProductId: 'shimora-heart-necklace',
        gradientClass: 'from-[#F3F9FF] via-[#E3EFFC] to-[#D2E6F9]',
      },
    ],
  },
  {
    id: 'story-satin-bow',
    title: 'پاپیون ساتن',
    icon: 'ribbon',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'گیره مو پاپیونی ساتن دولایه',
        caption: 'با آویز قلب نقره‌ای در مرکز؛ مناسب استایل‌های لطیف و کلاسیک.',
        accentLabel: 'اکسسوری مو',
        targetProductId: 'shimora-satin-bow-clip',
        gradientClass: 'from-[#F6FAFF] via-[#E6F1FC] to-[#D5E7FA]',
      },
    ],
  },
  {
    id: 'story-butterfly',
    title: 'گوشواره پروانه',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پروانه‌های نگین‌دار آبی یخی',
        caption: 'قابل انتخاب با آویز مروارید یا به‌صورت میخی ساده برای استفاده روزمره.',
        accentLabel: 'زیورآلات ظریف',
        targetProductId: 'shimora-butterfly-earrings',
        gradientClass: 'from-[#F4FAFF] via-[#E4F1FA] to-[#D1E6F7]',
      },
    ],
  },
  {
    id: 'story-bracelet',
    title: 'دستبند مروارید',
    icon: 'gem',
    slides: [
      {
        id: 'st-4-1',
        headline: 'مروارید ظریف در کنار قلب و پروانه',
        caption: 'بند قابل تنظیم برای سایزهای مختلف مچ با طراحی سبک و چشم‌نواز.',
        accentLabel: 'دستبند و انگشتر',
        targetProductId: 'shimora-pearl-bracelet',
        gradientClass: 'from-[#F5FAFF] via-[#E3F1FA] to-[#D0E6F5]',
      },
    ],
  },
  {
    id: 'story-bag-charm',
    title: 'چارم کیف و موبایل',
    icon: 'bag',
    badge: 'ترند',
    slides: [
      {
        id: 'st-5-1',
        headline: 'آویز مهره‌ای آبی با پاپیون ساتن',
        caption: 'هماهنگ با کیف روزمره، قاب موبایل و جاکلیدی.',
        accentLabel: 'اکسسوری روزمره',
        targetProductId: 'shimora-beaded-bag-charm',
        gradientClass: 'from-[#F6FAFF] via-[#E4F0FC] to-[#D2E6FA]',
      },
    ],
  },
  {
    id: 'story-ring',
    title: 'انگشتر قلبی',
    icon: 'crown',
    slides: [
      {
        id: 'st-6-1',
        headline: 'تراش قلب آبی روشن در سه سایز',
        caption: 'انتخاب سریع سایز ۶، ۷ و ۸ همراه با جدول راهنمای ساده.',
        accentLabel: 'انگشتر نگین‌دار',
        targetProductId: 'shimora-heart-ring',
        gradientClass: 'from-[#F4F9FF] via-[#E5F1FC] to-[#D4E7FA]',
      },
    ],
  },
  {
    id: 'story-jewelry-box',
    title: 'باکس مخملی',
    icon: 'gift',
    slides: [
      {
        id: 'st-7-1',
        headline: 'نظم‌دهنده مسافرتی زیورآلات',
        caption: 'بخش‌بندی داخلی نرم برای نگهداری گردنبند، گوشواره و انگشتر در سفر.',
        accentLabel: 'پیشنهاد هدیه',
        targetProductId: 'shimora-jewelry-box',
        gradientClass: 'from-[#F5FAFF] via-[#E6F1FC] to-[#D4E6F8]',
      },
    ],
  },
  {
    id: 'story-sunglasses',
    title: 'عینک آفتابی',
    icon: 'glasses',
    slides: [
      {
        id: 'st-8-1',
        headline: 'فریم باریک نقره‌ای با عدسی یخی',
        caption: 'مدل سبک روزمره با دو رنگ عدسی آبی یخی و دودی روشن.',
        accentLabel: 'استایل روز',
        targetProductId: 'shimora-ice-sunglasses',
        gradientClass: 'from-[#F4F9FE] via-[#E3EFFA] to-[#CFE3F6]',
      },
    ],
  },
];
