import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Process from './sections/Process'
import Faq from './sections/Faq'
import Brief from './sections/Brief'
import Contact from './sections/Contact'
import { LangProvider } from './i18n'

const KEY = 'khami-intro-seen'
function seen() {
  try { return sessionStorage.getItem(KEY) === '1' } catch { return false }
}

export default function App() {
  // the intro plays once per browser session
  // a deep link (#process) skips the intro and lands on its section
  const [intro, setIntro] = useState(() => !seen() && !location.hash)
  useEffect(() => {
    if (intro || !location.hash) return
    try { document.querySelector(location.hash)?.scrollIntoView() } catch { /* bad selector */ }
  }, [intro])
  const done = () => {
    try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ }
    setIntro(false)
  }
  return (
    <LangProvider>
      {intro && <Preloader onDone={done} />}
      {/* sections mount after the intro so their entrance animations are seen */}
      {!intro && <Site />}
    </LangProvider>
  )
}

/** The page itself, without the intro. Also rendered to static HTML at build time (src/entry-server.tsx). */
export function Site() {
  return (
    <main className="bg-white" style={{ overflowX: 'clip' }}>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <Faq />
      <Brief />
      <Contact />
    </main>
  )
}
