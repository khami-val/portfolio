// After `vite build` + `vite build --ssr`: writes static HTML for / and /en/, SEO tags for /cases/ and /en/cases/,
// plus sitemap.xml and llms.txt. Crawlers that do not run JavaScript (ChatGPT, Perplexity, Claude) read this HTML.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')
const { render, headTags, pageMeta, sitemap, llmsTxt } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Swap <html lang>, <title> and description; drop the template's og:* tags and add the generated head tags. */
function withHead(html, page, lang) {
  const meta = pageMeta(page, lang)
  const out = html
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace(/\s*<meta property="og:[^"]+" content="[^"]*"\s*\/?>/g, '')
    .replace('</head>', `    ${headTags(page, lang)}\n  </head>`)
  if (!out.includes('rel="canonical"')) throw new Error(`no </head> in ${page}/${lang}`)
  return out
}

function write(rel, body) {
  const file = resolve(dist, rel)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, body)
}

const home = readFileSync(resolve(dist, 'index.html'), 'utf8')
if (!home.includes('<div id="root"></div>')) throw new Error('index.html: <div id="root"></div> not found')
/** Lazy images inside the hidden copy are never fetched, so the static HTML costs visitors no bandwidth. */
const lazyImages = (html) => html.replace(/<img\b([^>]*)>/g, (_, attrs) => `<img loading="lazy"${attrs.replace(/\s(loading|fetchpriority)="[^"]*"/g, '')}>`)

for (const lang of ['uk', 'en']) {
  // data-prerender: hidden for visitors with JS (React replaces it on mount), plain HTML for everyone else
  const html = withHead(home, 'home', lang).replace('<div id="root"></div>', `<div id="root"><div data-prerender>${lazyImages(render(lang))}</div></div>`)
  write(lang === 'uk' ? 'index.html' : 'en/index.html', html)
}

const cases = readFileSync(resolve(dist, 'cases/index.html'), 'utf8')
write('cases/index.html', withHead(cases, 'cases', 'uk'))
write('en/cases/index.html', withHead(cases, 'cases', 'en').replace('<a class="brand" href="/">', '<a class="brand" href="/en/">').replace('<a href="/">khami.studio</a>', '<a href="/en/">khami.studio</a>'))

write('sitemap.xml', sitemap(new Date().toISOString().slice(0, 10)))
write('llms.txt', llmsTxt())
rmSync(ssrDir, { recursive: true, force: true })
console.log('prerender: /, /en/, /cases/, /en/cases/, sitemap.xml, llms.txt')
