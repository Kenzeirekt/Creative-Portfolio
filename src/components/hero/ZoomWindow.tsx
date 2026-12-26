import { useRef, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { img } from '../../content'

export interface Geo { Lc: number; Tc: number; S: number; W: number; H: number; mobile: boolean } // character box + stage size, px
const BAR = 27                      // title bar height incl. borders; figure border adds 1px at the bottom
const LEVELS = [2.4, 2.7, 3.0]      // tight bust-up crop; plus button steps further into the portrait
const MIN_W = 140, MIN_BH = 90
type Corner = 'nw' | 'ne' | 'sw' | 'se'
let zTop = 10

/**
 * A draggable, resizable window onto a HIDDEN, enlarged copy of the hero character.
 * The enlarged layer sits in the empty left area of the stage (or over the character on narrow screens, where there is no empty area)
 * and is never drawn itself: each window only reveals the part of it that lies under the window.
 */
export function ZoomWindow({ label, alt, geo, size, at, mobileLayout, revealDelay = 0 }: { label: string; alt: string; geo: Geo; size: number; at: [number, number]; mobileLayout: [number, number, number, number]; revealDelay?: number }) {
  const [lvl, setLvl] = useState(0)
  const [min, setMin] = useState(false)
  const [pos, setPos] = useState<{ fx: number; fy: number } | null>(null)
  const [dim, setDim] = useState<{ fw: number; fbh: number } | null>(null)
  const [z, setZ] = useState(10)
  const op = useRef<null | { kind: 'move' | Corner; sx: number; sy: number; x: number; y: number; w: number; bh: number }>(null)

  const K = LEVELS[lvl], E = geo.S * K
  const layout = geo.mobile ? mobileLayout : undefined
  const minWidth = layout ? Math.min(MIN_W, geo.W * 0.2) : MIN_W
  const minBodyHeight = layout ? Math.min(MIN_BH, geo.H * 0.15) : MIN_BH
  // Place the enlarged duplicate in the left side of the stage.
  // Its top edge stays near the stage top so the head is not cropped away.
  const lx = -geo.W * 0.235
  const ly = geo.H * 0.045

  const w = Math.min(Math.max(minWidth, dim ? dim.fw * geo.W : layout ? layout[2] * geo.W : Math.max(150, geo.S * size)), geo.W - 8)
  const bh = Math.min(Math.max(minBodyHeight, dim ? dim.fbh * geo.H : layout ? layout[3] * geo.H : w), geo.H - BAR - 9)
  const h = min ? BAR + 1 : BAR + 1 + bh
  const clamp = (x: number, y: number, ww = w, hh = h): [number, number] => [Math.min(Math.max(0, x), Math.max(0, geo.W - ww)), Math.min(Math.max(0, y), Math.max(0, geo.H - hh))]
  const [x, y] = pos ? clamp(pos.fx * geo.W, pos.fy * geo.H) : layout ? clamp(layout[0] * geo.W, layout[1] * geo.H) : clamp(lx + at[0] * E - w / 2, ly + at[1] * E - (bh + BAR) / 2)
  const put = (nx: number, ny: number, nw = w, nbh = bh) => {
    const [cx, cy] = clamp(nx, ny, nw, BAR + 1 + nbh)
    setPos({ fx: cx / geo.W, fy: cy / geo.H }); setDim({ fw: nw / geo.W, fbh: nbh / geo.H })
  }
  const start = (kind: 'move' | Corner) => (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId)
    op.current = { kind, sx: e.clientX, sy: e.clientY, x, y, w, bh }; setZ(++zTop)
  }
  const drag = (e: React.PointerEvent) => {
    const o = op.current; if (!o) return
    const dx = e.clientX - o.sx, dy = e.clientY - o.sy
    if (o.kind === 'move') return put(o.x + dx, o.y + dy)
    const east = o.kind.includes('e'), south = o.kind.includes('s')
    let nw = o.w, nbh = o.bh, nx = o.x, ny = o.y
    if (east) nw = Math.min(Math.max(minWidth, o.w + dx), geo.W - o.x)
    else { nw = Math.min(Math.max(minWidth, o.w - dx), o.x + o.w); nx = o.x + o.w - nw }
    if (south) nbh = Math.min(Math.max(minBodyHeight, o.bh + dy), geo.H - o.y - BAR - 1)
    else { nbh = Math.min(Math.max(minBodyHeight, o.bh - dy), o.y + o.bh); ny = o.y + o.bh - nbh }
    put(nx, ny, nw, nbh)
  }
  const end = () => { op.current = null }
  const key = (e: React.KeyboardEvent) => {
    const d = e.shiftKey ? 40 : 12, a: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }
    const v = a[e.key]; if (!v) return
    e.preventDefault(); setZ(++zTop)
    if (e.altKey) put(x, y, Math.min(Math.max(minWidth, w + v[0]), geo.W - x), Math.min(Math.max(minBodyHeight, bh + v[1]), geo.H - y - BAR - 1))
    else put(x + v[0], y + v[1])
  }

  return (
    <figure className={`win ref zw reveal-window ${min ? 'min' : ''}`} style={{ left: x, top: y, width: w, zIndex: z, ["--window-delay" as string]: `${revealDelay}ms` }}>
      <div className="win-bar" tabIndex={0} role="group" aria-label={`${label} window — drag the bar to move, drag a corner to resize; arrow keys move, Alt plus arrows resize`}
        onPointerDown={start('move')} onPointerMove={drag} onPointerUp={end} onPointerCancel={end} onKeyDown={key}>
        <span>{label}</span>
        <span className="ctl">
          <button type="button" aria-label={`Change magnification of ${label} (now ${K}×)`} disabled={min} onClick={() => setLvl((lvl + 1) % LEVELS.length)}><Plus size={11} /></button>
          <button type="button" aria-label={min ? `Restore ${label}` : `Minimise ${label}`} aria-expanded={!min} onClick={() => setMin(!min)}><Minus size={11} /></button>
        </span>
      </div>
      <div className="zwrap"><div className="zwin">
        <div className="zbody" role="img" aria-label={alt} style={{ height: bh }}>
          <div className="window-background" aria-hidden="true" style={{ width: geo.W + 120, height: geo.H + 80, left: -(x + 1) - 60, top: -(y + BAR) - 60 }} />
          <img className="window-original" src={img.hero} alt="" aria-hidden="true" style={{ width: geo.S, left: geo.Lc - (x + 1), top: geo.Tc - (y + BAR) }} />
          <img className="window-art" src={img.hero} alt="" aria-hidden="true" style={{ width: E, left: lx - (x + 1), top: ly - (y + BAR) }} />
        </div>
      </div></div>
      {!min && (['nw', 'ne', 'sw', 'se'] as Corner[]).map(c => <span key={c} className={`rz ${c}`} aria-hidden="true" onPointerDown={start(c)} onPointerMove={drag} onPointerUp={end} onPointerCancel={end} />)}
    </figure>
  )
}
