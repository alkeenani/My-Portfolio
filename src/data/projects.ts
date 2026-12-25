import { alAlamy, divTask, alkenaniWorld, guessWord } from './images';

export interface Project {
  id: string;
  index: string;
  title: string;
  titleAr: string;
  kind: string;
  kindAr: string;
  need: string; needAr: string;
  built: string; builtAr: string;
  result: string; resultAr: string;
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
    need: 'A restaurant in Egypt needed its menu online, with ordering that fits how its customers already talk: WhatsApp.',
    needAr: 'مطعم في مصر كان محتاج المنيو أونلاين، بطلبات تناسب طريقة زبائنه: واتساب.',
    built: 'The Arabic RTL storefront, the cart, and an admin dashboard so staff can change prices and availability without touching code.',
    builtAr: 'الواجهة العربية، وسلة الطلبات، ولوحة تحكم عشان الفريق يغيّر الأسعار والتوفر من غير ما يلمس كود.',
    result: 'A live site in real use. Cart checkout composes the whole order into one WhatsApp message.',
    resultAr: 'موقع حي بيتستخدم فعليًا. إتمام الطلب بيجمع الأوردر كله في رسالة واتساب واحدة.',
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
    need: 'Projects, tasks and notes were scattered, with no single place to see progress.',
    needAr: 'المشاريع والمهام والملاحظات كانت متبعترة، ومفيش مكان واحد تشوف منه التقدم.',
    built: 'One browser workspace for projects, tasks and notes, plus a GitHub developer explorer. Everything persists in localStorage.',
    builtAr: 'مساحة واحدة في المتصفح للمشاريع والمهام والملاحظات، مع مستكشف لمطوري GitHub. كل حاجة بتتخزن في localStorage.',
    result: 'Works offline with no account to create, and task progress rolls up into each project automatically.',
    resultAr: 'بيشتغل أوفلاين ومن غير حساب، وتقدم المهام بيتحسب تلقائيًا في تقدم كل مشروع.',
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
    need: 'A large landing page — mega menu, articles, gallery, pricing, events, statistics — with a hard constraint: no JavaScript.',
    needAr: 'لاندينج كبيرة — ميجا منيو ومقالات ومعرض وأسعار وفعاليات وإحصائيات — بشرط صعب: من غير JavaScript.',
    built: 'Fifteen sections in semantic HTML5 and CSS3 only. Layout, animation and responsiveness all come from CSS.',
    builtAr: 'خمسة عشر قسمًا بـHTML5 وCSS3 بس. التخطيط والحركة والتجاوب كلهم من CSS.',
    result: 'Fully responsive from phone to desktop with no framework.',
    resultAr: 'متجاوبة بالكامل من الموبايل للديسكتوب من غير فريمورك.',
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
    need: 'A small, readable browser game to practice real game logic in plain JavaScript.',
    needAr: 'لعبة متصفح صغيرة ومقروءة للتدرب على منطق لعب حقيقي بـJavaScript خام.',
    built: 'A word-guessing game with a random word generator, per-letter feedback and input validation.',
    builtAr: 'لعبة تخمين كلمات بمولّد كلمات عشوائي، ورد فعل لكل حرف، وتحقق من الإدخال.',
    result: 'Dynamic game logic and validation without any library — the whole loop fits in one readable file.',
    resultAr: 'منطق لعب ديناميكي وتحقق من الإدخال من غير أي مكتبة — الحلقة كلها في ملف واحد مقروء.',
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
