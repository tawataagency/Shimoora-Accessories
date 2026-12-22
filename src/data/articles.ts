import heroShimoraImg from '../assets/images/hero_shimora_bow_accessories_1797941667798.jpg';
import necklaceImg from '../assets/images/product_shimora_necklace_1797941667625.jpg';
import hairbowImg from '../assets/images/product_shimora_hairbow_1797941670097.jpg';
import jewelryboxSvg from '../assets/images/product_shimora_jewelrybox.svg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-care-guide',
    title: 'چطور درخشش زیورآلات ظریف و مرواریدها را طولانی‌تر حفظ کنیم؟',
    excerpt:
      'نکات ساده روزمره برای جلوگیری از کدرشدن بدلیجات، تماس با عطر و نحوه صحیح نگهداری داخل باکس.',
    content: [
      'ساده‌ترین قاعده در مراقبت از زیورآلات ظریف، قانون «آخر بپوش، اول دربیار» است؛ یعنی پس از زدن عطر، کرم و اسپری مو سراغ گردنبند و گوشواره بروید.',
      'مرواریدها و آویزهای میناکاری‌شده در برابر مواد شیمیایی و رطوبت طولانی حساس هستند. پس از هر بار استفاده، با یک دستمال نخی نرم سطح آن‌ها را تمیز کنید.',
      'نگهداری هر قطعه داخل کیسه پارچه‌ای یا خانه‌های مجزای جعبه جواهرات مانع از گره‌خوردن زنجیرها و ایجاد خط‌وخش روی نگین‌ها می‌شود.',
    ],
    author: 'تحریریه شیمورا',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: heroShimoraImg,
    featured: true,
  },
  {
    id: 'art-bow-styling',
    title: 'راهنمای انتخاب اندازه گیره پاپیونی متناسب با مدل و حجم مو',
    excerpt: 'چند ایده ساده برای ست‌کردن پاپیون ساتن آبی با استایل‌های روزمره و مجلسی.',
    content: [
      'برای موهای کم‌پشت یا بستن نیمه بالای مو، پاپیون‌های سایز متوسط ظاهر متعادل‌تری می‌سازند و روی مو سر نمی‌خورند.',
      'در استایل‌های مجلسی یا موهای پرپشت‌تر، پاپیون‌های بزرگ‌تر با دنباله بلندتر به نقطه تمرکز زیبای پشت سر تبدیل می‌شوند.',
    ],
    author: 'تحریریه شیمورا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: hairbowImg,
  },
  {
    id: 'art-necklace-length',
    title: 'انتخاب طول مناسب زنجیر گردنبند بر اساس یقه لباس',
    excerpt: 'تفاوت زنجیر ۴۰ و ۴۵ سانتی‌متری روی یقه‌های گرد، هفت و پیراهن‌های یقه باز.',
    content: [
      'گردنبندهای ۴۰ سانتی‌متری درست روی استخوان ترقوه قرار می‌گیرند و برای یقه‌های باز و هفت انتخاب کلاسیکی هستند.',
      'مدل‌های ۴۵ سانتی‌متری کمی پایین‌تر قرار می‌گیرند و برای لایه‌بندی دو گردنبند ظریف کنار هم فضای زیباتری ایجاد می‌کنند.',
    ],
    author: 'تحریریه شیمورا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: necklaceImg,
  },
  {
    id: 'art-travel-packing',
    title: 'چیدمان اصولی اکسسوری‌ها در سفر با باکس مسافرتی کوچک',
    excerpt: 'چطور گوشواره‌ها و زنجیرها را بدون گره‌خوردن در کیف سفر جابه‌جا کنیم؟',
    content: [
      'استفاده از یک باکس مخملی با شیارهای جداگانه انگشتر و قلاب کوچک درِ جعبه کمک می‌کند در سفر هیچ‌گاه گوشواره یا زنجیر ظریف خود را گم نکنید.',
    ],
    author: 'تحریریه شیمورا',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۲ دقیقه',
    image: jewelryboxSvg,
  },
];
