export type CategoryId =
  | 'all'
  | 'suits'
  | 'shirts'
  | 'polos'
  | 'trousers'
  | 'jackets'
  | 'shoes'
  | 'accessories';

export type FittingSlot = 'upper' | 'lower' | 'shoes' | 'accessory';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number; // Demo price in Toman
  fabric: string;
  fit: string;
  careNote: string;
  description: string;
  colors: ColorOption[];
  sizes: string[];
  fittingSlot: FittingSlot;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featured?: boolean;
  tag?: string;
}

export interface CategoryMeta {
  id: Exclude<CategoryId, 'all'>;
  title: string;
  english: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface CompleteLook {
  id: string;
  title: string;
  english: string;
  occasion: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  productIds: string[];
  defaultColors: Record<string, string>;
  setDiscountPercent: number;
}

export interface CartItemSingle {
  type: 'single';
  cartKey: string;
  productId: string;
  colorId: string;
  size: string;
  quantity: number;
}

export interface CartItemSet {
  type: 'set';
  cartKey: string;
  setId: string;
  title: string;
  components: Array<{
    productId: string;
    colorId: string;
    size: string;
  }>;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
}

export type CartItem = CartItemSingle | CartItemSet;

// Fresh, isolated, 100% photorealistic menswear campaign & studio photography created exclusively for IRANIAN
export const BRAND_MEDIA = {
  heroRunway: '/src/assets/images/iranian_hero_runway_1798030186735.jpg',
  editorialCraft: '/src/assets/images/iranian_editorial_craft_1798030187102.jpg',
  lookFormal: '/src/assets/images/iranian_look_formal_1798030187637.jpg',
  lookSmartCasual: '/src/assets/images/iranian_look_smart_casual_1798030190055.jpg',
  lookEvening: '/src/assets/images/iranian_look_evening_1798030189191.jpg',
  essentialsFlatlay: '/src/assets/images/iranian_essentials_flatlay_1798030189422.jpg',
  prodDbSuit: '/src/assets/images/iranian_prod_db_suit_1798030998314.jpg',
  prodShirtIvory: '/src/assets/images/iranian_prod_shirt_ivory_1798030999634.jpg',
  prodKnitPolo: '/src/assets/images/iranian_prod_knit_polo_1798030999590.jpg',
  prodTrousersPleated: '/src/assets/images/iranian_prod_trousers_pleated_1798031000065.jpg',
  prodShoesOxford: '/src/assets/images/iranian_prod_shoes_oxford_1798031001360.jpg',
  prodAccCollection: '/src/assets/images/iranian_prod_acc_collection_1798031001096.jpg',
} as const;

export const BRAND_INFO = {
  nameEn: 'IRANIAN',
  nameFa: 'ایرانیان',
  tagline: 'قدرت استایل، امضای شخصیت توست',
  supportNote: 'اطلاعات تماس، قیمت‌ها و موجودی نمایش‌داده‌شده همگی داده‌های نمایشی برای پیش‌نمایش هستند.',
  phone: '۰۲۱-۲۲۰۴۸۹۱۰',
  email: 'atelier@iranian-demo.ir',
  address: 'تهران، الهیه، بلوار فرشته، پلاک ۴۲ (نشانی نمایشی)',
  hours: 'شنبه تا پنجشنبه، ۱۰ تا ۲۱',
  socials: [
    { label: 'اینستاگرام', handle: '@iranian.menswear' },
    { label: 'تلگرام', handle: '@iranian_atelier' },
    { label: 'لینکدین', handle: 'IRANIAN House' },
  ],
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'suits',
    title: 'کت و شلوار',
    english: 'Suits',
    caption: 'دوخت معماری با پشم مرینوس سوپر ۱۵۰',
    image: BRAND_MEDIA.prodDbSuit,
    imageAlt: 'مدل مردانه با کت و شلوار دابل‌برست ذغالی ایرانیان',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'jackets',
    title: 'کت و ژاکت',
    english: 'Blazers & Jackets',
    caption: 'کشمیر بدون آستر و مخمل مجلسی شب',
    image: BRAND_MEDIA.lookSmartCasual,
    imageAlt: 'مدل مردانه با بلیزر کشمیر شتری در فضای معماری',
    imagePosition: 'object-[50%_16%]',
  },
  {
    id: 'shirts',
    title: 'پیراهن',
    english: 'Shirts',
    caption: 'کتان مصری خوش‌فرم با دکمه صدف',
    image: BRAND_MEDIA.prodShirtIvory,
    imageAlt: 'مدل مردانه با پیراهن رسمی کتان عاجی ایرانیان',
    imagePosition: 'object-[50%_15%]',
  },
  {
    id: 'polos',
    title: 'بافت و پولوشرت',
    english: 'Knitwear & Polo',
    caption: 'بافت ظریف مرینوس با یقه اسکی دقیق',
    image: BRAND_MEDIA.prodKnitPolo,
    imageAlt: 'مدل مردانه با بافت یقه اسکی مرینوس ذغالی در گالری بتنی',
    imagePosition: 'object-[50%_14%]',
  },
  {
    id: 'trousers',
    title: 'شلوار',
    english: 'Trousers',
    caption: 'فلانل پشمی پیله‌دار با تنظیم‌کننده برنجی',
    image: BRAND_MEDIA.prodTrousersPleated,
    imageAlt: 'شلوار پیله‌دار پشمی طوسی سنگی روی سنگ تراورتن تیره',
    imagePosition: 'object-[50%_40%]',
  },
  {
    id: 'shoes',
    title: 'کفش',
    english: 'Footwear',
    caption: 'آکسفورد چرم گوساله دست‌دوز با دوخت گودیر',
    image: BRAND_MEDIA.prodShoesOxford,
    imageAlt: 'کفش آکسفورد چرم مشکی دست‌دوز روی سنگ ذغالی',
    imagePosition: 'object-center',
  },
  {
    id: 'accessories',
    title: 'اکسسوری',
    english: 'Accessories',
    caption: 'ساعت برنزی، کمربند چرم و عینک استات',
    image: BRAND_MEDIA.prodAccCollection,
    imageAlt: 'مجموعه ساعت برنزی، عینک لاک‌پشتی و کمربند چرم روی مرمر تیره',
    imagePosition: 'object-center',
  },
];

