import { describe, expect, it } from 'vitest'
import { marquee, plans, processSteps, projects, quality, services, stack } from '../../src/data'
import { TELEGRAM } from '../../src/components/Buttons'

describe('content', () => {
  it('has the agreed prices', () => {
    expect(plans.map((p) => p.price)).toEqual(['15 000', '30 000', '4 500'])
  })
  it('every plan has at least 3 bullet points', () => {
    plans.forEach((p) => expect(p.items.length).toBeGreaterThanOrEqual(3))
  })
  it('project links are https', () => {
    projects.forEach((p) => expect(p.href).toMatch(/^https:\/\//))
  })
  it('all images have alt text', () => {
    marquee.forEach((m) => { expect(m.alt.uk.trim()).not.toBe(''); expect(m.alt.en.trim()).not.toBe('') })
    projects.forEach((p) => { expect(p.desktop).toBeTruthy(); expect(p.mobile).toBeTruthy(); expect(p.href).toContain(p.domain) })
  })
  it('services are listed', () => {
    expect(services.length).toBeGreaterThanOrEqual(4)
  })
  it('services and projects are written in both languages', () => {
    services.forEach((s) => { expect(s.name.en).toBeTruthy(); expect(s.desc.en).toBeTruthy(); expect(s.desc.en).not.toBe(s.desc.uk) })
    projects.forEach((p) => { expect(p.category.en).toBeTruthy(); expect(p.desc.en).toBeTruthy() })
  })
  it('process: 4 steps in both languages, stack and checks listed', () => {
    expect(processSteps).toHaveLength(4)
    processSteps.forEach((s) => { expect(s.name.en).toBeTruthy(); expect(s.desc.uk).toBeTruthy(); expect(s.desc.en).not.toBe(s.desc.uk) })
    expect(stack).toContain('Claude Code')
    expect(quality).toContain('Playwright')
  })
  it('Telegram points to @khami_val', () => {
    expect(TELEGRAM).toBe('https://t.me/khami_val')
  })
})
