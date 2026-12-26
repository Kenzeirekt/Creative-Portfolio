import { useEffect, useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { copy, hoverNotes, typeFilters, type Work, type WorkType } from '../../content'

export function WorkFilter({ type, setType }: { type: string; setType: (k: 'all' | WorkType) => void }) {
  return (
    <div className="filters">
      <div role="group" aria-label="Artwork type" className="fg">
        {typeFilters.map(f => <button key={f.key} aria-pressed={type === f.key} className={type === f.key ? 'on' : ''} onClick={() => setType(f.key)}>{f.label}</button>)}
      </div>
    </div>
  )
}

export function ArtworkItem({ w, onOpen, eager }: { w: Work; onOpen?: () => void; eager?: boolean }) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [noteSide, setNoteSide] = useState<'left' | 'right'>('right')
  const note = w.hoverNote ? hoverNotes[w.hoverNote] : undefined
  const hasNote = Boolean(note?.trim())
  const positionHoverNote = () => {
    if (!hasNote) return
    const trigger = triggerRef.current
    if (!trigger) return
    const spaceOnRight = window.innerWidth - trigger.getBoundingClientRect().right
    setNoteSide(spaceOnRight < 232 ? 'left' : 'right')
  }
  const meta = <figcaption><span>{w.title}</span><span>{w.type}{w.year ? ` · ${w.year}` : ''}</span></figcaption>
  if (w.placeholder || !w.src) return (
    <figure className="item ph" style={{ aspectRatio: `${w.w}/${w.h}` }}><div role="img" aria-label={w.alt}><b>{copy.works.placeholderTag}</b></div>{meta}</figure>)
  return (
    <figure className="item">
      <button ref={triggerRef} className="artwork-trigger" data-note-side={noteSide} onClick={onOpen} onPointerEnter={positionHoverNote} onFocus={positionHoverNote} aria-label={`Open ${w.title}`} style={{ aspectRatio: `${w.w}/${w.h}` }}>
        <img src={w.src} alt={w.alt} width={w.w} height={w.h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        {hasNote && <span className="artwork-hover-note" aria-hidden="true">{note}</span>}
      </button>
      {hasNote && <p className="artwork-mobile-note">{note}</p>}
      {meta}
    </figure>)
}

export function ArtworkGrid({ items, onOpen }: { items: Work[]; onOpen: (id: string) => void }) {
  if (!items.length) return <p className="empty lab">{copy.works.empty}</p>
  return <div className="mason">{items.map((w, i) => <ArtworkItem key={w.id} w={w} eager={i < 3} onOpen={() => onOpen(w.id)} />)}</div>
}

export function ArtworkLightbox({ items, id, setId }: { items: Work[]; id: string | null; setId: (id: string | null) => void }) {
  const list = items.filter(i => i.src && !i.placeholder)
  const idx = list.findIndex(i => i.id === id)
  const closeRef = useRef<HTMLButtonElement>(null)
  const go = (d: number) => setId(list[(idx + d + list.length) % list.length].id)
  useEffect(() => {
    if (idx < 0) return
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus(); document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = ''; prev?.focus?.() }
  }, [idx < 0])
  useEffect(() => {
    if (idx < 0) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setId(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  if (idx < 0) return null
  const w = list[idx]
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={w.title} onClick={() => setId(null)}>
      <button ref={closeRef} className="lb-x" aria-label="Close" onClick={() => setId(null)}><X size={18} /></button>
      {list.length > 1 && <button className="lb-n l" aria-label="Previous artwork" onClick={e => { e.stopPropagation(); go(-1) }}><ChevronLeft size={18} /></button>}
      <div className="lb-in" onClick={e => e.stopPropagation()}>
        <img src={w.src} alt={w.alt} width={w.w} height={w.h} />
        <div className="lb-meta"><h2>{w.title}</h2>
          <p>{w.type}{w.year ? ` · ${w.year}` : ''}{w.client ? ` · ${w.client}` : ''}{w.role ? ` · ${w.role}` : ''}</p>
          {w.description && <p>{w.description}</p>}{w.link && <p><a href={w.link} target="_blank" rel="noreferrer">{copy.works.viewProject}</a></p>}</div>
      </div>
      {list.length > 1 && <button className="lb-n r" aria-label="Next artwork" onClick={e => { e.stopPropagation(); go(1) }}><ChevronRight size={18} /></button>}
    </div>
  )
}
