// Renders the 1200×630 share images public/og-uk.png and public/og-en.png. Run once after copy changes: node scripts/og.mjs
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const img = (f) => `data:image/webp;base64,${readFileSync(resolve(root, 'src/assets', f)).toString('base64')}`
const copy = {
  uk: { hi: 'Привіт, я Лера', line: 'Сайти, ШІ-адміністратор та відео, які приводять клієнтів', note: 'Онлайн · вся Україна' },
  en: { hi: "Hi, I'm Lera", line: 'Websites, an AI receptionist and video that bring in clients', note: 'Online · across Ukraine' },
}
const page = (c) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;800;900&family=Montserrat:wght@300;600;800;900&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:radial-gradient(120% 120% at 100% 0%,#F3E8F6 0%,#F4F4F5 45%,#fff 100%);font-family:Kanit,Montserrat,sans-serif;color:#0C0C0C;position:relative}
.l{position:absolute;left:72px;top:72px;width:600px}
.hi{font:300 22px Montserrat;letter-spacing:.3em;text-transform:uppercase;color:rgba(12,12,12,.7)}
.w{margin-top:28px;font:900 104px/0.95 Kanit;text-transform:uppercase;letter-spacing:-.01em;background:linear-gradient(180deg,#0C0C0C,#4A505A);-webkit-background-clip:text;color:transparent}
.line{margin-top:28px;font:600 34px/1.2 Montserrat;text-transform:uppercase;letter-spacing:-.01em}
.note{position:absolute;left:72px;bottom:64px;display:flex;align-items:center;gap:14px;font:600 22px Montserrat;color:rgba(12,12,12,.7)}
.dot{width:14px;height:14px;border-radius:50%;background:#B600A8}
.d{position:absolute;right:-60px;top:110px;width:520px;border-radius:18px;box-shadow:0 30px 80px rgba(12,12,12,.18)}
.m{position:absolute;right:300px;top:250px;width:150px;border-radius:22px;box-shadow:0 30px 70px rgba(12,12,12,.25)}
</style></head><body>
<div class="l"><div class="hi">${c.hi}</div><div class="w">khami<br>.studio</div><div class="line">${c.line}</div></div>
<img class="d" src="${img('mk_grantek_d.webp')}"><img class="m" src="${img('mk_teplezh_m.webp')}">
<div class="note"><span class="dot"></span>${c.note} · @khami_val</div>
</body></html>`

const browser = await chromium.launch()
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
for (const [lang, c] of Object.entries(copy)) {
  await tab.setContent(page(c), { waitUntil: 'networkidle' })
  await tab.evaluate(() => document.fonts.ready)
  await tab.screenshot({ path: resolve(root, `public/og-${lang}.png`) })
}
await browser.close()
console.log('og: public/og-uk.png, public/og-en.png')
