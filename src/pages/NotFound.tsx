import { Link } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export default function NotFound() {
  useTitle({ title: '404 — Page not found', description: 'The requested page could not be found. Return to the Kenzei creative portfolio homepage.' })
  return (
    <section className="blk not-found" data-tone="contact">
      <p className="lab">ERROR 404 / PAGE NOT FOUND</p>
      <h1>Looks like this page wandered off.</h1>
      <p className="body">The link may be outdated, or the page may have moved. The artwork is still where it belongs.</p>
      <Link className="pill" to="/">Return to home ↗</Link>
    </section>
  )
}
