import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArtWindow, BarcodeMark, PerspectiveGrid, SectionHeading } from '../components/common'
import { ZoomWindow, type Geo } from '../components/hero/ZoomWindow'
import { useTitle } from '../hooks/useTitle'
import { profilePreview, categories, copy, img, site, works } from '../content'

export default function Home() {
  useTitle(copy.meta.home)
  const t = copy.home, h = copy.hero
  const ref = useRef<HTMLElement>(null), raf = useRef(0)
  const stage = useRef<HTMLDivElement>(null), charEl = useRef<HTMLImageElement>(null)
  const [geo, setGeo] = useState<Geo | null>(null)
  const [hov, setHov] = useState<string | null>(null)

  const move = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const r = ref.current!.getBoundingClientRect()
      ref.current!.style.setProperty('--px', String((e.clientX - r.left) / r.width - 0.5))
      ref.current!.style.setProperty('--py', String((e.clientY - r.top) / r.height - 0.5))
    })
  }
  const measure = useCallback(() => {
    if (!stage.current || !charEl.current) return
    const st = stage.current.getBoundingClientRect(), c = charEl.current.getBoundingClientRect()
    if (c.width > 0) setGeo({ Lc: c.left - st.left, Tc: c.top - st.top, S: c.width, W: st.width, H: st.height, mobile: matchMedia('(max-width: 900px)').matches })
  }, [])
  useEffect(() => {
    measure(); const ro = new ResizeObserver(measure); if (stage.current) ro.observe(stage.current)
    addEventListener('resize', measure); return () => { ro.disconnect(); removeEventListener('resize', measure) }
  }, [measure])
  const featured = works.filter(w => w.featured && w.src)

  return (
    <>
      <section className="hero" data-tone="hero" ref={ref} onPointerMove={move} aria-label={h.ariaLabel}>
        <Link to="/" className="hero-corner-mark" aria-label="Kenzei home">K/ <span>KENZEI</span></Link>
        <div className="hero-bg" aria-hidden="true" />
        <div className="stage" ref={stage}>
          <div className="g static-grid" style={{ ['--d' as string]: 5 }}><PerspectiveGrid /></div>
          <div className="hero-intro-ghost" aria-hidden="true"><img src={img.hero} alt="" /></div>
          <div className="char reveal-hero-art"><img ref={charEl} src={img.hero} alt={h.charAlt} width={1800} height={1800} fetchPriority="high" onLoad={measure} /></div>
          {geo && h.windows.map((w, i) => <ZoomWindow key={w.alt} label={w.label} alt={w.alt} geo={geo} size={w.size} at={w.at} mobileLayout={w.mobile} revealDelay={i * 220} />)}
          <span className="orb o1 lyr reveal-graphics" style={{ ['--d' as string]: 26 }} aria-hidden="true" /><span className="orb o2 lyr reveal-graphics" style={{ ['--d' as string]: -22 }} aria-hidden="true" /><span className="orb o3 lyr reveal-graphics" style={{ ['--d' as string]: 30 }} aria-hidden="true" />
          <span className="mk m-a reveal-graphics" aria-hidden="true">{h.figLabel}</span><span className="mk m-b reveal-graphics" aria-hidden="true">{h.hint}</span>
        </div>
        <div className="hero-id reveal-wordmark"><div className="hero-wordmark"><h1 className="holo">{site.name.toLowerCase()}</h1><span className="holo hero-period" aria-hidden="true">.</span></div><p className="hero-fullname">{site.artistName}</p><p className="holo holo-sub">{site.titleLines.map(l => <span key={l}>{l.toLowerCase()}</span>)}</p><BarcodeMark /></div>
        <div className="hero-copy reveal-wordmark"><p>{site.intro}</p><p>{site.sub}</p></div>
      </section>

      <section className="blk" data-tone="categories"><SectionHeading title={t.categories.title} label={t.categories.label} />
        <div className="cats">{categories.map((c, i) => (
          <Link key={c.key} to={c.to} className={`cat c${i}`}>
            <div className="cat-img" style={c.key === 'comics' ? { aspectRatio: '16 / 9' } : undefined}>{c.image ? <img src={c.image} alt="" loading="lazy" /> : <span className="lab">[image]</span>}</div>
            <h3>{String(i + 1).padStart(2, '0')} {c.title}</h3><p className="lab">{c.desc}</p></Link>))}</div></section>

      <section className="blk" data-tone="selected"><SectionHeading title={t.selected.title} label={t.selected.label} />
        <ul className="sel">{featured.map(w => (
          <li key={w.id} onPointerEnter={() => setHov(w.id)} onPointerLeave={() => setHov(null)} className={hov === w.id ? 'hv' : ''}>
            <Link to="/works"><span className="t">{w.title}</span><span className="lab">{w.categories[0]} · {w.type}{w.year ? ` · ${w.year}` : ''}</span>
              <img src={w.src} alt={w.alt} loading="lazy" width={w.w} height={w.h} /></Link></li>))}</ul>
        <Link className="pill" to="/works">{t.selected.cta}</Link></section>

      <section className="blk prev" data-tone="profile"><SectionHeading title={t.profile.title} label={t.profile.label} />
        <div className="prev-g"><ArtWindow label={t.profile.imageLabel}><img src={img.profile} alt={t.profile.imageAlt} loading="lazy" width={1600} height={1600} /></ArtWindow>
          <div><p>{profilePreview}</p><Link className="pill" to="/profile">{t.profile.cta}</Link></div></div></section>
    </>
  )
}