// Every product owns a strictly unique, photorealistic photograph (zero vector illustrations, zero duplicates)
export const PRODUCTS: Product[] = [
  {
    id: 'suit-kurosh-db',
    name: 'کت‌وشلوار دابل‌برست داریوش',
    subtitle: 'پشم سوپر ۱۵۰ ایتالیایی با دکمه برنزی مات',
    category: 'suits',
    categoryLabel: 'کت و شلوار',
    price: 28500000,
    fabric: '۱۰۰٪ پشم مرینوس سوپر ۱۵۰',
    fit: 'برش معماری خوش‌فرم (Tailored Fit)',
    careNote: 'فقط خشکشویی تخصصی',
    description:
      'دوخت شش‌دکمه با شانه ساختاریافته و یقه پهن پیک‌لپل؛ دوخته شده با بخیه لبه دستی و دکمه‌های برنزی برس‌خورده برای حضور پرقدرت در جلسات کلیدی و مراسم رسمی.',
    colors: [
      { id: 'charcoal', name: 'ذغالی سیاه', hex: '#1E2124' },
      { id: 'graphite', name: 'گرافیت تیره', hex: '#34383A' },
      { id: 'midnight', name: 'سرمه‌ای شب', hex: '#1B2432' },
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴'],
    fittingSlot: 'upper',
    image: BRAND_MEDIA.prodDbSuit,
    imageAlt: 'مدل مردانه با کت‌وشلوار دابل‌برست ذغالی داریوش و دکمه‌های برنزی',
    imagePosition: 'object-[50%_15%]',
    featured: true,
    tag: 'کلکسیون امضا',
  },
  {
    id: 'suit-parsa-peak',
    name: 'کت‌وشلوار رسمی پیک‌لپل پارسا',
    subtitle: 'برش کشیده با دوخت دست‌دوز لبه یقه و جلیقه',
    category: 'suits',
    categoryLabel: 'کت و شلوار',
    price: 26400000,
    fabric: 'پشم و ابریشم طبیعی (۸۵٪ / ۱۵٪)',
    fit: 'برش باریک مدرن (Slim Tailored)',
    careNote: 'خشکشویی ملایم با بخار عمودی',
    description:
      'ست رسمی سه‌تکه تک‌سینه با تعادل دقیق میان وقار کلاسیک و انعطاف مدرن، همراه با جیب بلیط، یقه پیک‌لپل و خط اتوی ماندگار.',
    colors: [
      { id: 'graphite', name: 'گرافیت سلطنتی', hex: '#313538' },
      { id: 'obsidian', name: 'مشکی مات', hex: '#181A1C' },
      { id: 'slate', name: 'طوسی سنگی', hex: '#5D605F' },
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴'],
    fittingSlot: 'upper',
    image: BRAND_MEDIA.lookFormal,
    imageAlt: 'مدل مردانه با کت‌وشلوار رسمی گرافیت پیک‌لپل پارسا در گالری سنگی',
    imagePosition: 'object-[50%_14%]',
    featured: true,
  },
  {
    id: 'jacket-mehr-cashmere',
    name: 'بلیزر کشمیر شتری مهر',
    subtitle: 'بدون آستر سنگین، لطیف و چهارفصل',
    category: 'jackets',
    categoryLabel: 'کت و ژاکت',
    price: 18900000,
    fabric: '۶۰٪ کشمیر مغولستان، ۴۰٪ پشم',
    fit: 'راحت و دقیق (Unstructured Fit)',
    careNote: 'برس‌کشی نرم و خشکشویی دوره‌ای',
    description:
      'انتخاب ایده‌آل برای استایل اسمارت کژوال؛ رنگ برنزی شتری این بلیزر با بافت ذغالی و شلوار فلانل سنگی هارمونی بی‌نقصی می‌سازد.',
    colors: [
      { id: 'camel', name: 'برنزی شتری', hex: '#9A7552' },
      { id: 'taupe', name: 'سنگ گرم', hex: '#7C7469' },
      { id: 'espresso', name: 'قهوه‌ای اسپرسو', hex: '#3E2E26' },
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴'],
    fittingSlot: 'upper',
    image: BRAND_MEDIA.lookSmartCasual,
    imageAlt: 'مدل مردانه با بلیزر کشمیر شتری مهر در حیاط تراورتن',
    imagePosition: 'object-[50%_16%]',
    featured: true,
    tag: 'پرفروش فصل',
  },
  {
    id: 'jacket-shab-velvet',
    name: 'کت شب مخمل شال‌یقه سپهر',
    subtitle: 'مخمل ابریشمی با برگردان ساتن مات',
    category: 'jackets',
    categoryLabel: 'کت و ژاکت',
    price: 23600000,
    fabric: 'مخمل پنبه‌ای-ابریشمی مرغوب',
    fit: 'برش مجلسی دقیق (Evening Fit)',
    careNote: 'فقط خشکشویی تخصصی مخمل',
    description:
      'مخمل عمیق گرافیتی که در نور ملایم شب بافتی زنده و اشرافی نمایش می‌دهد؛ مناسب مهمانی‌های خاص، گالا و ضیافت‌های شبانه.',
    colors: [
      { id: 'midnight-velvet', name: 'گرافیت شب', hex: '#1B2022' },
      { id: 'burgundy', name: 'زرشکی تیره', hex: '#431D22' },
      { id: 'emerald', name: 'سبز یشمی تیره', hex: '#1C2E28' },
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲'],
    fittingSlot: 'upper',
    image: BRAND_MEDIA.lookEvening,
    imageAlt: 'مدل مردانه با کت شب مخمل شال‌یقه سپهر در رواق سنگی نورپردازی‌شده',
    imagePosition: 'object-[50%_14%]',
    featured: true,
    tag: 'نسخه محدود',
  },
  {
    id: 'shirt-ariana-ivory',
    name: 'پیراهن رسمی کتان عاجی آریانا',
    subtitle: 'پاپلین دو‌لایه مصری با دکمه‌های صدف',
    category: 'shirts',
    categoryLabel: 'پیراهن',
    price: 5400000,
    fabric: '۱۰۰٪ کتان مصری سوپر فاین',
    fit: 'قواره استاندارد و مرتب (Tailored Fit)',
    careNote: 'شست‌وشو با آب سرد و اتوی بخار',
    description:
      'یقه باز ساختاریافته با انحنای مهندسی‌شده که هم بدون کراوات و هم زیر کت‌وشلوار رسمی نمایی شفاف، تنفس‌پذیر و لوکس می‌سازد.',
    colors: [
      { id: 'ivory', name: 'عاجی گرم', hex: '#EDE7DC' },
      { id: 'white', name: 'سفید مطلق', hex: '#F6F4EF' },
      { id: 'charcoal', name: 'ذغالی مات', hex: '#26292C' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fittingSlot: 'upper',
    image: BRAND_MEDIA.prodShirtIvory,
    imageAlt: 'مدل مردانه با پیراهن رسمی کتان عاجی آریانا در کنار دیوار سنگی گرافیت',
    imagePosition: 'object-[50%_14%]',
    featured: true,
  },
  {
    id: 'knit-rostam-turtle',
    name: 'بافت یقه اسکی مرینوس راد',
    subtitle: 'بافت ریز ظریف با یقه و سرآستین کشباف',
    category: 'polos',
    categoryLabel: 'بافت و پولوشرت',
    price: 6200000,
    fabric: '۱۰۰٪ پشم مرینوس فاین گِیج',
    fit: 'جذب متوازن (Slim Fit)',
    careNote: 'شست‌وشوی دستی با شوینده مخصوص پشم',
    description:
      'بافت لطیف و تنفس‌پذیر که فرم سرشانه را با اقتدار نمایش می‌دهد؛ پایه‌ای بی‌رقیب برای لایه‌سازی زیر بلیزر کشمیر یا پوشیدن مستقل.',
    colors: [
      { id: 'charcoal', name: 'ذغالی سیاه', hex: '#1E2023' },
      { id: 'ivory', name: 'عاجی کرم', hex: '#E3DACB' },
      { id: 'bronze-brown', name: 'قهوه‌ای برنزی', hex: '#5D4837' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    fittingSlot: 'upper',
    image: BRAND_MEDIA.prodKnitPolo,
    imageAlt: 'مدل مردانه با بافت یقه اسکی مرینوس ذغالی راد در گالری معماری بتنی',
    imagePosition: 'object-[50%_14%]',
    featured: true,
  },
  {
    id: 'trouser-kamran-pleated',
    name: 'شلوار پیله‌دار فلانل کامران',
    subtitle: 'کمر بلند مدرن با سگک تنظیم برنجی جانبی',
    category: 'trousers',
    categoryLabel: 'شلوار',
    price: 8900000,
    fabric: '۱۰۰٪ پشم فلانل ایتالیایی',
    fit: 'برش راسته مخروطی (Tapered Pleated)',
    careNote: 'خشکشویی ملایم',
    description:
      'دو پیله عمیق در جلو، خط اتوی تیز و پاچه دوبل‌دوز؛ ترکیب افتادگی طبیعی پشم فلانل با سگک‌های جانبی برنجی برای استایلی بی‌نیاز از شلوغی.',
    colors: [
      { id: 'stone-gray', name: 'طوسی سنگی', hex: '#98948B' },
      { id: 'charcoal', name: 'ذغالی', hex: '#26292C' },
      { id: 'taupe', name: 'خاکی گرم', hex: '#746B5F' },
    ],
    sizes: ['۴۶', '۴۸', '۵۰', '۵۲', '۵۴'],
    fittingSlot: 'lower',
    image: BRAND_MEDIA.prodTrousersPleated,
    imageAlt: 'نمای دقیق شلوار پیله‌دار فلانل طوسی سنگی کامران با تنظیم‌کننده جانبی برنجی',
    imagePosition: 'object-[50%_40%]',
    featured: true,
  },
  {
    id: 'shoe-oxford-shahin',
    name: 'کفش آکسفورد چرم دست‌دوز شاهین',
    subtitle: 'چرم گوساله تمام‌رنگ با دوخت گودیر و جلای متعادل',
    category: 'shoes',
    categoryLabel: 'کفش',
    price: 12800000,
    fabric: '۱۰۰٪ چرم طبیعی گوساله و زیره چرمی',
    fit: 'قالب استاندارد کلاسیک اروپایی',
    careNote: 'واکس بی‌رنگ و نگهداری با قالب چوبی',
    description:
      'پنجه کاپ‌تو تمیز با بازتاب گرم و دوخت دست‌دوز روی زیره چرمی； ستون اصلی یک پوشش رسمی ماندگار برای مجالس و جلسات کلیدی.',
    colors: [
      { id: 'black', name: 'مشکی براق', hex: '#141618' },
      { id: 'espresso', name: 'قهوه‌ای تیره', hex: '#3B2820' },
    ],
    sizes: ['۴۰', '۴۱', '۴۲', '۴۳', '۴۴', '۴۵'],
    fittingSlot: 'shoes',
    image: BRAND_MEDIA.prodShoesOxford,
    imageAlt: 'کفش آکسفورد چرم مشکی دست‌دوز شاهین روی پایه سنگی ذغالی',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'acc-imperial-set',
    name: 'ست اکسسوری برنزی امپریال',
    subtitle: 'ساعت صفحه عاجی، کمربند چرم و عینک استات',
    category: 'accessories',
    categoryLabel: 'اکسسوری',
    price: 19800000,
    fabric: 'استیل برنزی، چرم دباغی گیاهی، استات ایتالیایی',
    fit: 'مجموعه تکمیل‌کننده سه‌تکه رسمی و روزمره',
    careNote: 'دور از رطوبت مستقیم در جعبه چرمی نگهداری شود',
    description:
      'گزینشی هم‌رنگ و دقیق شامل ساعت مینیمال با بند چرم اسپرسو، کمربند چرم سگک برنج مات و عینک آفتابی لاک‌پشتی دست‌ساز با پرچ‌های برنزی.',
    colors: [
      { id: 'espresso-bronze', name: 'اسپرسو و برنز مات', hex: '#5D4432' },
      { id: 'obsidian-bronze', name: 'مشکی و برنز خاموش', hex: '#1F2225' },
    ],
    sizes: ['کمربند ۹۵', 'کمربند ۱۰۰', 'کمربند ۱۰۵'],
    fittingSlot: 'accessory',
    image: BRAND_MEDIA.prodAccCollection,
    imageAlt: 'مجموعه اکسسوری امپریال شامل ساعت برنزی، کمربند چرم اسپرسو و عینک لاک‌پشتی روی مرمر تیره',
    imagePosition: 'object-center',
    featured: true,
    tag: 'ست کامل',
  },
];

export const COMPLETE_LOOKS: CompleteLook[] = [
  {
    id: 'look-formal',
    title: 'استایل رسمی سلطنتی',
    english: 'Formal Royal Look',
    occasion: 'جلسات مدیریتی و مراسم رسمی',
    description:
      'ترکیب مقتدر کت‌وشلوار پیک‌لپل گرافیت، پیراهن کتان عاجی و آکسفورد چرم مشکی برای حضوری بی‌نقص و آرام.',
    image: BRAND_MEDIA.lookFormal,
    imageAlt: 'مدل مردانه با کت و شلوار رسمی گرافیت ایرانیان در گالری سنگی',
    imagePosition: 'object-[50%_14%]',
    productIds: ['suit-parsa-peak', 'trouser-kamran-pleated', 'shoe-oxford-shahin', 'acc-imperial-set'],
    defaultColors: {
      'suit-parsa-peak': 'graphite',
      'trouser-kamran-pleated': 'charcoal',
      'shoe-oxford-shahin': 'black',
      'acc-imperial-set': 'obsidian-bronze',
    },
    setDiscountPercent: 8,
  },
  {
    id: 'look-smart-casual',
    title: 'استایل اسمارت کژوال معماری',
    english: 'Smart Casual Look',
    occasion: 'دیدارهای روزانه و فضاهای خلاقانه',
    description:
      'بلیزر کشمیر شتری بدون آستر بر روی بافت ظریف ذغالی، شلوار پیله‌دار طوسی سنگی و اکسسوری‌های برنزی.',
    image: BRAND_MEDIA.lookSmartCasual,
    imageAlt: 'مدل مردانه با بلیزر کشمیر شتری و شلوار پیله‌دار طوسی سنگی ایرانیان',
    imagePosition: 'object-[50%_15%]',
    productIds: ['jacket-mehr-cashmere', 'trouser-kamran-pleated', 'shoe-oxford-shahin', 'acc-imperial-set'],
    defaultColors: {
      'jacket-mehr-cashmere': 'camel',
      'trouser-kamran-pleated': 'stone-gray',
      'shoe-oxford-shahin': 'espresso',
      'acc-imperial-set': 'espresso-bronze',
    },
    setDiscountPercent: 10,
  },
  {
    id: 'look-everyday-luxury',
    title: 'استایل لوکس روزمره',
    english: 'Everyday Luxury Look',
    occasion: 'رفت‌وآمدهای شهری و آخر هفته',
    description:
      'گزینشی دقیق از پیراهن کتان عاجی، شلوار فلانل راحت، کفش چرم دست‌دوز و اکسسوری‌های مینیمال برای سادگی پرمعنا.',
    image: BRAND_MEDIA.essentialsFlatlay,
    imageAlt: 'چیدمان استودیویی پوشاک و اکسسوری‌های لوکس روزمره ایرانیان روی سنگ تراورتن',
    imagePosition: 'object-center',
    productIds: ['shirt-ariana-ivory', 'trouser-kamran-pleated', 'shoe-oxford-shahin', 'acc-imperial-set'],
    defaultColors: {
      'shirt-ariana-ivory': 'white',
      'trouser-kamran-pleated': 'taupe',
      'shoe-oxford-shahin': 'black',
      'acc-imperial-set': 'espresso-bronze',
    },
    setDiscountPercent: 7,
  },
  {
    id: 'look-evening',
    title: 'استایل شب و مراسم خاص',
    english: 'Evening Gala Look',
    occasion: 'ضیافت‌های شبانه و رویدادهای ویژه',
    description:
      'وقار مخمل عمیق گرافیت شال‌یقه در کنار شلوار ذغالی، آکسفورد مشکی براق و ساعت برنزی امپریال.',
    image: BRAND_MEDIA.lookEvening,
    imageAlt: 'مدل مردانه با کت مخمل شال‌یقه شب در راهروی سنگی تاریخی',
    imagePosition: 'object-[50%_14%]',
    productIds: ['jacket-shab-velvet', 'trouser-kamran-pleated', 'shoe-oxford-shahin', 'acc-imperial-set'],
    defaultColors: {
      'jacket-shab-velvet': 'midnight-velvet',
      'trouser-kamran-pleated': 'charcoal',
      'shoe-oxford-shahin': 'black',
      'acc-imperial-set': 'obsidian-bronze',
    },
    setDiscountPercent: 10,
  },
];

export const TRUST_PILLARS = [
  {
    num: '۰۱',
    title: 'انتخاب دقیق و باکیفیت',
    description: 'تمرکز بر پارچه‌های طبیعی مانند پشم مرینوس، کشمیر، کتان مصری و چرم دست‌دوز با استاندارد ماندگار.',
  },
  {
    num: '۰۲',
    title: 'طراحی و استایل متمایز',
    description: 'برش‌های معماری و جزئیات برنز خاموش که وقار کلاسیک را با خطوط تمیز مدرن پیوند می‌دهند.',
  },
  {
    num: '۰۳',
    title: 'تجربه خرید آسان',
    description: 'جست‌وجوی سریع، نمای فوری جزئیات و سبد خرید شفاف برای انتخابی آسوده در موبایل و دسکتاپ.',
  },
  {
    num: '۰۴',
    title: 'پیشنهاد ست‌های هماهنگ',
    description: 'چهار استایل کامل مهندسی‌شده و امکان افزودن یک‌کلیک تمام اقلام ست با محاسبه شفاف مبلغ.',
  },
  {
    num: '۰۵',
    title: 'پشتیبانی مشتریان',
    description: 'همراهی تخصصی در انتخاب سایز، ترکیب رنگ و نگهداری از لباس‌های پشمی و چرمی (سرویس نمایشی).',
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getLookPricing(look: CompleteLook): { original: number; discounted: number } {
  const original = look.productIds.reduce((sum, id) => {
    const product = getProductById(id);
    return sum + (product?.price ?? 0);
  }, 0);
  const discounted = Math.round(original * (1 - look.setDiscountPercent / 100));
  return { original, discounted };
}
