import { ArrowDown, Download } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Content } from '../content'
import { gsap, img, MOTION_OK, scrollToId, ScrollTrigger, SplitText, useGSAP } from '../lib/motion'
import type { PaperScene } from '../three/paperScene'

export function Hero({ t }: { t: Content }) {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useGSAP(
    () => {
      const animate = window.matchMedia(MOTION_OK).matches
      const state = { p: 0, intro: animate ? 0 : 1 }
      let scene: PaperScene | null = null
      let cancelled = false

      // three.js dimuat terpisah supaya teks hero tampil lebih dulu
      import('../three/paperScene')
        .then(({ createPaperScene }) => createPaperScene(canvas.current!, { photo: img('wisuda'), screen: img('bikindigi-depan') }))
        .then((s) => {
          if (cancelled) return s.dispose()
          scene = s
          s.setProgress(state.p)
          s.setIntro(state.intro)
          s.setActive(animate && ScrollTrigger.isInViewport(root.current!))
          if (animate) gsap.to(state, { intro: 1, duration: 1.8, ease: 'power3.out', onUpdate: () => s.setIntro(state.intro) })
        })
        .catch((error: unknown) => {
          console.warn('Animasi 3D tidak bisa dijalankan', error)
          if (!cancelled) setFailed(true)
        })

      const cleanup = () => {
        cancelled = true
        scene?.dispose()
      }
      if (!animate) return cleanup

      SplitText.create('.hero-name span', {
        type: 'chars',
        mask: 'chars',
        onSplit: (self) => gsap.from(self.chars, { yPercent: 105, duration: 0.8, stagger: 0.025, delay: 0.1 }),
      })
      gsap.from('.hero-rise', { y: 12, autoAlpha: 0, duration: 0.5, stagger: 0.06, delay: 0.5 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onToggle: (self) => scene?.setActive(self.isActive),
        },
      })
      const caption = (i: number, from: number, to?: number) => {
        tl.fromTo(`.story-${i}`, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.05 }, from)
        if (to) tl.to(`.story-${i}`, { autoAlpha: 0, y: -24, duration: 0.05 }, to)
      }
      tl.to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.1 }, 0)
      tl.to(state, { p: 1, duration: 0.68, onUpdate: () => scene?.setProgress(state.p) }, 0.06)
      caption(0, 0.13, 0.27)
      caption(1, 0.49, 0.6)
      caption(2, 0.7)
      tl.fromTo('.story-note', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.76)
      tl.to({}, { duration: 0.14 }, 0.86)

      const onMove = (e: PointerEvent) =>
        scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2)
      window.addEventListener('pointermove', onMove, { passive: true })
      return () => {
        window.removeEventListener('pointermove', onMove)
        cleanup()
      }
    },
    { scope: root },
  )

  return (
    <section ref={root} id="beranda" className="relative motion-safe:h-[420svh]">
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden bg-cobalt text-white">
        <div ref={canvas} role="img" aria-label={t.hero.photoAlt} className="absolute inset-x-0 bottom-0 top-16" />
        {failed && (
          <img src={img('wisuda')} alt={t.hero.photoAlt} width={770} height={1024} className="absolute right-[6vw] top-24 h-[42svh] w-auto rotate-3 rounded-xl md:top-1/4 md:h-[60svh]" />
        )}

        <div className="hero-copy pointer-events-none absolute inset-0 flex flex-col justify-end pb-8 md:pb-14">
          <div className="wrap">
            <h1 className="hero-name display text-[clamp(56px,min(11vw,21svh),184px)] !leading-[1.04]">
              <span className="block">Armiza</span>
              <span className="block">Rahmaddion</span>
            </h1>
            <p className="hero-rise mt-4 max-w-[30rem] text-lg leading-7 md:mt-6 md:text-xl md:leading-[30px]">{t.hero.intro}</p>
            <div className="hero-rise pointer-events-auto mt-6 flex flex-wrap gap-3 md:mt-8">
              <a
                href="#proyek"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('#proyek')
                }}
                className="btn bg-ink text-white hover:bg-[#2a3342]"
              >
                {t.hero.see}
                <ArrowDown size={18} strokeWidth={1.5} />
              </a>
              <a href={t.cv.file} download className="btn bg-white text-ink hover:bg-cream">
                {t.cv.label}
                <Download size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Kalimat pertama berada di sisi yang kosong, jauh dari kertas */}
        <div className="wrap pointer-events-none absolute inset-x-0 bottom-[12svh] hidden motion-safe:block md:bottom-auto md:top-[36svh]">
          <p className="story-0 display invisible max-w-[14ch] text-[clamp(40px,min(5.4vw,10svh),88px)]">{t.story[0]}</p>
        </div>
        <div className="wrap pointer-events-none absolute inset-x-0 top-[104px] hidden text-center motion-safe:block">
          <div className="grid justify-items-center">
            {t.story.slice(1).map((line, i) => (
              <p key={line} className={`story-${i + 1} display invisible col-start-1 row-start-1 max-w-[34ch] text-[clamp(26px,min(3.4vw,6.4svh),56px)]`}>
                {line}
              </p>
            ))}
          </div>
        </div>
        <p className="story-note wrap invisible absolute inset-x-0 bottom-6 hidden text-center text-[15px] md:text-lg motion-safe:block">{t.storyNote}</p>
      </div>
    </section>
  )
}
