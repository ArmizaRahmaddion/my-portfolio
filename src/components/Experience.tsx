import { useRef } from 'react'
import type { Content } from '../content'
import { gsap, img, MOTION_OK, useGSAP } from '../lib/motion'

export function Experience({ t }: { t: Content }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const st = { trigger: '.jobs', start: 'top 55%', end: 'bottom 55%', scrub: true }
        gsap.from('.jobs-line', { scaleY: 0, ease: 'none', scrollTrigger: st })
        gsap.fromTo('.jobs-dot', { y: 0 }, { y: () => root.current!.querySelector<HTMLElement>('.jobs')!.offsetHeight, ease: 'none', scrollTrigger: { ...st, invalidateOnRefresh: true } })
        gsap.utils.toArray<HTMLElement>('.job').forEach((job) => {
          gsap.from(job, { x: 48, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: job, start: 'top 90%', end: 'top 58%', scrub: true } })
        })
        gsap.from('.nexus', { rotation: -7, y: 60, ease: 'none', scrollTrigger: { trigger: '.nexus', start: 'top bottom', end: 'top 25%', scrub: true } })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="pengalaman" className="scroll-mt-16 overflow-clip bg-cobalt py-24 text-white md:py-32">
      <div className="wrap grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <h2 className="display text-[clamp(48px,5.6vw,88px)]">{t.experience.title}</h2>
            <img src={img('nexus')} alt="Armiza Rahmaddion, Nexus Hub" width={675} height={1200} loading="lazy" className="nexus mt-10 hidden aspect-[4/5] w-[min(100%,280px)] rotate-3 rounded-xl object-cover object-[50%_60%] md:block" />
          </div>
        </div>
        <div className="jobs relative md:col-span-8">
          <div className="jobs-line absolute bottom-0 left-[7px] top-0 w-0.5 origin-top bg-white" />
          <div className="jobs-dot absolute -top-2 left-0 size-4 rounded-full bg-lime motion-reduce:hidden" />
          <ol className="grid gap-16 pl-10 md:gap-24 md:pl-16">
            {t.experience.list.map((job) => (
              <li key={job.role} className="job">
                <p className="text-[15px] tabular-nums">{job.date}</p>
                <h3 className="display mt-3 text-[clamp(28px,3.4vw,52px)]">{job.role}</h3>
                <p className="mt-2 text-lg font-medium">{job.place}</p>
                <ul className="mt-5 grid max-w-[40rem] gap-3 text-[17px] leading-7">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
