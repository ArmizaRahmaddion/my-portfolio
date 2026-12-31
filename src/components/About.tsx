import { useRef } from 'react'
import type { Content } from '../content'
import { gsap, img, MOTION_OK, SplitText, useGSAP } from '../lib/motion'

export function About({ t }: { t: Content }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        SplitText.create('.statement', {
          type: 'words',
          onSplit: (self) =>
            gsap.from(self.words, { opacity: 0.15, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true } }),
        })
        gsap.from('.potret', { rotation: 5, y: 80, ease: 'none', scrollTrigger: { trigger: '.potret', start: 'top bottom', end: 'top 30%', scrub: true } })
        gsap.from('.potret-back', { rotation: 0, x: 0, ease: 'none', scrollTrigger: { trigger: '.potret', start: 'top 80%', end: 'top 20%', scrub: true } })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="on-light bg-cream py-24 md:py-40">
      <div className="wrap grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <h2 className="statement display text-[clamp(36px,5.2vw,80px)]">{t.about.statement}</h2>
          <p className="mt-10 max-w-[36rem] text-lg leading-8 text-soft">{t.about.body}</p>
          <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-8">
            {t.about.facts.map((f) => (
              <div key={f.label} className="flex max-w-[11rem] flex-col-reverse justify-end">
                <dt className="mt-2 text-[15px] leading-5 text-soft">{f.label}</dt>
                <dd className="font-display text-5xl tabular-nums text-cobalt">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="potret relative mx-auto w-[min(72vw,320px)] self-center md:col-span-4">
          <div className="potret-back absolute inset-0 translate-x-5 translate-y-4 rotate-6 rounded-xl bg-cobalt" />
          <img src={img('potret')} alt={t.about.photoAlt} width={405} height={720} loading="lazy" className="relative aspect-[3/4] w-full -rotate-2 rounded-xl object-cover object-top" />
          <div className="absolute -bottom-6 -left-6 size-20 rounded-full bg-lime" />
        </div>
      </div>
    </section>
  )
}
