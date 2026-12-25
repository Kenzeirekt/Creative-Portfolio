import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SectionHeading } from '../components/common'
import { ArtworkGrid, ArtworkLightbox, WorkFilter } from '../components/works/index'
import { useTitle } from '../hooks/useTitle'
import { copy, typeFilters, works, type WorkType } from '../content'

export default function Works() {
  useTitle(copy.meta.works)
  const t = copy.works
  const [sp, setSp] = useSearchParams()
  const type = typeFilters.some(f => f.key === sp.get('type')) ? sp.get('type')! : 'all'
  const upd = (val: string) => { const n = new URLSearchParams(sp); n.delete('cat'); val === 'all' ? n.delete('type') : n.set('type', val); setSp(n, { replace: true }) }
  const items = useMemo(() => works.filter(w => type === 'all' || w.type === type), [type])
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section className="blk" data-tone="categories">
      <SectionHeading as="h1" title={t.title} label={t.label} />
      <WorkFilter type={type} setType={(k: 'all' | WorkType) => upd(k)} />
      <p className="lab count" aria-live="polite">{items.length} {items.length === 1 ? t.countOne : t.countMany}{type !== 'all' && <> · <button className="lnk" onClick={() => setSp({}, { replace: true })}>{t.reset}</button></>}</p>
      <div key={type} className="fade"><ArtworkGrid items={items} onOpen={setOpen} /></div>
      <ArtworkLightbox items={items} id={open} setId={setOpen} />
    </section>
  )
}
