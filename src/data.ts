import type { L } from './i18n'
import rGr0 from './assets/r_gr0.jpg'
import rGr1 from './assets/r_gr1.jpg'
import rGr3 from './assets/r_gr3.jpg'
import rGr4 from './assets/r_gr4.jpg'
import rGr5 from './assets/r_gr5.jpg'
import rGr7 from './assets/r_gr7.jpg'
import rTp0 from './assets/r_tp0.jpg'
import rTp1 from './assets/r_tp1.jpg'
import rTp2 from './assets/r_tp2.jpg'
import rTp3 from './assets/r_tp3.jpg'
import rGr2 from './assets/r_gr2.jpg'
import rGr6 from './assets/r_gr6.jpg'
import oHero from './assets/o_hero.jpg'
import oAbout from './assets/o_about.jpg'
import mkGrantekD from './assets/mk_grantek_d.webp'
import mkGrantekM from './assets/mk_grantek_m.webp'
import mkTeplezhD from './assets/mk_teplezh_d.webp'
import mkTeplezhM from './assets/mk_teplezh_m.webp'
import mkOksanaD from './assets/mk_oksana_d.webp'
import mkOksanaM from './assets/mk_oksana_m.webp'

/* Hero ring: fresh screens of the client sites + product demos */
export const marquee = [
  { src: rGr0, alt: { uk: 'Грантек: перший екран', en: 'Grantek: home screen' } },
  { src: rTp0, alt: { uk: 'TEPLEZH: перший екран', en: 'TEPLEZH: home screen' } },
  { src: oHero, alt: { uk: 'Oksana Aesthetics: перший екран', en: 'Oksana Aesthetics: home screen' } },
  { src: rGr1, alt: { uk: 'Грантек: каталог', en: 'Grantek: catalog' } },
  { src: rGr2, alt: { uk: 'Грантек: полотно ППЕ', en: 'Grantek: PE foam sheet' } },
  { src: rTp1, alt: { uk: 'TEPLEZH: нові надходження', en: 'TEPLEZH: new arrivals' } },
  { src: rGr3, alt: { uk: 'Грантек: профілі та ізоляція', en: 'Grantek: profiles and insulation' } },
  { src: oAbout, alt: { uk: 'Oksana Aesthetics: про мене', en: 'Oksana Aesthetics: about me' } },
  { src: rTp2, alt: { uk: 'TEPLEZH: бестселер', en: 'TEPLEZH: bestseller' } },
  { src: rGr5, alt: { uk: 'Грантек: дилерам', en: 'Grantek: for dealers' } },
  { src: rGr6, alt: { uk: 'Грантек: переваги виробника', en: 'Grantek: why the manufacturer' } },
  { src: rGr4, alt: { uk: 'Грантек: пакети та наповнювач', en: 'Grantek: bags and filler' } },
  { src: rTp3, alt: { uk: 'TEPLEZH: лукбук', en: 'TEPLEZH: lookbook' } },
  { src: rGr7, alt: { uk: 'Грантек: зворотний дзвінок', en: 'Grantek: callback request' } },
]

export const services: { name: L; desc: L }[] = [
  {
    name: { uk: 'ШІ-адміністратор 24/7', en: '24/7 AI receptionist' },
    desc: { uk: 'Відповідає в Direct, Telegram і Viber за 30 секунд, консультує за вашим прайсом і записує в CRM. Складні питання передає живому адміну.', en: 'Replies in Instagram Direct, Telegram and Viber within 30 seconds, answers from your price list and logs bookings in your CRM. Hands complex questions to a human admin.' },
  },
  {
    name: { uk: 'ШІ-рішення під ключ', en: 'Turnkey AI package' },
    desc: { uk: 'Асистент, лендинг і 3 рекламні відео як одна система. Плюс щомісячний звіт: скільки звернень прийшло вночі й скільки з них записалося.', en: 'Assistant, landing page and 3 video ads working as one system. Plus a monthly report: how many enquiries came in at night and how many of them booked.' },
  },
  {
    name: { uk: 'Сайти й лендинги', en: 'Websites and landing pages' },
    desc: { uk: 'Послуги, ціни, відгуки, кнопка запису й аналітика. Швидко відкривається з телефону.', en: 'Services, prices, reviews, a booking button and analytics. Loads fast on a phone.' },
  },
  {
    name: { uk: 'ШІ-бот', en: 'AI bot' },
    desc: { uk: 'Бот для Telegram або Instagram: FAQ, квізи, видача матеріалів, збір заявок у таблицю.', en: 'A Telegram or Instagram bot: FAQ, quizzes, lead magnets, leads collected into a spreadsheet.' },
  },
]

