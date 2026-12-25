import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArtWindow, MascotDecoration, SectionHeading, SocialLinks } from '../components/common'
import { ArtworkItem, ArtworkLightbox } from '../components/works/index'
import { useTitle } from '../hooks/useTitle'
import { bio, copy, img, process, site, tools, works } from '../content'

export default function Profile() {
  useTitle(copy.meta.profile)
  const t = copy.profile
  const sel = works.filter(w => w.featured && w.src).slice(0, 4)
  const [open, setOpen] = useState<string | null>(null)
  return (
    <>
      <section className="blk" data-tone="profile"><SectionHeading as="h1" title={t.title} label={t.label} />
        <div className="prof-g">
          <ArtWindow label={t.imageLabel}><img src={img.profile} alt={t.imageAlt} width={1600} height={1600} /></ArtWindow>
          <div><h2 className="big profile-wordmark">{site.name}</h2><p className="profile-fullname">{site.artistName}</p><p className="lab">{site.role}</p>
            <p className="body profile-tagline">{site.tagline}</p>
            {bio.map(p => <p key={p} className="body">{p}</p>)}<SocialLinks /></div>
          <MascotDecoration className="m2" label={t.stickerLabel} /></div></section>

      <section className="blk" data-tone="profile"><SectionHeading title={t.process.title} label={t.process.label} />
        <ol className="proc">{process.map(s => <li key={s}>{s}</li>)}</ol>
        <p className="lab">{t.process.note}</p></section>

      <section className="blk two" data-tone="profile"><div><SectionHeading title={t.tools.title} label={t.tools.label} /><div className="tool-experience">{tools.map(x => <p className="body" key={x.label}><strong>{x.label}</strong> {x.items}</p>)}</div></div>
</section>

      <section className="blk" data-tone="selected"><SectionHeading title={t.selected.title} label={t.selected.label} />
        <div className="mason">{sel.map(w => <ArtworkItem key={w.id} w={w} onOpen={() => setOpen(w.id)} />)}</div>
        <Link className="pill" to="/works">{t.selected.cta}</Link>
        <ArtworkLightbox items={sel} id={open} setId={setOpen} /></section>
    </>
  )
}
