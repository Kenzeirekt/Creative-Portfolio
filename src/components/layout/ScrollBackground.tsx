import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * One continuous, fixed background layer (the .bgfx element) whose colour follows the scroll position.
 * Sections opt in with data-tone="hero|categories|selected|profile|contact"; the palette itself lives in CSS (:root --tone-*).
 * Anchors (section centres) are measured only on load/resize/route change. On scroll a single rAF-throttled handler
 * blends the two anchors around the viewport centre and writes three CSS variables — no React state, no re-renders.
 */
type RGB = [number, number, number]
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const deepen = (c: RGB, k = 1.35): RGB => c.map(v => Math.max(0, Math.min(255, 255 - (255 - v) * k))) as RGB
const rgb = (c: RGB, a = 1) => `rgba(${c.map(Math.round).join(',')},${a})`
const ease = (t: number) => t * t * (3 - 2 * t)
const hex = (h: string): RGB => { const s = h.trim().replace('#', ''); const n = parseInt(s.length === 3 ? s.replace(/./g, '$&$&') : s, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }

export function ScrollBackground() {
  const { pathname } = useLocation()
  useEffect(() => {
    const root = document.documentElement, css = getComputedStyle(root)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let anchors: { y: number; c: RGB }[] = [], raf = 0
    const set = (tone: RGB, a: RGB, b: RGB) => {
      root.style.setProperty('--tone', rgb(tone)); root.style.setProperty('--glow-a', rgb(deepen(a), 0.55)); root.style.setProperty('--glow-b', rgb(deepen(b), 0.5))
    }
    const measure = () => {
      anchors = [...document.querySelectorAll<HTMLElement>('[data-tone]')].map(el => {
        const r = el.getBoundingClientRect(), v = css.getPropertyValue(`--tone-${el.dataset.tone}`)
        return { y: r.top + scrollY + r.height / 2, c: v ? hex(v) : ([233, 228, 255] as RGB) }
      }).sort((p, q) => p.y - q.y)
    }
    const paint = () => {
      raf = 0
      if (!anchors.length) return
      if (reduce) return set(anchors[0].c, anchors[0].c, anchors[0].c)
      const y = scrollY + innerHeight / 2
      let i = anchors.findIndex(a => a.y > y)
      if (i === -1) i = anchors.length
      const prev = anchors[Math.max(0, i - 1)], next = anchors[Math.min(anchors.length - 1, i)]
      const t = prev === next ? 0 : ease(Math.min(1, Math.max(0, (y - prev.y) / (next.y - prev.y))))
      set(mix(prev.c, next.c, t), next.c, prev.c)
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint) }
    const remeasure = () => { measure(); queue() }
    remeasure()
    if (!reduce) addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', remeasure)
    const ro = new ResizeObserver(remeasure); ro.observe(document.body)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', queue); removeEventListener('resize', remeasure); ro.disconnect() }
  }, [pathname])
  return <div className="bgfx" aria-hidden="true" />
}
