import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'uk' | 'en'
export const LANGS: Lang[] = ['uk', 'en']
/** A value written in every site language. */
export type L<T = string> = Record<Lang, T>

const KEY = 'khami-lang'

const uk = {
  meta: {
    title: 'khami.studio — сайти, ШІ-адміністратор та відео для бізнесу',
    description: 'Створю для Вашого бізнесу сайт, ШІ-адміністратора та рекламне відео. ШІ-адміністратор записує клієнтів 24/7, навіть о 21:04. Запуск за 14 робочих днів.',
    ogDescription: 'Сайти, ШІ-адміністратор та відео, які приводять клієнтів.',
  },
  langSwitch: 'Мова сайту',
  loader: { label: 'Завантаження', skip: 'Натисніть, щоб пропустити' },
  menu: { open: 'Відкрити меню', close: 'Закрити меню', dialog: 'Меню', nav: 'Розділи' },
  nav: { about: 'Про мене', projects: 'Проєкти', process: 'Як я працюю', cases: 'Кейси PM', casesHref: '/cases/', brief: 'Бриф', contact: 'Контакт' },
  status: { open: 'Беру нові проєкти', online: 'Працюю онлайн' },
  hero: {
    hi: 'Привіт, я Лера',
    tagline: ['Створю для Вашого бізнесу', 'сайт, ШІ-адміністратора та відео,', 'які приводять клієнтів'] as [string, string, string],
    cta: 'Почати проєкт',
    avatarAlt: 'Валерія, засновниця khami.studio',
  },
  about: {
    heading: 'Про мене',
    text: 'Створю для Вашого бізнесу сайт, ШІ-адміністратора. Ваш бізнес не втрачатиме заробіток на записах, бо Ваших клієнтів запише ШІ-адміністратор навіть у 21:04.',
  },
  buttons: { write: 'Написати', writeTelegram: 'Написати в Telegram', viewSite: 'Дивитися сайт' },
  services: { heading: 'Послуги' },
  projects: { heading: 'Проєкти', desktopAlt: 'сайт на компʼютері', mobileAlt: 'сайт на телефоні' },
  process: {
    heading: 'Як я працюю',
    intro: 'Кожен сайт проходить один і той самий шлях: від брифу до запуску. Розробляю з ШІ, а результат перевіряють автоматичні тести.',
    stackLabel: 'Стек',
    qualityLabel: 'Перевірка на кожній зміні',
    hiring: 'Відкрита також до part-time і контрактних ролей у командах: ведення сайтів і веб-проєктів.',
    hiringCta: 'Написати',
  },
  faq: {
    heading: 'Питання',
    items: [
      { q: 'Що таке ШІ-адміністратор?', a: 'Це асистент, який відповідає вашим клієнтам у Direct, Telegram і Viber за 30 секунд, консультує за вашим прайсом і записує в CRM. Працює 24/7, тож запис о 21:04 не губиться.' },
      { q: 'Що буде, якщо клієнт поставить складне питання?', a: 'ШІ-адміністратор передає його живому адміну. Прості питання й запис він закриває сам.' },
      { q: 'Скільки часу займає запуск?', a: 'Запуск сайту та ШІ-адміністратора займає 14 робочих днів. Ви погоджуєте план, структуру та дати до початку роботи.' },
      { q: 'Ви працюєте лише в одному місті?', a: 'Ні. Працюю онлайн з бізнесами по всій Україні.' },
      { q: 'Як ви розробляєте сайти?', a: 'Розробляю з ШІ в Claude Code. Кожну зміну перевіряють автоматичні тести на компʼютері й телефоні та Lighthouse. На кожну зміну ви отримуєте превʼю-посилання, у продакшн іде лише перевірене.' },
      { q: 'Як почати?', a: 'Заповніть бриф на сайті за 1 хвилину або напишіть у Telegram @khami_val. Відповім протягом 15 хвилин з ідеями та орієнтовною ціною. Можемо почати з безкоштовного тесту: я напишу вам як клієнтка ввечері й покажу, де губляться записи.' },
    ] as { q: string; a: string }[],
  },
  brief: {
    heading: 'Бриф',
    intro: 'Розкажіть про бізнес за 1 хвилину. Відповім протягом 15 хвилин з ідеями та орієнтовною ціною.',
    needs: ['Сайт', 'ШІ-адміністратор', 'Рекламне відео', 'Під ключ'],
    name: "Ваше ім'я",
    contact: 'Telegram або телефон',
    business: 'Бізнес і місто, напр. салон краси, Київ',
    needsLegend: 'Що потрібно',
    message: 'Розкажіть про задачу',
    submit: 'Надіслати бриф',
    note: 'Заявка відкриється в Telegram, нічого не зберігається на сайті. Надсилаючи, ви погоджуєтесь з політикою конфіденційності.',
    thanks: 'Дякую!',
    thanksText: 'Відкрила Telegram з готовим повідомленням. Залишилось натиснути «Надіслати». Текст також скопійовано.',
    openTelegram: 'Відкрити Telegram',
    sendEmail: 'Надіслати на email',
    emailSubject: 'Бриф з сайту khami.studio',
    errName: "Вкажіть ім'я",
    errContact: 'Вкажіть Telegram або телефон, щоб я могла відповісти',
    msg: { hello: 'Привіт! Заявка з сайту khami.studio', name: "Ім'я", contact: 'Контакт', business: 'Бізнес', needs: 'Потрібно', task: 'Задача' },
  },
  contact: {
    heading: 'Контакт',
    intro: 'Почнемо з безкоштовного тесту: я напишу вам як клієнтка ввечері й покажу, де губляться записи.',
    privacy: 'Політика конфіденційності',
  },
}

