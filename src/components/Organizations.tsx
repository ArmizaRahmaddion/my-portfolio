import { useRef } from 'react'
import type { Content } from '../content'
import { DESKTOP_MOTION, gsap, img, useGSAP } from '../lib/motion'

const TILT = ['-rotate-2', 'rotate-3', 'rotate-2', '-rotate-3']

export function Organizations({ t }: { t: Content }) {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      // Desktop: scroll ke bawah menggeser galeri ke samping. Ponsel: geser biasa dengan jari.
      gsap.matchMedia().add(DESKTOP_MOTION, () => {
        const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth)
        const slide = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1 },
        })
        gsap.utils.toArray<HTMLElement>('.org-photo').forEach((photo, i) => {
          gsap.from(photo, { rotation: i % 2 ? 12 : -12, y: i % 2 ? 60 : -40, ease: 'none', scrollTrigger: { trigger: photo, containerAnimation: slide, start: 'left right', end: 'left 45%', scrub: true } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="on-light overflow-hidden bg-cream md:h-svh md:min-h-[600px]">
      <div className="h-full max-md:overflow-x-auto motion-reduce:overflow-x-auto" tabIndex={0} role="region" aria-label={t.orgs.title}>
        <div ref={track} className="flex h-full w-max items-center gap-16 px-[max(clamp(20px,4vw,56px),calc((100vw-1360px)/2+56px))] py-20 md:gap-28 md:pb-10 md:pt-24">
          <div className="w-[72vw] shrink-0 md:w-[34vw]">
            <h2 className="display text-[clamp(48px,7vw,112px)]">{t.orgs.title}</h2>
            <p className="mt-6 max-w-[26rem] text-lg leading-8 text-soft">{t.orgs.intro}</p>
          </div>
          {t.orgs.list.map((org, oi) => (
            <article key={org.name} className="flex shrink-0 flex-col gap-8">
              <div className="flex items-end gap-6">
                {org.photos.map((p, pi) => (
                  <img key={p.src} src={img(p.src)} alt={p.alt} width={p.w} height={p.h} loading="lazy" className={`org-photo h-[34svh] max-h-[400px] w-auto rounded-xl md:h-[44svh] ${TILT[(oi * 2 + pi) % 4]}`} />
                ))}
              </div>
              <div className="max-w-[28rem]">
                <h3 className="display text-3xl text-cobalt">{org.name}</h3>
                <p className="mt-2 text-lg font-medium">{org.role}</p>
                <p className="mt-1 text-[15px] text-soft">{org.date}</p>
                {org.text && <p className="mt-3 max-w-[24rem] leading-6 text-soft">{org.text}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
