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
  await expect(page).toHaveURL(/\?lang=en/)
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

test('?lang=en opens the English version directly', async ({ page }) => {
  await skipIntro(page)
  await page.goto('/?lang=en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Hi, I'm Lera")
  await expect(page).toHaveTitle(/websites, AI receptionist/)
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
