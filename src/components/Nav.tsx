import { Menu, X } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import type { Content, Lang } from '../content'
import { scrollToId } from '../lib/motion'

interface Props {
  t: Content
  lang: Lang
  onLang: (lang: Lang) => void
}

export function Nav({ t, lang, onLang }: Props) {
  const [open, setOpen] = useState(false)
  const links = [
    ['#proyek', t.nav.work],
    ['#pengalaman', t.nav.experience],
    ['#keahlian', t.nav.skills],
    ['#kontak', t.nav.contact],
  ]
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(e.currentTarget.hash)
  }

  return (
    <header className="on-light fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-cream">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#beranda" onClick={go} className="font-display text-lg uppercase">
          Armiza Rahmaddion
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={go} className="text-[15px] transition-colors duration-150 hover:text-cobalt">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex rounded-[10px] bg-ink/6 p-1" role="group" aria-label="Bahasa / Language">
            {(['id', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => onLang(l)}
                className="h-8 w-10 cursor-pointer rounded-md text-sm font-medium text-soft transition-colors duration-150 hover:text-ink aria-pressed:bg-white aria-pressed:text-ink"
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" className="wrap flex flex-col border-t border-ink/10 py-4 md:hidden">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={go} className="py-3 text-lg">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
