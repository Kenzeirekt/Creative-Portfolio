import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main style={{ minHeight: '62vh', display: 'grid', placeItems: 'center', padding: '5rem 1.5rem', textAlign: 'center' }}>
      <div>
        <p style={{ fontFamily: "'IBM Plex Mono', monospace", letterSpacing: '.12em', fontSize: '.8rem' }}>KENZEI / 404</p>
        <h1 style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', lineHeight: 1, margin: '1rem 0' }}>Lost in the canvas?</h1>
        <p style={{ maxWidth: '34rem', margin: '0 auto 2rem', lineHeight: 1.7 }}>This page doesn't exist or may have moved. Let's get you back to the artwork.</p>
        <Link to="/" style={{ display: 'inline-block', border: '1px solid currentColor', borderRadius: '999px', padding: '.8rem 1.3rem', textDecoration: 'none' }}>Back to home ↗</Link>
      </div>
    </main>
  )
}
