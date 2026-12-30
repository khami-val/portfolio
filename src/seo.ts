/* Build-time SEO + GEO: head tags, JSON-LD, sitemap and llms.txt, all generated from the site's own copy (i18n + data). */
import { DICT, HOME, LANGS, type Lang } from './i18n'
import { processSteps, projects, services } from './data'
import { INSTAGRAM, INSTAGRAM_ACTIVE } from './components/Buttons'

export const SITE = 'https://www.khami.studio'
const TELEGRAM = 'https://t.me/khami_val'
const EMAIL = 'khamidullinavaleriia@gmail.com'
const SAME_AS = INSTAGRAM_ACTIVE ? [INSTAGRAM, TELEGRAM] : [TELEGRAM]

const PERSON: Record<Lang, string> = { uk: 'Валерія Хамідулліна', en: 'Valeriia Khamidullina' }
const LOCALE: Record<Lang, string> = { uk: 'uk_UA', en: 'en_US' }
export const CASES: Record<Lang, string> = { uk: '/cases/', en: '/en/cases/' }
const OG: Record<Lang, string> = { uk: '/og-uk.png', en: '/og-en.png' }

const CASES_META: Record<Lang, { title: string; description: string }> = {
  uk: {
    title: 'Кейси проєктного менеджменту — Валерія Хамідулліна · khami.studio',
    description: 'Три кейси з ролі project manager: відділ продакшну з нуля в AdMatrix, B2B-сайт Грантек за 8 тижнів, інтернет-магазин TEPLEZH за 3 тижні.',
  },
  en: {
    title: 'PM case studies — Valeriia Khamidullina · khami.studio',
    description: 'Three project manager case studies: a production department built from scratch at AdMatrix, the Grantek B2B website in 8 weeks, the TEPLEZH online store in 3 weeks.',
  },
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** JSON inside <script>: no "</script>" or "<!--" can close it early. */
const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')

export type Page = 'home' | 'cases'
const path = (page: Page, l: Lang) => (page === 'home' ? HOME[l] : CASES[l])

export function pageMeta(page: Page, lang: Lang) {
  return page === 'home' ? { title: DICT[lang].meta.title, description: DICT[lang].meta.description } : CASES_META[lang]
}

function graph(page: Page, lang: Lang) {
  const t = DICT[lang]
  const url = SITE + path(page, lang)
  const studio = {
    '@type': 'Organization',
    '@id': `${SITE}/#studio`,
    name: 'khami.studio',
    url: `${SITE}/`,
    description: t.meta.description,
    image: SITE + OG[lang],
    email: EMAIL,
    founder: { '@id': `${SITE}/#person` },
    areaServed: { '@type': 'Country', name: lang === 'uk' ? 'Україна' : 'Ukraine' },
    availableLanguage: ['uk', 'en'],
    sameAs: SAME_AS,
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: TELEGRAM, email: EMAIL, availableLanguage: ['uk', 'en'] },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.services.heading,
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name[lang], description: s.desc[lang], provider: { '@id': `${SITE}/#studio` }, areaServed: { '@type': 'Country', name: lang === 'uk' ? 'Україна' : 'Ukraine' } },
      })),
    },
  }
  const person = {
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: PERSON[lang],
    alternateName: ['khami_val', lang === 'uk' ? 'Лера' : 'Lera'],
    url: `${SITE}/`,
    email: EMAIL,
    jobTitle: lang === 'uk' ? 'Засновниця khami.studio' : 'Founder of khami.studio',
    worksFor: { '@id': `${SITE}/#studio` },
    sameAs: SAME_AS,
  }
  const website = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'khami.studio', inLanguage: ['uk', 'en'], publisher: { '@id': `${SITE}/#studio` } }
  const meta = pageMeta(page, lang)
  const webpage = {
    '@type': page === 'cases' ? 'ProfilePage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': page === 'cases' ? `${SITE}/#person` : `${SITE}/#studio` },
    ...(page === 'cases' ? { mainEntity: { '@id': `${SITE}/#person` } } : {}),
    primaryImageOfPage: { '@type': 'ImageObject', url: SITE + OG[lang], width: 1200, height: 630 },
  }
  const nodes: unknown[] = [website, studio, person, webpage]
  if (page === 'home') {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: t.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': nodes }
}

/** Tags that go before </head>: canonical, hreflang, Open Graph, Twitter, JSON-LD. */
export function headTags(page: Page, lang: Lang) {
  const meta = pageMeta(page, lang)
  const url = SITE + path(page, lang)
  const other = LANGS.filter((l) => l !== lang)
  return [
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE + path(page, l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE + path(page, 'uk')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="khami.studio" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(page === 'home' ? DICT[lang].meta.ogDescription : meta.description)}" />`,
    `<meta property="og:locale" content="${LOCALE[lang]}" />`,
    ...other.map((l) => `<meta property="og:locale:alternate" content="${LOCALE[l]}" />`),
    `<meta property="og:image" content="${SITE + OG[lang]}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(DICT[lang].meta.ogDescription)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${SITE + OG[lang]}" />`,
    `<script type="application/ld+json">${json(graph(page, lang))}</script>`,
  ].join('\n    ')
}

export function sitemap(lastmod: string) {
  const urls = (['home', 'cases'] as Page[]).flatMap((page) =>
    LANGS.map((l) => {
      const alts = [...LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${SITE + path(page, a)}"/>`), `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE + path(page, 'uk')}"/>`]
      return `  <url>\n    <loc>${SITE + path(page, l)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alts.join('\n')}\n  </url>`
    }),
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

/** llms.txt (llmstxt.org): a plain-Markdown summary for AI assistants. */
export function llmsTxt() {
  const en = DICT.en
  const uk = DICT.uk
  const block = (l: Lang) => {
    const t = DICT[l]
    return [
      `## ${l === 'uk' ? 'Послуги' : 'Services'}`,
      ...services.map((s) => `- **${s.name[l]}**: ${s.desc[l]}`),
      '',
      `## ${l === 'uk' ? 'Проєкти' : 'Projects'}`,
      ...projects.map((p) => `- [${p.name}](${p.href}) (${p.category[l]}): ${p.desc[l]}`),
      '',
      `## ${t.process.heading}`,
      t.process.intro,
      ...processSteps.map((s, i) => `${i + 1}. **${s.name[l]}**: ${s.desc[l]}`),
      '',
      `## ${t.faq.heading}`,
      ...t.faq.items.flatMap((f) => [`### ${f.q}`, f.a, '']),
    ].join('\n')
  }
  return `# khami.studio

> ${en.meta.description} Studio of ${PERSON.en} (khami_val). Works online with businesses across Ukraine, in Ukrainian and English.

> ${uk.meta.description} Студія Валерії Хамідулліної (khami_val). Працює онлайн з бізнесами по всій Україні, українською та англійською.

## Pages
- [Home, Ukrainian](${SITE}/): services, projects, process, FAQ, brief, contacts
- [Home, English](${SITE}/en/): the same in English
- [PM case studies, Ukrainian](${SITE}/cases/): ${CASES_META.uk.description}
- [PM case studies, English](${SITE}/en/cases/): ${CASES_META.en.description}

## Contacts
- Telegram: [@khami_val](${TELEGRAM})
${INSTAGRAM_ACTIVE ? `- Instagram: [@khami_val](${INSTAGRAM})\n` : ''}- Email: ${EMAIL}

# English

${block('en')}
# Українська

${block('uk')}`
}