export const projects: { name: string; category: L; desc: L; href: string; domain: string; desktop: string; mobile: string }[] = [
  {
    name: 'Грантек',
    category: { uk: 'Клієнт · концепт редизайну', en: 'Client · redesign concept' },
    desc: { uk: 'B2B-сайт виробника спіненого поліетилену: каталог, галузі, запит ціни.', en: 'B2B site for a polyethylene foam manufacturer: catalog, industries, quote request.' },
    href: 'https://grantek.vercel.app/',
    domain: 'grantek.vercel.app',
    desktop: mkGrantekD,
    mobile: mkGrantekM,
  },
  {
    name: 'TEPLEZH',
    category: { uk: 'Клієнт · ювелірний магазин', en: 'Client · jewellery store' },
    desc: { uk: 'Інтернет-магазин прикрас ручної роботи: каталог, фільтри, кошик, UA/EN.', en: 'Online store for handmade jewellery: catalog, filters, cart, UA/EN.' },
    href: 'https://www.teplezh.store/uk',
    domain: 'teplezh.store',
    desktop: mkTeplezhD,
    mobile: mkTeplezhM,
  },
  {
    name: 'Oksana Aesthetics',
    category: { uk: 'Клієнт · естетичний косметолог, Київ', en: 'Client · aesthetic cosmetologist, Kyiv' },
    desc: { uk: 'Сайт косметолога: послуги й ціни, роботи та онлайн-запис за 3 кроки.', en: "Cosmetologist's site: services and prices, portfolio and 3-step online booking." },
    href: 'https://oksana-aesthetics.vercel.app/',
    domain: 'oksana-aesthetics.vercel.app',
    desktop: mkOksanaD,
    mobile: mkOksanaM,
  },
]

export const plans = [
  { tag: 'Старт', name: 'ШІ-адміністратор 24/7', price: '15 000', unit: 'грн', items: ['Instagram, Telegram або Viber', 'Навчання на вашому прайсі та FAQ', 'Передача складних питань адміну', '30 днів донавчання'] },
  { tag: 'Рекомендую', name: 'Під ключ', price: '30 000', unit: 'грн', items: ['ШІ-адміністратор у всіх каналах', 'Лендинг із записом і аналітикою', '3 рекламні відео 9:16', 'Звіт: звернення поза робочим часом'], hot: true },
  { tag: 'Після запуску', name: 'Супровід', price: '4 500', unit: 'грн / міс', items: ['Оновлення прайсу й відповідей', '1 нове відео щомісяця', 'Щомісячний звіт', 'Правки сайту'] },
]

/* "How I build": the same four steps on every site */
export const processSteps: { name: L; desc: L }[] = [
  {
    name: { uk: 'Бриф і план', en: 'Brief and plan' },
    desc: { uk: 'Цілі, структура сторінок, етапи та дати. Ви погоджуєте план до початку роботи.', en: 'Goals, sitemap, milestones and dates. You approve the plan before work starts.' },
  },
  {
    name: { uk: 'Дизайн і розробка з ШІ', en: 'Design and build with AI' },
    desc: { uk: 'Працюю в Claude Code з ролями-агентами: дизайнер, розробник, SEO, копірайтер, QA. Кожен крок за письмовими правилами проєкту.', en: 'I work in Claude Code with role agents: designer, developer, SEO, copywriter, QA. Every step follows written project rules.' },
  },
  {
    name: { uk: 'Автоматична перевірка', en: 'Automated QA' },
    desc: { uk: 'Типи, unit-тести, E2E на компʼютері й телефоні та Lighthouse на кожній зміні. Форми й заявки тестую до запуску.', en: 'Type checks, unit tests, end-to-end tests on desktop and phone, and Lighthouse on every change. Forms and lead flows are tested before launch.' },
  },
  {
    name: { uk: 'Запуск і супровід', en: 'Launch and support' },
    desc: { uk: 'Превʼю-посилання на кожну зміну, продакшн лише після перевірок. Передаю доступи й інструкцію, далі супровід.', en: 'A preview link for every change, production only after checks pass. I hand over access and a short guide, then support.' },
  },
]

export const stack = ['Claude Code', 'React', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion', 'GitHub', 'Vercel']
export const quality = ['TypeScript', 'Vitest', 'Playwright', 'Lighthouse CI ≥ 90', 'CLS ≤ 0.05']
