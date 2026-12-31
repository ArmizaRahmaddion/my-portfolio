import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import type { Content, ProjectVisual as Kind } from '../content'
import { DESKTOP_MOTION, gsap, MOTION_OK, useGSAP } from '../lib/motion'
import { ProjectVisual } from './ProjectVisual'

const PANEL: Record<Kind, string> = { silanka: 'bg-sun', digipos: 'bg-lime', digiternak: 'bg-ink text-white', bikindigi: 'bg-cobalt text-white', bumil: 'bg-white', asclepius: 'bg-lime', nusa: 'bg-coral' }

/** Merek yang memang ditulis dengan huruf kecil */
const OWN_CASE: Kind[] = ['digipos', 'digiternak', 'bikindigi']

export function Projects({ t }: { t: Content }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('.panel').forEach((panel) => {
          const q = gsap.utils.selector(panel)
          const st = { trigger: panel, start: 'top 85%', end: 'top 15%', scrub: true }
          if (q('.v-main').length) gsap.from(q('.v-main'), { y: 90, rotation: -5, ease: 'none', scrollTrigger: st })
          if (q('.v-side').length) gsap.from(q('.v-side'), { x: 120, rotation: 14, ease: 'none', scrollTrigger: st })
          if (q('.v-disc').length) gsap.from(q('.v-disc'), { scale: 0, stagger: 0.12, duration: 0.7, scrollTrigger: { trigger: panel, start: 'top 45%' } })
          if (q('.v-scan').length) gsap.fromTo(q('.v-scan'), { yPercent: 0, top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: { trigger: panel, start: 'top 60%', end: 'top -40%', scrub: true } })
        })
      })
      // Kartu yang tertutup kartu berikutnya sedikit mundur, seperti tumpukan map
      mm.add(DESKTOP_MOTION, () => {
        const slots = gsap.utils.toArray<HTMLElement>('.slot')
        slots.slice(0, -1).forEach((slot, i) => {
          gsap.to(slot.querySelector('.panel'), { scale: 0.93, rotation: i % 2 ? 1 : -1, ease: 'none', scrollTrigger: { trigger: slots[i + 1], start: 'top bottom', end: 'top 80px', scrub: true } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="proyek" className="on-light scroll-mt-16 bg-cream pb-24 md:pb-32">
      <div className="wrap">
        <h2 className="display pb-10 text-[clamp(48px,8vw,128px)]">{t.projects.title}</h2>
        <div className="grid gap-5">
          {t.projects.list.map((p) => (
            <div key={p.name} className="slot md:sticky md:top-20">
              <article className={`panel grid items-center gap-10 overflow-hidden rounded-[20px] p-6 sm:p-10 md:h-[calc(100svh-104px)] md:min-h-[520px] md:max-h-[820px] md:grid-cols-12 md:p-14 md:[@media(max-height:720px)]:p-9 ${PANEL[p.visual]}`}>
                <div className="flex h-full flex-col md:col-span-5">
                  <p className="text-[15px]">
                    {p.year}, {p.stack}
                  </p>
                  <div className="mt-8 md:mt-auto">
                    <h3 className={`display text-[clamp(40px,5vw,80px)] ${OWN_CASE.includes(p.visual) ? 'normal-case' : ''}`}>{p.name}</h3>
                    <p className="mt-3 text-lg font-medium">{p.kind}</p>
                    <p className="mt-4 max-w-[34rem] text-[17px] leading-7">{p.text}</p>
                    {p.note && <p className="mt-4 font-medium">{p.note}</p>}
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer" className="btn mt-7 bg-ink text-white hover:bg-[#2a3342]">
                        {p.linkLabel ?? t.projects.code}
                        <ArrowUpRight size={18} strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="md:col-span-7">
                  <ProjectVisual kind={p.visual} t={t.visuals} />
                </div>
              </article>
            </div>
          ))}
        </div>

        <h3 className="display mt-28 text-4xl md:text-5xl">{t.projects.more}</h3>
        <ul className="mt-8 border-t border-ink/15">
          {t.projects.small.map((p) => (
            <li key={p.name} className="grid gap-x-8 gap-y-2 border-b border-ink/15 py-6 md:grid-cols-12 md:items-baseline">
              <h4 className="text-xl font-medium md:col-span-4">
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline decoration-ink/30 underline-offset-4 transition-colors duration-150 hover:text-cobalt">
                    {p.name}
                    <ArrowUpRight size={18} strokeWidth={1.5} />
                  </a>
                ) : (
                  p.name
                )}
              </h4>
              <p className="leading-7 text-soft md:col-span-5">{p.text}</p>
              <p className="text-[15px] text-soft md:col-span-3 md:text-right">
                {p.stack}, {p.year}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
