// Archived homepage Event / schedule section.
// Kept out of the active homepage for now; import and render this component if an events section is needed later.
import { SectionHeading } from '../components/common'
import { copy } from '../content'
import { events } from './events'

export default function ArchivedEventsSection() {
  if (!events.length) return null
  const t = copy.home.events
  return <section className="blk">
    <SectionHeading title={t.title} label={t.label} />
    <ul className="events">{events.map((e, i) => <li key={i} className={e.placeholder ? 'ph-row' : ''}>
      <span className="lab">{e.date}</span><h3>{e.title}</h3>{e.note && <p className="lab">{e.note}</p>}
    </li>)}</ul>
  </section>
}
