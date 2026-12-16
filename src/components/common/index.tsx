import { useMemo, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { site, socials } from '../../content'

export function BarcodeMark({ seed = site.name }: { seed?: string }) {
  const bars = useMemo(() => {
    let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 9973
    let x = 0; return Array.from({ length: 28 }, () => { h = (h * 73 + 11) % 9973; const w = 1 + (h % 4); const r = { x, w }; x += w + 1 + (h % 2); return r })
  }, [seed])
  const total = bars[bars.length - 1].x + 4
  return <svg className="barcode" viewBox={`0 0 ${total} 18`} aria-hidden="true">{bars.map((b, i) => <rect key={i} x={b.x} y={0} width={b.w} height={18} />)}</svg>
}

export function PerspectiveGrid() {
  const d = useMemo(() => {
    const N = 26, M = 20, P = 24, out: string[] = []
    const pt = (u: number, v: number) => [u * 1000 + 26 * Math.sin(v * 5 + u * 3) * (0.4 + u * 0.6) + (u - 0.5) * 70 * v, v * 800 + 22 * Math.sin(u * 5 + v * 2)]
    for (let i = 0; i <= N; i++) out.push(Array.from({ length: P + 1 }, (_, k) => { const [x, y] = pt(i / N, k / P); return `${k ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}` }).join(''))
    for (let j = 0; j <= M; j++) out.push(Array.from({ length: P + 1 }, (_, k) => { const [x, y] = pt(k / P, j / M); return `${k ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}` }).join(''))
    return out
  }, [])
  return (
    <svg className="pgrid" viewBox="-10 -10 1020 820" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="gl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#2fb9a2" /><stop offset=".55" stopColor="#8e7fd8" /><stop offset="1" stopColor="#d79ac4" /></linearGradient></defs>
      {d.map((p, i) => <path key={i} d={p} vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

export function ArtWindow({ label, children, className = '', style, chrome }: { label?: string; children: ReactNode; className?: string; style?: React.CSSProperties; chrome?: 'ref' }) {
  return <figure className={`win ${chrome ? 'ref' : ''} ${className}`} style={style}>{chrome
    ? <div className="win-bar"><span>{label}</span><b aria-hidden="true">×</b></div>
    : <div className="win-bar"><i /><i /><i /><span>{label}</span></div>}<div className="win-body">{children}</div></figure>
}

export function MascotDecoration({ label = 'sticker slot', className = '' }: { label?: string; className?: string }) {
  return <div className={`mascot ${className}`} role="img" aria-label={`Placeholder: ${label}`}><span>[{label}]</span></div>
}

export function SectionHeading({ title, label, as: T = 'h2' }: { title: string; label?: string; as?: 'h1' | 'h2' }) {
  return <header className="sh"><T>{title}</T>{label && <p className="lab">({label})</p>}</header>
}

export function IdentityLabel() {
  return <div className="ident"><BarcodeMark /><p><strong>{site.name}</strong>{site.titleLines.map(l => <span key={l}>{l}</span>)}</p></div>
}

export function SocialLinks({ className = '' }: { className?: string }) {
  return <ul className={`social ${className}`}>{socials.map(s => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label} <ArrowUpRight size={12} aria-hidden /></a></li>)}</ul>
}

