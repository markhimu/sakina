import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { Directive } from 'vue'

type Cleanup = { kill: () => void }
const store = new WeakMap<HTMLElement, Cleanup[]>()
const remember = (el: HTMLElement, c: Cleanup) => store.set(el, [...(store.get(el) ?? []), c])
const forget = (el: HTMLElement) => {
  store.get(el)?.forEach((c) => c.kill())
  store.delete(el)
}
const killTween = (t: gsap.core.Tween | gsap.core.Timeline) => ({ kill: () => { t.scrollTrigger?.kill(); t.kill() } })

export const reducedMotion = () => import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => import.meta.client && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * v-reveal                   fade + rise when scrolled into view
 * v-reveal="{ delay: .2 }"   with a delay
 * v-reveal="'clip'"          image curtain from the bottom
 * v-reveal="'scale'"         grow in from 92%
 * Children marked [data-stagger] are revealed one after another instead of the host.
 */
const reveal: Directive<HTMLElement, { delay?: number } | string | undefined> = {
  getSSRProps(binding) {
    return { 'data-reveal': typeof binding.value === 'string' ? binding.value : '' }
  },
  mounted(el, binding) {
    const kind = typeof binding.value === 'string' ? binding.value : ''
    const delay = typeof binding.value === 'object' ? binding.value?.delay ?? 0 : 0
    el.dataset.reveal = kind
    if (reducedMotion()) {
      gsap.set(el, { opacity: 1, y: 0, scale: 1, clipPath: 'none' })
      return
    }
    const kids = el.querySelectorAll<HTMLElement>('[data-stagger]')
    if (kids.length) {
      gsap.set(el, { opacity: 1, y: 0, scale: 1 })
      gsap.set(kids, { opacity: 0, y: 40 })
      const t = gsap.to(kids, {
        opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay,
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      })
      remember(el, killTween(t))
      return
    }
    const to = kind === 'clip'
      ? { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut' }
      : kind === 'scale'
        ? { opacity: 1, scale: 1, duration: 1.3, ease: 'expo.out' }
        : { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }
    const t = gsap.to(el, { ...to, delay, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
    remember(el, killTween(t))
  },
  unmounted: forget,
}

/** v-parallax="14" moves an image inside its overflow-hidden frame as the frame scrolls by. */
const parallax: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (reducedMotion()) return
    const amount = binding.value ?? 12
    const frame = el.parentElement ?? el
    gsap.set(el, { scale: 1 + Math.abs(amount) / 50 })
    const t = gsap.fromTo(el, { yPercent: -amount / 2 }, {
      yPercent: amount / 2, ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
    })
    remember(el, killTween(t))
  },
  unmounted: forget,
}

/** v-drift="-80" moves any element vertically (px) while it crosses the viewport. Decorative layers. */
const drift: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (reducedMotion()) return
    const t = gsap.fromTo(el, { y: -(binding.value ?? 60) / 2 }, {
      y: (binding.value ?? 60) / 2, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    })
    remember(el, killTween(t))
  },
  unmounted: forget,
}

/**
 * v-split          heading rises word by word from behind line masks when scrolled in
 * v-split="'now'"  plays straight away (hero)
 * Bangla is split into words, never characters, so conjuncts stay whole.
 */
const split: Directive<HTMLElement, string | undefined> = {
  getSSRProps() {
    return { 'data-split': '' }
  },
  mounted(el, binding) {
    if (reducedMotion()) {
      el.style.visibility = 'visible'
      return
    }
    const immediate = binding.value === 'now'
    document.fonts.ready.then(() => {
      if (!el.isConnected) return
      const s = SplitText.create(el, {
        type: 'lines,words',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          el.style.visibility = 'visible'
          return gsap.from(self.words, {
            yPercent: 120, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: 0.045,
            delay: immediate ? 0.25 : 0,
            scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%', once: true },
          })
        },
      })
      remember(el, { kill: () => s.revert() })
    })
  },
  unmounted: forget,
}

/** v-grow draws a bar or line in from the left. v-grow="0.3" adds a delay. v-grow:y grows top-down. */
const grow: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (reducedMotion()) return
    const vertical = binding.arg === 'y'
    const t = gsap.fromTo(el,
      vertical ? { scaleY: 0, transformOrigin: 'center top' } : { scaleX: 0, transformOrigin: 'left center' },
      {
        ...(vertical ? { scaleY: 1 } : { scaleX: 1 }), duration: 1.6, ease: 'expo.out', delay: binding.value ?? 0,
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    remember(el, killTween(t))
  },
  unmounted: forget,
}

/** v-magnetic pulls a button a few pixels toward the pointer. Desktop only. */
const magnetic: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (!finePointer() || reducedMotion()) return
    const strength = binding.value ?? 0.3
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - r.left - r.width / 2) * strength)
      yTo((e.clientY - r.top - r.height / 2) * strength)
    }
    const leave = () => { xTo(0); yTo(0) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    remember(el, { kill: () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) } })
  },
  unmounted: forget,
}

/** v-tilt gives a card a soft 3D tilt that follows the pointer. Desktop only. */
const tilt: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (!finePointer() || reducedMotion()) return
    const max = binding.value ?? 7
    gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' })
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      ry(((e.clientX - r.left) / r.width - 0.5) * max * 2)
      rx(-((e.clientY - r.top) / r.height - 0.5) * max * 2)
    }
    const leave = () => { rx(0); ry(0) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    remember(el, { kill: () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) } })
  },
  unmounted: forget,
}

/** v-draw draws an SVG path (the element itself, or every path/line inside) as it scrolls in. v-draw:scrub ties it to scroll. */
const draw: Directive<SVGElement, number | undefined> = {
  mounted(el, binding) {
    const paths = (el.tagName === 'path' ? [el] : [...el.querySelectorAll('path, line, circle, polyline')]) as SVGGeometryElement[]
    if (reducedMotion() || !paths.length) return
    paths.forEach((p) => {
      const len = p.getTotalLength()
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = `${len}`
    })
    const scrub = binding.arg === 'scrub'
    const t = gsap.to(paths, {
      strokeDashoffset: 0, duration: 2.4, ease: scrub ? 'none' : 'power2.inOut', delay: binding.value ?? 0, stagger: 0.15,
      scrollTrigger: scrub
        ? { trigger: el as unknown as Element, start: 'top 75%', end: 'bottom 60%', scrub: 0.8 }
        : { trigger: el as unknown as Element, start: 'top 90%', once: true },
    })
    remember(el as unknown as HTMLElement, killTween(t))
  },
  unmounted: (el) => forget(el as unknown as HTMLElement),
}

export default defineNuxtPlugin((nuxtApp) => {
  const app = nuxtApp.vueApp
  app.directive('reveal', reveal)
  app.directive('parallax', parallax)
  app.directive('drift', drift)
  app.directive('split', split)
  app.directive('grow', grow)
  app.directive('magnetic', magnetic)
  app.directive('tilt', tilt)
  app.directive('draw', draw)

  if (import.meta.client) {
    gsap.registerPlugin(ScrollTrigger, SplitText)
    gsap.config({ nullTargetWarn: false })
    nuxtApp.hook('page:transition:finish', () => { requestAnimationFrame(() => ScrollTrigger.refresh()) })
    nuxtApp.hook('page:finish', () => { setTimeout(() => ScrollTrigger.refresh(), 80) })
  }
})
