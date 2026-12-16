import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SectionHeading } from '../components/common'
import { ArtworkGrid, ArtworkLightbox, WorkFilter } from '../components/works'
import { useTitle } from '../hooks/useTitle'
import { catFilters, copy, typeFilters, works, type CatKey, type WorkType } from '../content'

export default function Works() {
  useTitle(copy.meta.works)
  const t = copy.works
  const [sp, setSp] = useSearchParams()
  const type = typeFilters.some(f => f.key === sp.get('type')) ? sp.get('type')! : 'all'
  const cat = catFilters.some(f => f.key === sp.get('cat')) ? sp.get('cat')! : 'all'
  const upd = (k: string, val: string) => { const n = new URLSearchParams(sp); val === 'all' ? n.delete(k) : n.set(k, val); setSp(n, { replace: true }) }
  const items = useMemo(() => works.filter(w => (type === 'all' || w.type === type) && (cat === 'all' || w.categories.includes(cat as CatKey))), [type, cat])
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section className="blk" data-tone="categories">
      <SectionHeading as="h1" title={t.title} label={t.label} />
      <WorkFilter type={type} cat={cat} setType={(k: 'all' | WorkType) => upd('type', k)} setCat={(k: 'all' | CatKey) => upd('cat', k)} />
      <p className="lab count" aria-live="polite">{items.length} {items.length === 1 ? t.countOne : t.countMany}{(type !== 'all' || cat !== 'all') && <> · <button className="lnk" onClick={() => setSp({}, { replace: true })}>{t.reset}</button></>}</p>
      <div key={type + cat} className="fade"><ArtworkGrid items={items} onOpen={setOpen} /></div>
      <ArtworkLightbox items={items} id={open} setId={setOpen} />
    </section>
  )
}
