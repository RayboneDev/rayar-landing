export type OrderRequestType = 'order' | 'consultation' | 'catalog';
export type RaynaModel = 'راینا لایت' | 'راینا پلاس' | 'هر دو مدل';
export type BodyMaterial = 'چوبی' | 'پلکسی';
export type DeviceSize = 'کوچک' | 'بزرگ';

export interface OrderDraft {
  requestType: OrderRequestType;
  model: RaynaModel;
  bodyMaterial: BodyMaterial;
  size: DeviceSize;
}

export interface ImageSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

/**
 * تنظیمات متمرکز راینا
 * پیش از انتشار در GitHub Pages کافی است اطلاعات تماس زیر را ویرایش کنید
 * و تصاویر اصلی خود را با نام‌های img1.png تا img8.png در پوشه public/images قرار دهید.
 */
export const RAYNA_CONTACT = {
  brandName: 'راینا',
  phoneDisplay: '۰۲۱-۸۸۴۵۱۲۳۰',
  phoneHref: 'tel:+982188451230',
  mobileDisplay: '۰۹۱۲-۳۴۵-۶۷۸۹',
  whatsappNumber: '989123456789',
  email: 'sales@raynagadget.ir',
  telegramHandle: '@rayna_corporate',
  telegramUrl: 'https://t.me/rayna_corporate',
  instagramHandle: '@rayna.gadget',
  instagramUrl: 'https://instagram.com/rayna.gadget',
  address: 'تهران، خیابان ولیعصر، برج فناوری، طبقه ۶، واحد ۶۰۴',
  workingHours: 'شنبه تا چهارشنبه، ساعت ۹ تا ۱۷:۳۰',
};

/**
 * نقشه مرکزی ۸ تصویر محصول (قابل جایگزینی مستقیم در public/images/img1.png تا img8.png)
 */
export const RAYNA_IMAGES = {
  img1: './images/img1.png',
  img2: './images/img2.png',
  img3: './images/img3.png',
  img4: './images/img4.png',
  img5: './images/img5.png',
  img6: './images/img6.png',
  img7: './images/img7.png',
  img8: './images/img8.png',
} as const;

export const HERO_SLIDES: ImageSlide[] = [
  {
    id: 'hero-1',
    src: RAYNA_IMAGES.img1,
    alt: 'تعامل لمسی با نمایشگر گجت رومیزی چوبی راینا با نمودار قیمت رمزارز',
    title: 'قیمت و نمودار زنده رمزارزها',
  },
  {
    id: 'hero-2',
    src: RAYNA_IMAGES.img2,
    alt: 'گجت رومیزی راینا روی میز کار همراه با نمایش ساعت و وضعیت آب و هوا',
    title: 'ساعت و وضعیت آب‌وهوا روی میز کار',
  },
  {
    id: 'hero-3',
    src: RAYNA_IMAGES.img3,
    alt: 'نمایشگر تمام‌صفحه راینا با شاخص‌های بازار و طراحی مینیمال',
    title: 'اطلاعات روز طلا، ارز و بازارها',
  },
  {
    id: 'hero-4',
    src: RAYNA_IMAGES.img4,
    alt: 'نورپردازی گرم چراغ خواب و ساعت کلاسیک گجت رومیزی راینا',
    title: 'چراغ خواب گرم و ساعت رومیزی',
  },
];

export const DEVICE_SCREEN_SLIDES: ImageSlide[] = [
  {
    id: 'screen-crypto',
    src: RAYNA_IMAGES.img3,
    alt: 'صفحه قیمت و نمودار ارزهای دیجیتال روی نمایشگر راینا',
    title: 'قیمت و نمودار ارزهای دیجیتال',
  },
  {
    id: 'screen-gold',
    src: RAYNA_IMAGES.img1,
    alt: 'صفحه قیمت لحظه‌ای طلا و سکه روی نمایشگر لمسی راینا',
    title: 'قیمت لحظه‌ای طلا و سکه',
  },
  {
    id: 'screen-weather',
    src: RAYNA_IMAGES.img2,
    alt: 'صفحه وضعیت آب‌وهوا و ساعت دیجیتال روی نمایشگر راینا',
    title: 'وضعیت آب‌وهوا و ساعت',
  },
  {
    id: 'screen-nightlight',
    src: RAYNA_IMAGES.img4,
    alt: 'حالت چراغ خواب گرم و ساعت مینیمال روی نمایشگر راینا',
    title: 'چراغ خواب و ساعت رومیزی',
  },
  {
    id: 'screen-fx',
    src: RAYNA_IMAGES.img7,
    alt: 'نمایش قیمت ارزهای رایج روی گجت رومیزی راینا',
    title: 'قیمت ارزهای رایج',
  },
  {
    id: 'screen-fal',
    src: RAYNA_IMAGES.img8,
    alt: 'صفحه فال و پیام‌های روزانه روی گجت رومیزی راینا',
    title: 'فال و پیام‌های روزانه',
  },
];

export const OCCASIONS_LIST = [
  {
    id: 'birthday',
    title: 'تولد کارکنان',
    description: 'تبریک اختصاصی روی نمایشگر در روز تولد هر همکار',
    src: RAYNA_IMAGES.img5,
    alt: 'هدیه تولد سازمانی راینا با پیام تبریک تولد روی نمایشگر',
  },
  {
    id: 'appreciation',
    title: 'قدردانی و تقدیر',
    description: 'یادگاری ارزشمند برای پاسداشت تلاش و موفقیت‌های تیمی',
    src: RAYNA_IMAGES.img7,
    alt: 'گجت رومیزی راینا به عنوان هدیه قدردانی و تقدیر سازمانی',
  },
  {
    id: 'welcome-pack',
    title: 'ولکام‌پکیج',
    description: 'شروعی حرفه‌ای و ماندگار در بسته خوش‌آمدگویی نیروهای جدید',
    src: RAYNA_IMAGES.img6,
    alt: 'بسته ولکام‌پکیج سازمانی شامل گجت چوبی راینا در جعبه اختصاصی',
  },
  {
    id: 'partners',
    title: 'هدیه به مشتریان و شرکا',
    description: 'حضور همیشگی و محترمانه برند شما روی میز مدیران و شرکا',
    src: RAYNA_IMAGES.img8,
    alt: 'هدیه مدیریتی راینا برای مشتریان ویژه و شرکای تجاری',
  },
] as const;

export const COMPARISON_ROWS = [
  { feature: 'امکانات پایه', lite: 'دارد', plus: 'دارد' },
  { feature: 'هوش مصنوعی', lite: '—', plus: 'دارد' },
  { feature: 'بلندگو', lite: '—', plus: 'دارد' },
] as const;

export const NAV_LINKS = [
  { label: 'ویژگی‌ها', href: '#features' },
  { label: 'سفارشی‌سازی', href: '#customization' },
  { label: 'مناسبت‌ها', href: '#occasions' },
  { label: 'مدل‌ها', href: '#models' },
] as const;
