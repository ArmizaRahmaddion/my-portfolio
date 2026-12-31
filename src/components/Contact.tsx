import { ArrowUp, ArrowUpRight, Download } from 'lucide-react'
import { useRef } from 'react'
import { contact, type Content } from '../content'
import { gsap, img, MOTION_OK, scrollToId, SplitText, useGSAP } from '../lib/motion'

export function Contact({ t }: { t: Content }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('.end-sun', { scale: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'bottom bottom', scrub: true } })
        gsap.from('.end-photo', { yPercent: 35, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom bottom', scrub: true } })
        SplitText.create('.end-title', {
          type: 'words,chars',
          mask: 'words',
          onSplit: (self) => gsap.from(self.chars, { yPercent: 110, duration: 0.7, stagger: 0.02, scrollTrigger: { trigger: '.end-title', start: 'top 80%' } }),
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="kontak" className="relative scroll-mt-16 overflow-hidden bg-cobalt text-white">
      <div className="wrap grid md:min-h-[calc(100svh-64px)] md:grid-cols-12 md:gap-8">
        <div className="relative z-10 flex flex-col justify-center pt-24 md:col-span-7 md:py-24">
          <h2 className="end-title display text-[clamp(52px,8vw,128px)]">{t.end.title}</h2>
          <p className="mt-6 max-w-[30rem] text-xl leading-8">{t.end.text}</p>
          <a href={`mailto:${contact.email}`} className="mt-10 w-fit break-all text-[clamp(19px,2.2vw,32px)] font-medium underline decoration-2 underline-offset-8 transition-colors duration-150 hover:text-lime">
            {contact.email}
          </a>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5">
            {t.end.places.map((p) => (
              <div key={p.label}>
                <dt className="text-[15px]">{p.label}</dt>
                <dd className="mt-1 text-lg font-medium">{p.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={t.cv.file} download className="btn bg-white text-ink hover:bg-cream">
              {t.cv.label}
              <Download size={18} strokeWidth={1.5} />
            </a>
            {[
              ['Instagram bikindigi', contact.bikindigi],
              ['LinkedIn', contact.linkedin],
              ['GitHub', contact.github],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="btn bg-ink text-white hover:bg-[#2a3342]">
                {label}
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
        <div className="relative mt-12 flex min-h-[380px] items-end justify-center md:col-span-5 md:mt-0">
          <div className="end-sun absolute bottom-[-12%] aspect-square w-[min(92vw,520px)] rounded-full bg-sun" />
          <img src={img('jas')} alt={t.end.photoAlt} width={352} height={474} loading="lazy" className="end-photo relative w-[min(76vw,380px)] [mask-image:linear-gradient(#000_78%,transparent)]" />
        </div>
      </div>
      <footer className="relative z-10 bg-ink">
        <div className="wrap flex h-16 items-center justify-between text-[15px]">
          <span>Armiza Rahmaddion, 2026</span>
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('#beranda')
            }}
            className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-lime"
          >
            {t.end.top}
            <ArrowUp size={18} strokeWidth={1.5} />
          </a>
        </div>
      </footer>
    </section>
  )
}
