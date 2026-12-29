import FadeIn from '../components/FadeIn'
import RevealHeading from '../components/RevealHeading'
import { useLang } from '../i18n'

/** FAQ: plain questions and answers. The same text feeds the FAQPage JSON-LD and llms.txt at build time. */
export default function Faq() {
  const { lang, t } = useLang()
  return (
    <section id="faq" className="bg-white px-5 pb-24 pt-4 sm:px-8 sm:pb-28 md:px-10 md:pb-36">
      <RevealHeading key={lang} text={t.faq.heading} className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-14" style={{ fontSize: 'clamp(2.5rem, 9vw, 128px)' }} />
      <div className="mx-auto flex max-w-3xl flex-col border-b border-[#0C0C0C]/15">
        {t.faq.items.map((f, i) => (
          <FadeIn key={f.q} delay={i * 0.05}>
            <details className="group border-t border-[#0C0C0C]/15 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium text-[#0C0C0C] [&::-webkit-details-marker]:hidden" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.3rem)' }}>
                <h3>{f.q}</h3>
                <span aria-hidden="true" className="font-mono text-xl text-[#B600A8] transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl font-light leading-relaxed text-[#0C0C0C]/70">{f.a}</p>
            </details>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
