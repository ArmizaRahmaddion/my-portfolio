import { useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Organizations } from './components/Organizations'
import { Projects } from './components/Projects'
import { Proof } from './components/Proof'
import { Skills } from './components/Skills'
import { content, type Lang } from './content'
import { readingSpot, restoreSpot, useSmoothScroll } from './lib/motion'

function initialLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'id'
  } catch {
    return 'id'
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = content[lang]
  const spot = useRef<ReturnType<typeof readingSpot> | null>(null)
  useSmoothScroll()

  const changeLang = (next: Lang) => {
    if (next === lang) return
    spot.current = readingSpot()
    setLang(next)
  }

  useEffect(() => {
    if (spot.current) restoreSpot(spot.current)
    spot.current = null
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // Penyimpanan diblokir browser, pilihan bahasa cukup berlaku untuk kunjungan ini
    }
  }, [lang])

  return (
    <>
      <Nav t={t} lang={lang} onLang={changeLang} />
      {/* key: teks yang dipecah GSAP harus dipasang ulang saat bahasa berganti */}
      <main key={lang}>
        <Hero t={t} />
        <About t={t} />
        <Projects t={t} />
        <Experience t={t} />
        <Organizations t={t} />
        <Skills t={t} />
        <Proof t={t} />
        <Contact t={t} />
      </main>
    </>
  )
}
