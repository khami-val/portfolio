import { DICT, type Lang } from '../i18n'

export type BriefFields = { name: string; contact: string; business: string; message: string }
export type BriefErrors = Partial<Record<keyof BriefFields, string>>

/** Required: a name (2+ chars) and a way to reply (4+ chars). */
export function validateBrief(f: BriefFields, lang: Lang = 'uk'): BriefErrors {
  const t = DICT[lang].brief
  const err: BriefErrors = {}
  if (f.name.trim().length < 2) err.name = t.errName
  if (f.contact.trim().length < 4) err.contact = t.errContact
  return err
}

/** Plain-text message sent to Telegram / email, in the visitor's language. Empty optional fields are left out. */
export function buildBriefMessage(f: BriefFields, needs: string[], lang: Lang = 'uk'): string {
  const m = DICT[lang].brief.msg
  return [
    m.hello,
    `${m.name}: ${f.name.trim()}`,
    `${m.contact}: ${f.contact.trim()}`,
    f.business.trim() && `${m.business}: ${f.business.trim()}`,
    needs.length > 0 && `${m.needs}: ${needs.join(', ')}`,
    f.message.trim() && `${m.task}: ${f.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function telegramLink(base: string, text: string): string {
  return `${base}?text=${encodeURIComponent(text)}`
}
