import FadeIn from '../components/FadeIn'
import RevealHeading from '../components/RevealHeading'
import { ContactButton } from '../components/Buttons'
import { processSteps, quality, stack } from '../data'
import { useLang } from '../i18n'

function Chips({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-[#0C0C0C]/60">{label}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((s) => (
          <li key={s} className="rounded-full border border-black/10 bg-[#F4F4F5] px-3.5 py-1.5 font-mono text-xs text-[#0C0C0C] sm:text-sm">{s}</li>
        ))}
      </ul>
    </div>
  )
}

/** How I build: four steps, the stack and the checks that run on every change. */
export default function Process() {
  const { lang, t } = useLang()
  return (
    <section id="process" className="bg-white px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <RevealHeading key={lang} text={t.process.heading} className="hero-heading mb-8 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-10" style={{ fontSize: 'clamp(2.5rem, 9vw, 128px)' }} />
      <FadeIn as="p" className="mx-auto mb-14 max-w-2xl text-center font-light leading-relaxed text-[#0C0C0C]/70 sm:mb-20" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
        {t.process.intro}
      </FadeIn>
      <ol className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s, i) => (
          <FadeIn as="li" key={s.name.uk} delay={i * 0.08} className="flex flex-col gap-3 bg-white p-6 sm:p-8">
            <span className="font-mono text-sm text-[#B600A8]">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-lg font-semibold uppercase leading-tight text-[#0C0C0C]">{s.name[lang]}</h3>
            <p className="text-sm font-light leading-relaxed text-[#0C0C0C]/70">{s.desc[lang]}</p>
          </FadeIn>
        ))}
      </ol>
      <div className="mx-auto mt-12 grid max-w-6xl gap-8 sm:mt-16 md:grid-cols-2">
        <Chips label={t.process.stackLabel} items={stack} />
        <Chips label={t.process.qualityLabel} items={quality} />
      </div>
      <FadeIn className="mx-auto mt-14 flex max-w-6xl flex-col items-center gap-6 rounded-3xl bg-[#F4F4F5] p-8 text-center sm:mt-20 md:flex-row md:justify-between md:text-left">
        <p className="max-w-xl font-medium leading-relaxed text-[#0C0C0C]">{t.process.hiring}</p>
        <ContactButton label={t.process.hiringCta} />
      </FadeIn>
    </section>
  )
}
