import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArtWindow, BarcodeMark, MascotDecoration, PerspectiveGrid, SectionHeading } from '../components/common'
import { ZoomWindow, type Geo } from '../components/hero/ZoomWindow'
import { useTitle } from '../hooks/useTitle'
import { profilePreview, categories, copy, events, img, site, works } from '../content'

export default function Home() {
  useTitle(copy.meta.home)
  const t = copy.home, h = copy.hero
  const ref = useRef<HTMLElement>(null), raf = useRef(0)
  const stage = useRef<HTMLDivElement>(null), charEl = useRef<HTMLImageElement>(null)
  const [geo, setGeo] = useState<Geo | null>(null)
  const [hov, setHov] = useState<string | null>(null)

  // subtle pointer parallax for the background layers (off on touch / reduced motion)
  const move = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const r = ref.current!.getBoundingClientRect()
      ref.current!.style.setProperty('--px', String((e.clientX - r.left) / r.width - 0.5))
      ref.current!.style.setProperty('--py', String((e.clientY - r.top) / r.height - 0.5))
    })
  }
  // measure the character + stage so the zoom windows can line up with the hidden layer
  const measure = useCallback(() => {
    if (!stage.current || !charEl.current) return
    const st = stage.current.getBoundingClientRect(), c = charEl.current.getBoundingClientRect()
    if (c.width > 0) setGeo({ Lc: c.left - st.left, Tc: c.top - st.top, S: c.width, W: st.width, H: st.height })
  }, [])
  useEffect(() => {
    measure(); const ro = new ResizeObserver(measure); if (stage.current) ro.observe(stage.current)
    addEventListener('resize', measure); return () => { ro.disconnect(); removeEventListener('resize', measure) }
  }, [measure])
  const featured = works.filter(w => w.featured && w.src)

  return (
    <>
      <section className="hero" ref={ref} onPointerMove={move} aria-label={h.ariaLabel}>
        <div className="hero-bg" aria-hidden="true" />
        <div className="stage" ref={stage}>
          <div className="lyr g" style={{ ['--d' as string]: 5 }}><PerspectiveGrid /></div>
          <div className="char"><img ref={charEl} src={img.hero} alt={h.charAlt} width={1800} height={1800} fetchPriority="high" onLoad={measure} /></div>
          {geo && h.windows.map(w => <ZoomWindow key={w.label} label={w.label} alt={w.alt} geo={geo} size={w.size} at={w.at} />)}
          <span className="orb o1 lyr" style={{ ['--d' as string]: 26 }} aria-hidden="true" /><span className="orb o2 lyr" style={{ ['--d' as string]: -22 }} aria-hidden="true" /><span className="orb o3 lyr" style={{ ['--d' as string]: 30 }} aria-hidden="true" />
          <span className="mk m-a" aria-hidden="true">{h.figLabel}</span><span className="mk m-b" aria-hidden="true">{h.hint}</span>
        </div>
        <div className="hero-id"><h1 className="holo">{site.name.toLowerCase()}</h1><p className="holo holo-sub">{site.titleLines.map(l => <span key={l}>{l.toLowerCase()}</span>)}</p><BarcodeMark /></div>
        <div className="hero-copy"><p>{site.intro}</p><p>{site.sub}</p></div>
      </section>

      {events.length > 0 && (
        <section className="blk"><SectionHeading title={t.events.title} label={t.events.label} />
          <ul className="events">{events.map((e, i) => <li key={i} className={e.placeholder ? 'ph-row' : ''}><span className="lab">{e.date}</span><h3>{e.title}</h3>{e.note && <p className="lab">{e.note}</p>}</li>)}</ul></section>)}

      <section className="blk"><SectionHeading title={t.categories.title} label={t.categories.label} />
        <div className="cats">{categories.map((c, i) => (
          <Link key={c.key} to={c.to} className={`cat c${i}`}>
            <div className="cat-img">{c.image ? <img src={c.image} alt="" loading="lazy" /> : <span className="lab">[image]</span>}</div>
            <h3>{String(i + 1).padStart(2, '0')} {c.title}</h3><p className="lab">{c.desc}</p></Link>))}</div></section>

      <section className="blk"><SectionHeading title={t.selected.title} label={t.selected.label} />
        <ul className="sel">{featured.map(w => (
          <li key={w.id} onPointerEnter={() => setHov(w.id)} onPointerLeave={() => setHov(null)} className={hov === w.id ? 'hv' : ''}>
            <Link to="/works"><span className="t">{w.title}</span><span className="lab">{w.categories[0]} · {w.type}{w.year ? ` · ${w.year}` : ''}</span>
              <img src={w.src} alt={w.alt} loading="lazy" width={w.w} height={w.h} /></Link></li>))}</ul>
        <Link className="pill" to="/works">{t.selected.cta}</Link></section>

      <section className="blk prev"><SectionHeading title={t.profile.title} label={t.profile.label} />
        <div className="prev-g"><ArtWindow label={t.profile.imageLabel}><img src={img.profile} alt={t.profile.imageAlt} loading="lazy" width={1600} height={1600} /></ArtWindow>
          <div><p>{profilePreview}</p><Link className="pill" to="/profile">{t.profile.cta}</Link></div></div></section>
    </>
  )
}