export type Dict = typeof uk

const en: Dict = {
  meta: {
    title: 'khami.studio — websites, AI receptionist and video for business',
    description: 'I build websites, AI receptionists and video ads for your business. The AI receptionist books clients 24/7, even at 9:04 pm. Launch in 14 business days.',
    ogDescription: 'Websites, an AI receptionist and video that bring in clients.',
  },
  langSwitch: 'Site language',
  loader: { label: 'Loading', skip: 'Click to skip' },
  menu: { open: 'Open menu', close: 'Close menu', dialog: 'Menu', nav: 'Sections' },
  nav: { about: 'About', projects: 'Projects', process: 'How I build', cases: 'PM cases', casesHref: '/en/cases/', brief: 'Brief', contact: 'Contact' },
  status: { open: 'Taking new projects', online: 'Working remotely' },
  hero: {
    hi: "Hi, I'm Lera",
    tagline: ["I'll build your business", 'a website, an AI receptionist and video', 'that bring in clients'],
    cta: 'Start a project',
    avatarAlt: 'Valeriia, founder of khami.studio',
  },
  about: {
    heading: 'About me',
    text: 'I build websites and AI receptionists for businesses. You stop losing money on missed bookings, because the AI receptionist books your clients even at 9:04 pm.',
  },
  buttons: { write: 'Message me', writeTelegram: 'Message on Telegram', viewSite: 'View site' },
  services: { heading: 'Services' },
  projects: { heading: 'Projects', desktopAlt: 'desktop site', mobileAlt: 'mobile site' },
  process: {
    heading: 'How I build',
    intro: 'Every site goes through the same path, from brief to launch. I build with AI, and automated tests check the result.',
    stackLabel: 'Stack',
    qualityLabel: 'Checked on every change',
    hiring: 'Also open to part-time and contract roles in teams: running websites and web projects.',
    hiringCta: 'Message me',
  },
  faq: {
    heading: 'FAQ',
    items: [
      { q: 'What is an AI receptionist?', a: 'An assistant that replies to your clients in Instagram Direct, Telegram and Viber within 30 seconds, answers from your price list and logs bookings in your CRM. It works 24/7, so a booking at 9:04 pm is not lost.' },
      { q: 'What happens when a client asks something complex?', a: 'The AI receptionist hands it to a human admin. Simple questions and bookings it handles on its own.' },
      { q: 'How long does a launch take?', a: 'A website and AI receptionist launch in 14 business days. You approve the plan, sitemap and dates before work starts.' },
      { q: 'Do you work in one city only?', a: 'No. I work online with businesses across Ukraine.' },
      { q: 'How do you build websites?', a: 'I build with AI in Claude Code. Every change is checked by automated tests on desktop and phone and by Lighthouse. You get a preview link for every change, and only checked work goes to production.' },
      { q: 'How do we start?', a: "Fill in the 1-minute brief on the site or message @khami_val on Telegram. I'll reply within 15 minutes with ideas and a ballpark price. We can start with a free test: I'll message you as a client in the evening and show you where bookings get lost." },
    ],
  },
  brief: {
    heading: 'Brief',
    intro: "Tell me about your business in 1 minute. I'll reply within 15 minutes with ideas and a ballpark price.",
    needs: ['Website', 'AI receptionist', 'Video ad', 'Turnkey'],
    name: 'Your name',
    contact: 'Telegram or phone',
    business: 'Business and city, e.g. beauty salon, Kyiv',
    needsLegend: 'What you need',
    message: 'Tell me about the task',
    submit: 'Send brief',
    note: 'The request opens in Telegram, nothing is stored on the site. By sending it, you agree to the privacy policy.',
    thanks: 'Thank you!',
    thanksText: "I've opened Telegram with a ready message. Just tap Send. The text is also copied.",
    openTelegram: 'Open Telegram',
    sendEmail: 'Send by email',
    emailSubject: 'Brief from khami.studio',
    errName: 'Enter your name',
    errContact: 'Enter your Telegram or phone so I can reply',
    msg: { hello: 'Hi! Request from khami.studio', name: 'Name', contact: 'Contact', business: 'Business', needs: 'Needs', task: 'Task' },
  },
  contact: {
    heading: 'Contact',
    intro: "Let's start with a free test: I'll message you as a client in the evening and show you where bookings get lost.",
    privacy: 'Privacy policy',
  },
}

