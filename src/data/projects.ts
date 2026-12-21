import { alAlamy, divTask, alkenaniWorld, guessWord } from './images';

export interface Project {
  id: string;
  index: string;
  title: string;
  titleAr: string;
  kind: string;
  kindAr: string;
  description: string;
  descriptionAr: string;
  detail: string;
  detailAr: string;
  tags: string[];
  image: string;
  imageAlt: string;
  live?: string;
  source: string;
}

/* Curated, verified 2026-12-21. Cipher Lab and Expense Tracker excluded per Mohamed. */
export const projects: Project[] = [
  {
    id: 'al-alamy',
    index: '01',
    title: 'Al-Alamy Restaurant',
    titleAr: 'مطعم العالمي',
    kind: 'Live client site — menu & ordering',
    kindAr: 'موقع عميل حي — منيو وطلبات',
    description:
      'A restaurant in Egypt needed its menu online with ordering that fits how its customers already talk: WhatsApp. I built the Arabic RTL storefront, the cart, and an admin dashboard so staff can change prices and availability without touching code.',
    descriptionAr:
      'مطعم في مصر كان محتاج المنيو أونلاين بطلبات تناسب طريقة زبائنه: واتساب. بنيت الواجهة العربية، وسلة الطلبات، ولوحة تحكم عشان الفريق يغيّر الأسعار والتوفر من غير ما يلمس كود.',
    detail: 'Cart checkout composes the whole order into one WhatsApp message.',
    detailAr: 'إتمام الطلب بيجمع الأوردر كله في رسالة واتساب واحدة.',
    tags: ['React', 'Supabase', 'Arabic RTL', 'Admin dashboard'],
    image: alAlamy,
    imageAlt: 'Al-Alamy Restaurant live site hero, Arabic menu ordering page',
    live: 'https://al-alamy-restaurant.vercel.app/',
    source: 'https://github.com/alkeenani/al-alamy-restaurant',
  },
  {
    id: 'divtask',
    index: '02',
    title: 'DivTask',
    titleAr: 'DivTask',
    kind: 'Productivity workspace — no backend',
    kindAr: 'مساحة إنتاجية — من غير باك إند',
    description:
      'Projects, tasks and notes in one browser workspace, plus a GitHub developer explorer. Everything persists in localStorage, so it works offline and there is no account to create.',
    descriptionAr:
      'مشاريع ومهام وملاحظات في مساحة واحدة في المتصفح، مع مستكشف لمطوري GitHub. كل حاجة بتتخزن في localStorage، فبيشتغل أوفلاين ومن غير حساب.',
    detail: 'Task progress rolls up into each project automatically.',
    detailAr: 'تقدم المهام بيتحسب تلقائيًا في تقدم كل مشروع.',
    tags: ['JavaScript', 'localStorage', 'GitHub API', 'Dashboard UI'],
    image: divTask,
    imageAlt: 'DivTask dashboard with projects, tasks and deadlines',
    source: 'https://github.com/alkeenani/DivTask',
  },
  {
    id: 'alkenani-world',
    index: '03',
    title: 'Alkenani Landing Page',
    titleAr: 'لاندينج الكناني',
    kind: 'Large static site — HTML & CSS only',
    kindAr: 'موقع ثابت كبير — HTML وCSS بس',
    description:
      'A fifteen-section landing page — mega menu, articles, gallery, pricing, events, statistics — built with semantic HTML5 and CSS3 and zero JavaScript. The constraint was the point: layout, animation and responsiveness from CSS alone.',
    descriptionAr:
      'لاندينج من خمسة عشر قسمًا — ميجا منيو ومقالات ومعرض وأسعار وفعاليات وإحصائيات — مبنية بـHTML5 وCSS3 ومن غير JavaScript خالص. القيد كان هو الهدف: تخطيط وحركة وتجاوب من CSS بس.',
    detail: 'Fully responsive from phone to desktop with no framework.',
    detailAr: 'متجاوبة بالكامل من الموبايل للديسكتوب من غير فريمورك.',
    tags: ['HTML5', 'CSS3', 'Responsive', 'No JavaScript'],
    image: alkenaniWorld,
    imageAlt: 'Alkenani Landing Page hero section',
    live: 'https://alkenani-world.netlify.app/',
    source: 'https://github.com/alkeenani/Alkenani-World',
  },
  {
    id: 'guess-word',
    index: '04',
    title: 'Guess The Word',
    titleAr: 'Guess The Word',
    kind: 'Browser game — vanilla JavaScript',
    kindAr: 'لعبة متصفح — JavaScript خام',
    description:
      'A word-guessing game with a random word generator, per-letter feedback and input validation, written in plain JavaScript. Small on purpose: the whole game loop fits in one readable file.',
    descriptionAr:
      'لعبة تخمين كلمات بمولّد كلمات عشوائي، ورد فعل لكل حرف، وتحقق من الإدخال، مكتوبة بـJavaScript خام. صغيرة عن قصد: حلقة اللعبة كلها في ملف واحد مقروء.',
    detail: 'Dynamic game logic and validation without any library.',
    detailAr: 'منطق لعب ديناميكي وتحقق من الإدخال من غير أي مكتبة.',
    tags: ['JavaScript', 'Game logic', 'DOM'],
    image: guessWord,
    imageAlt: 'Guess The Word game screen',
    source: 'https://github.com/alkeenani/Guess-The-Word-Game',
  },
];

export interface MoreProject {
  title: string;
  note: string;
  noteAr: string;
  tags: string;
  source: string;
}

export const moreProjects: MoreProject[] = [
  {
    title: 'NovaCart',
    note: 'E-commerce build on Laravel 11 with Stripe payments and a Filament admin dashboard.',
    noteAr: 'متجر إلكتروني على Laravel 11 بدفع Stripe ولوحة تحكم Filament.',
    tags: 'Laravel · PHP · Stripe',
    source: 'https://github.com/alkeenani/NovaCart',
  },
  {
    title: 'Planora Bot',
    note: 'Node.js + Express backend and Telegram bot that turns messages and voice notes into tasks.',
    noteAr: 'باك إند Node.js وExpress وبوت تليجرام بيحوّل الرسائل والفويس لمهام.',
    tags: 'Node.js · Express · Telegram API',
    source: 'https://github.com/alkeenani/planora-bot',
  },
  {
    title: 'Kasper',
    note: 'Agency-style one-page site, hand-built HTML and CSS.',
    noteAr: 'موقع صفحة واحدة بأسلوب الوكالات، HTML وCSS يدوي.',
    tags: 'HTML · CSS',
    source: 'https://github.com/alkeenani/Kasper-Website',
  },
  {
    title: 'Food Lover',
    note: 'Restaurant landing page focused on imagery and menu layout.',
    noteAr: 'لاندينج مطعم مركزة على الصور وتخطيط المنيو.',
    tags: 'HTML · CSS',
    source: 'https://github.com/alkeenani/Food-Lover',
  },
  {
    title: 'Leon',
    note: 'Minimal portfolio template study in pure CSS.',
    noteAr: 'دراسة قالب بورتفوليو بسيط بـCSS خالص.',
    tags: 'HTML · CSS',
    source: 'https://github.com/alkeenani/Leon-Website',
  },
];
