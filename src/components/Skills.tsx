import { useRef } from 'react'
import type { Content } from '../content'
import { gsap, MOTION_OK, useGSAP } from '../lib/motion'

export function Skills({ t }: { t: Content }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('.skill').forEach((row) => {
          const q = gsap.utils.selector(row)
          const st = { trigger: row, start: 'top 95%', end: 'top 60%', scrub: true }
          gsap.from(q('.skill-name'), { xPercent: -18, opacity: 0, ease: 'none', scrollTrigger: st })
          gsap.from(q('.skill-items'), { x: 60, opacity: 0, ease: 'none', scrollTrigger: st })
        })
      })
    },
    { scope: root },
  )
  return (
    <section ref={root} id="keahlian" className="on-light scroll-mt-16 overflow-clip bg-lime py-24 md:py-32">
      <div className="wrap">
        <h2 className="text-xl font-medium">{t.skills.title}</h2>
        <dl className="mt-10 border-t-2 border-ink">
          {t.skills.list.map((s) => (
            <div key={s.name} className="skill grid gap-x-8 gap-y-3 border-b-2 border-ink py-7 md:grid-cols-12 md:items-center">
              <dt className="skill-name display text-[clamp(36px,5.6vw,88px)] md:col-span-7">{s.name}</dt>
              <dd className="skill-items text-lg leading-7 md:col-span-5">{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
