import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)
gsap.defaults({ ease: 'power3.out' })

/** Dipakai di gsap.matchMedia supaya pengguna yang mematikan animasi tetap mendapat halaman utuh */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const DESKTOP_MOTION = `${MOTION_OK} and (min-width: 768px)`

export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}.webp`

let lenis: Lenis | null = null

export function scrollToId(target: string) {
  const el = document.querySelector<HTMLElement>(target)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.4 })
  else el.scrollIntoView()
}

/** Ingat bagian yang sedang dibaca, supaya posisinya bisa dikembalikan setelah bahasa berganti */
export function readingSpot() {
  const sections = [...document.querySelectorAll<HTMLElement>('main section')]
  const index = Math.max(0, sections.findLastIndex((el) => el.getBoundingClientRect().top <= 80))
  return { index, offset: sections[index]?.getBoundingClientRect().top ?? 0 }
}

export function restoreSpot({ index, offset }: ReturnType<typeof readingSpot>) {
  ScrollTrigger.refresh()
  const el = document.querySelectorAll<HTMLElement>('main section')[index]
  if (!el) return
  const y = window.scrollY + el.getBoundingClientRect().top - offset
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(y, { immediate: true, force: true })
  } else window.scrollTo(0, y)
}

/** Lenis berjalan di ticker GSAP, jadi scroll dan ScrollTrigger selalu di frame yang sama */
export function useSmoothScroll() {
  useEffect(() => {
    void document.fonts.ready.then(() => ScrollTrigger.refresh())
    if (!window.matchMedia(MOTION_OK).matches) return

    const instance = new Lenis({ lerp: 0.1 })
    lenis = instance
    const tick = (time: number) => instance.raf(time * 1000)
    instance.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [])
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
