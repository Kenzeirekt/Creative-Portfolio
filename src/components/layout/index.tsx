import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { nav, site, copy } from '../../content'
import { IdentityLabel, SocialLinks } from '../common'
import { ScrollBackground } from './ScrollBackground'

function DesktopNavigation() {
  return <nav className="dnav" aria-label="Main">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}>{n.label}</NavLink>)}</nav>
}

function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [open])
  return (
    <div className="mnav">
      <button className="burger" aria-expanded={open} aria-controls="mmenu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      <div id="mmenu" className={`mmenu ${open ? 'open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}>{n.label}</NavLink>)}</nav>
        <SocialLinks />
      </div>
    </div>
  )
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('kenzei-theme') === 'dark' } catch { return false }
  })
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('kenzei-theme', theme) } catch {}
    window.dispatchEvent(new Event('resize'))
  }, [dark])
  return <button className="theme-toggle" type="button" onClick={() => setDark(v => !v)} aria-label={'Switch to ' + (dark ? 'light' : 'dark') + ' mode'} title={'Switch to ' + (dark ? 'light' : 'dark') + ' mode'}>
    {dark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
  </button>
}

export function SiteHeader() {
  return <header className="hdr reveal-navigation"><span className="hdr-spacer" aria-hidden="true" /><DesktopNavigation /><div className="hdr-actions"><SocialLinks className="hs" /><ThemeToggle /><MobileNavigation /></div></header>
}

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div><IdentityLabel /></div>
      <nav aria-label="Footer">{nav.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}</nav>
      <SocialLinks />
      <p className="lab">© {new Date().getFullYear()} {site.name}. {copy.footer.rights}</p>
    </footer>
  )
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const loc = useLocation()
  useEffect(() => { scrollTo(0, 0) }, [loc.pathname])
  return <><a className="skip" href="#main">Skip to content</a><ScrollBackground /><div className="frame" aria-hidden="true" /><SiteHeader /><main id="main" key={loc.pathname} className="page">{children}</main><SiteFooter /></>
}

