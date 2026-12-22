export type CategoryId =
  | 'all'
  | 'necklaces'
  | 'earrings'
  | 'bracelets'
  | 'hair'
  | 'charms';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اکسسوری‌های منتخب در فروشگاه نمونه شیمورا اکسسوری',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و آویز',
    shortTitle: 'گردنبند',
    description: 'گردنبندهای زنجیر ظریف با آویز قلبی و مینای پاستلی',
  },
  {
    id: 'earrings',
    title: 'گوشواره',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های پروانه‌ای، مرواریدی و نگین‌دار روزمره و مجلسی',
  },
  {
    id: 'bracelets',
    title: 'دستبند و انگشتر',
    shortTitle: 'دستبند و انگشتر',
    description: 'دستبندهای مرواریدی ظریف و انگشترهای نگین قلبی',
  },
  {
    id: 'hair',
    title: 'اکسسوری مو',
    shortTitle: 'مو',
    description: 'گیره پاپیونی ساتن، کلیپس پروانه‌ای و اسکرانچی ابریشمی',
  },
  {
    id: 'charms',
    title: 'چارم و جانبی',
    shortTitle: 'چارم و کیف',
    description: 'بند گوشی و آویز کیف مرواریدی، عینک آفتابی و باکس جواهرات',
  },
];
