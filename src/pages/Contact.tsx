import { ArtWindow, MascotDecoration, SectionHeading, SocialLinks } from '../components/common'
import { ContactForm } from '../components/contact/ContactForm'
import { useTitle } from '../hooks/useTitle'
import { copy, img, site } from '../content'

export default function Contact() {
  useTitle(copy.meta.contact)
  const t = copy.contact
  return (
    <section className="blk contact" data-tone="contact"><SectionHeading as="h1" title={t.title} label={t.label} />
      <p className="body">{t.intro}</p>
      <div className="c-g">
        <div className="c-deco"><ArtWindow label={t.stickerLabel}><img src={img.contactSticker} alt={t.stickerAlt} width={1800} height={1800} loading="lazy" /></ArtWindow>
          <MascotDecoration className="m3" label={t.mascotLabel} /></div>
        <div><ContactForm />
          <div className="alt"><p className="lab">{t.altLabel}</p><SocialLinks />{site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}</div></div></div></section>
  )
}