export const DICT: L<Dict> = { uk, en }

function isLang(v: unknown): v is Lang {
  return v === 'uk' || v === 'en'
}

/** Canonical path of the home page in each language. */
export const HOME: L = { uk: '/', en: '/en/' }

/** ?lang=en (old links) wins, then the /en/ path, then the saved choice on the UA home, then Ukrainian. */
export function initialLang(): Lang {
  try {
    const q = new URLSearchParams(location.search).get('lang')
    if (isLang(q)) return q
    if (/^\/en(\/|$)/.test(location.pathname)) return 'en'
    const saved = localStorage.getItem(KEY)
    if (isLang(saved)) return saved
  } catch { /* no storage */ }
  return 'uk'
}

/** Keep the address bar on the language's own URL: /, /en/. Drops the old ?lang. */
function syncUrl(l: Lang) {
  try {
    const url = new URL(location.href)
    url.searchParams.delete('lang')
    url.pathname = HOME[l]
    if (url.href !== location.href) history.replaceState(history.state, '', url)
  } catch { /* no history */ }
}

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void }
const LangContext = createContext<Ctx>({ lang: 'uk', t: uk, setLang: () => {} })

function setMeta(sel: string, value: string) {
  document.querySelector(sel)?.setAttribute('content', value)
}

export function LangProvider({ children, initial }: { children: ReactNode; initial?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => initial ?? initialLang())
  const t = DICT[lang]

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* private mode */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    setMeta('meta[name="description"]', t.meta.description)
    setMeta('meta[property="og:description"]', t.meta.ogDescription)
    setMeta('meta[property="og:locale"]', lang === 'uk' ? 'uk_UA' : 'en_US')
    syncUrl(lang)
  }, [lang, t])

  return <LangContext.Provider value={{ lang, t, setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

/** UA / EN toggle. */
export function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t.langSwitch} className={`flex items-center rounded-full border border-black/10 bg-white/80 p-0.5 text-xs font-medium uppercase tracking-widest backdrop-blur ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1.5 transition-colors duration-200 ${lang === l ? 'bg-[#0C0C0C] text-white' : 'text-[#0C0C0C]/60 hover:text-[#0C0C0C]'}`}
        >
          {l === 'uk' ? 'UA' : 'EN'}
        </button>
      ))}
    </div>
  )
}
