import { expect, test, type Page } from '@playwright/test'

const skipIntro = async (page: Page) => {
  await page.addInitScript(() => sessionStorage.setItem('khami-intro-seen', '1'))
}

test('intro loader plays once, then the site opens', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await expect(page.getByRole('status', { name: /Завантаження/ })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Привіт, я Лера', { timeout: 6000 })
  await page.reload()
  await expect(page.getByRole('status', { name: /Завантаження/ })).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(errors).toEqual([])
})

test('clicking the loader skips it', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('status').click()
  await expect(page.locator('main')).toBeVisible({ timeout: 2000 })
})

test('burger menu opens, links lead to sections, Esc closes', async ({ page }) => {
  await skipIntro(page)
  await page.goto('/')
  await page.getByRole('button', { name: 'Відкрити меню' }).click()
  const menu = page.getByRole('dialog', { name: 'Меню' })
  await expect(menu).toBeVisible()
  for (const id of ['projects', 'brief', 'contact']) {
    await expect(menu.locator(`a[href="#${id}"]`)).toBeVisible()
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
  await page.keyboard.press('Escape')
  await expect(menu).toHaveCount(0)
  await page.getByRole('button', { name: 'Відкрити меню' }).click()
  await menu.locator('a[href="#projects"]').click()
  await expect(menu).toHaveCount(0)
  await expect(page.locator('#projects h2')).toBeInViewport()
  await expect(page.locator('#prices')).toHaveCount(0)
})

test('menu links to the PM cases page in the current language', async ({ page }) => {
  await skipIntro(page)
  await page.goto('/')
  await page.getByRole('button', { name: 'Відкрити меню' }).click()
  await page.getByRole('dialog', { name: 'Меню' }).getByRole('link', { name: 'Кейси PM' }).click()
  await expect(page).toHaveURL(/\/cases\/$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Кейси PM' })).toBeVisible()
})

test('about is hidden on phones, shown on desktop', async ({ page, isMobile }) => {
  await skipIntro(page)
  await page.goto('/')
  if (isMobile) await expect(page.locator('#about')).toBeHidden()
  else await expect(page.locator('#about')).toBeVisible()
})

test('all sections render and every Telegram link is @khami_val', async ({ page }) => {
  await skipIntro(page)
  await page.goto('/')
  for (const id of ['about', 'projects', 'brief', 'contact']) await expect(page.locator(`#${id}`)).toBeAttached()
  const tg = await page.locator('a[href*="t.me/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href))
  expect(tg.length).toBeGreaterThan(2)
  tg.forEach((h) => expect(h).toMatch(/^https:\/\/t\.me\/khami_val/))
  await expect(page.locator('footer').getByText('by khami.studio')).toBeAttached()
})

test('brief form validates and opens Telegram with the message', async ({ page, context }) => {
  await context.route('https://t.me/**', (r) => r.fulfill({ status: 200, body: 'ok' }))
  await skipIntro(page)
  await page.goto('/#brief')
  const send = page.getByRole('button', { name: /надіслати бриф/i })
  await send.scrollIntoViewIfNeeded()
  await send.click()
  await expect(page.getByText("Вкажіть ім'я")).toBeVisible()

  await page.getByLabel(/Ваше ім'я/).fill('Олена')
  await page.getByLabel(/Telegram або телефон/).fill('@olena')
  await page.getByRole('checkbox', { name: 'ШІ-адміністратор' }).click()
  const [popup] = await Promise.all([context.waitForEvent('page'), send.click()])
  const url = decodeURIComponent(popup.url())
  expect(url).toContain('t.me/khami_val?text=')
  expect(url).toContain("Ім'я: Олена")
  expect(url).toContain('Потрібно: ШІ-адміністратор')
  await expect(page.getByText('Дякую!')).toBeVisible()
})

test('no horizontal scroll and no broken images', async ({ page }) => {
  await skipIntro(page)
  await page.goto('/')
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) }
  })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
  const broken = await page.locator('img').evaluateAll((imgs) => imgs.filter((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth === 0).map((i) => (i as HTMLImageElement).src))
  expect(broken).toEqual([])
})

test('UA/EN switch translates the page and survives a reload', async ({ page }) => {
  await skipIntro(page)
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'uk')
  await page.getByRole('group', { name: 'Мова сайту' }).getByRole('button', { name: 'EN' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Hi, I'm Lera")
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page).toHaveURL(/\/en\/$/)
  await expect(page.locator('#brief')).toContainText('Send brief')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Hi, I'm Lera")
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.getByRole('dialog', { name: 'Menu' })
  await expect(menu.locator('a[href="#projects"]')).toHaveText('Projects')
  await menu.getByRole('button', { name: 'UA' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Привіт, я Лера')
})

test('/en/ opens the English version, old ?lang=en links move there', async ({ page }) => {
  await skipIntro(page)
  await page.goto('/en/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Hi, I'm Lera")
  await expect(page).toHaveTitle(/websites and AI receptionist/)
  await page.goto('/?lang=en#process')
  await expect(page).toHaveURL(/\/en\/#process$/)
})

test('deep link to #process skips the intro and shows the section in English', async ({ page }) => {
  await page.goto('/?lang=en#process')
  await expect(page.getByRole('status', { name: /Loading|Завантаження/ })).toHaveCount(0)
  const sec = page.locator('#process')
  await expect(sec.getByRole('heading', { name: 'How I build' })).toBeInViewport()
  await expect(sec.locator('ol > li')).toHaveCount(4)
  await expect(sec.getByText('Claude Code', { exact: true })).toBeVisible()
  await expect(sec.locator('a[href^="https://t.me/khami_val"]')).toHaveCount(1)
})

test('PM cases page opens in Ukrainian and switches to English', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/cases/')
  await expect(page.getByRole('heading', { level: 1, name: 'Кейси PM' })).toBeVisible()
  await expect(page.locator('article:visible')).toHaveCount(3)
  await page.getByRole('button', { name: 'EN' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'PM case studies' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(errors).toEqual([])
})

test('PM cases page has its own English address', async ({ page }) => {
  await page.goto('/en/cases/')
  await expect(page.getByRole('heading', { level: 1, name: 'PM case studies' })).toBeVisible()
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.khami.studio/en/cases/')
  await page.getByRole('button', { name: 'UA' }).click()
  await expect(page).toHaveURL(/\/cases\/$/)
})

test.describe('SEO and GEO', () => {
  test('without JavaScript the page still carries its text, FAQ and structured data', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false })
    const page = await ctx.newPage()
    for (const [path, h1, faq] of [['/', 'Привіт, я Лера', 'Що таке ШІ-адміністратор?'], ['/en/', "Hi, I'm Lera", 'What is an AI receptionist?']]) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toContainText(h1)
      await expect(page.locator('#faq')).toContainText(faq)
      await expect(page.locator('#services')).toContainText(path === '/' ? 'ШІ-адміністратор 24/7' : '24/7 AI receptionist')
      const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}')
      const types = ld['@graph'].map((n: { '@type': string }) => n['@type'])
      expect(types).toEqual(expect.arrayContaining(['WebSite', 'Organization', 'Person', 'WebPage', 'FAQPage']))
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://www.khami.studio/en/')
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', 'https://www.khami.studio/')
    }
    await ctx.close()
  })

  test('each URL has one canonical, title and description in its language', async ({ page }) => {
    for (const [path, lang, canon] of [['/', 'uk', '/'], ['/en/', 'en', '/en/'], ['/cases/', 'uk', '/cases/'], ['/en/cases/', 'en', '/en/cases/']]) {
      const res = await page.request.get(path)
      const html = await res.text()
      expect(html).toContain(`<html lang="${lang}"`)
      expect(html.match(/rel="canonical"/g)).toHaveLength(1)
      expect(html).toContain(`<link rel="canonical" href="https://www.khami.studio${canon}" />`)
      expect(html.match(/<meta name="description"/g)).toHaveLength(1)
      expect(html.match(/property="og:image"/g)).toHaveLength(1)
    }
  })

  test('robots.txt, sitemap.xml, llms.txt and share images are served', async ({ page }) => {
    const robots = await (await page.request.get('/robots.txt')).text()
    expect(robots).toContain('Sitemap: https://www.khami.studio/sitemap.xml')
    expect(robots).toMatch(/User-agent: GPTBot[\s\S]*Allow: \//)
    const sitemap = await (await page.request.get('/sitemap.xml')).text()
    for (const p of ['/', '/en/', '/cases/', '/en/cases/']) expect(sitemap).toContain(`<loc>https://www.khami.studio${p}</loc>`)
    const llms = await (await page.request.get('/llms.txt')).text()
    expect(llms).toMatch(/^# khami\.studio/)
    expect(llms).toContain('t.me/khami_val')
    for (const og of ['/og-uk.png', '/og-en.png']) expect((await page.request.get(og)).headers()['content-type']).toContain('image/png')
  })
})

test('Instagram stays hidden until the account is active', async ({ page }) => {
  await skipIntro(page)
  for (const path of ['/', '/en/']) {
    await page.goto(path)
    await expect(page.locator('a[href*="instagram.com"]')).toHaveCount(0)
    const html = await (await page.request.get(path)).text()
    expect(html).not.toContain('instagram.com/khami_val')
  }
  expect(await (await page.request.get('/llms.txt')).text()).not.toContain('instagram.com')
})

test('video and motion design are not offered anywhere for now', async ({ page }) => {
  for (const path of ['/', '/en/', '/llms.txt', '/sitemap.xml']) {
    const text = await (await page.request.get(path)).text()
    expect(text).not.toMatch(/відео|video/i)
  }
})

test('Google Search Console verification file is served from the site root', async ({ page }) => {
  const res = await page.request.get('/googlea8fd17c90565442e.html')
  expect(res.status()).toBe(200)
  expect(await res.text()).toBe('google-site-verification: googlea8fd17c90565442e.html')
})
