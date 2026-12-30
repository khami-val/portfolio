import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../../src/App'
import { DICT, initialLang } from '../../src/i18n'
import { buildBriefMessage, validateBrief } from '../../src/lib/brief'

/** Every key in `a` exists in `b` with the same shape, and no string is empty. */
function sameShape(a: unknown, b: unknown, path = ''): string[] {
  if (typeof a === 'string') return typeof b === 'string' && b.trim() ? [] : [path]
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length ? a.flatMap((x, i) => sameShape(x, b[i], `${path}[${i}]`)) : [path]
  return Object.keys(a as object).flatMap((k) => sameShape((a as Record<string, unknown>)[k], (b as Record<string, unknown>)?.[k], `${path}.${k}`))
}

describe('i18n', () => {
  it('EN dictionary covers every UA string', () => {
    expect(sameShape(DICT.uk, DICT.en)).toEqual([])
  })

  it('defaults to Ukrainian, honours /en/, ?lang=en and the saved choice', () => {
    localStorage.clear()
    expect(initialLang()).toBe('uk')
    localStorage.setItem('khami-lang', 'en')
    expect(initialLang()).toBe('en')
    localStorage.setItem('khami-lang', 'xx')
    expect(initialLang()).toBe('uk')
    history.replaceState(null, '', '/?lang=en')
    expect(initialLang()).toBe('en')
    localStorage.clear()
    history.replaceState(null, '', '/en/')
    expect(initialLang()).toBe('en')
    history.replaceState(null, '', '/')
  })

  it('switching to EN translates the page, sets <html lang> and is remembered', async () => {
    localStorage.clear()
    sessionStorage.setItem('khami-intro-seen', '1')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Привіт, я Лера')
    await userEvent.click(screen.getAllByRole('button', { name: 'EN' })[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hi, I'm Lera")
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toMatch(/websites and AI receptionist/)
    expect(localStorage.getItem('khami-lang')).toBe('en')
    expect(location.pathname).toBe('/en/')
    expect(screen.getByRole('button', { name: 'Send brief' })).toBeInTheDocument()
    await userEvent.click(screen.getAllByRole('button', { name: 'UA' })[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Привіт, я Лера')
    expect(location.pathname).toBe('/')
    localStorage.clear()
  })

  it('EN brief: English errors and message, picked needs survive a switch', async () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    localStorage.clear()
    sessionStorage.setItem('khami-intro-seen', '1')
    render(<App />)
    await userEvent.click(screen.getByRole('checkbox', { name: 'Сайт' }))
    await userEvent.click(screen.getAllByRole('button', { name: 'EN' })[0])
    expect(screen.getByRole('checkbox', { name: 'Website' })).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(screen.getByRole('button', { name: 'Send brief' }))
    expect(screen.getByText('Enter your name')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText(/Your name/), 'Olena')
    await userEvent.type(screen.getByLabelText(/Telegram or phone/), '@olena')
    await userEvent.click(screen.getByRole('button', { name: 'Send brief' }))
    const url = decodeURIComponent(String(open.mock.calls[0][0]))
    expect(url).toContain('Name: Olena')
    expect(url).toContain('Needs: Website')
    expect(screen.getByText('Thank you!')).toBeInTheDocument()
    history.replaceState(null, '', '/')
    localStorage.clear()
  })

  it('brief helpers stay Ukrainian by default', () => {
    expect(validateBrief({ name: '', contact: '', business: '', message: '' }).name).toBe("Вкажіть ім'я")
    expect(buildBriefMessage({ name: 'A b', contact: '@ab', business: '', message: '' }, [], 'en')).toBe('Hi! Request from khami.studio\nName: A b\nContact: @ab')
  })
})
