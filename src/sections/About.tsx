import FadeIn from '../components/FadeIn'
import RevealHeading from '../components/RevealHeading'
import AnimatedText from '../components/AnimatedText'
import { ContactButton } from '../components/Buttons'
import { useLang } from '../i18n'

export default function About() {
  const { t } = useLang()
  return (
    <section id="about" className="relative hidden flex-col md:flex items-center justify-center overflow-hidden px-5 py-28 sm:px-8 sm:py-36 md:px-10 md:py-44">
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <RevealHeading key={t.about.heading} text={t.about.heading} className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }} />
          <AnimatedText
            key={t.about.text}
            text={t.about.text}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#0C0C0C]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>
        <ContactButton />
      </div>
    </section>
  )
}
