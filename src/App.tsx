import { useEffect, useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { SiteFrame } from './components/layout'
import Home from './pages/Home'
import Works from './pages/Works'
import Profile from './pages/Profile'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function IntroLoader() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const [flicker, setFlicker] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const started = performance.now()
    const duration = 1400
    let frame = 0
    const tick = () => {
      const next = Math.min(100, Math.round(((performance.now() - started) / duration) * 100))
      setProgress(next)
      if (next < 100) frame = requestAnimationFrame(tick)
      else window.setTimeout(() => { setFlicker(true); window.setTimeout(() => { setExiting(true); document.body.classList.add('intro-reveal'); window.setTimeout(() => setVisible(false), 220) }, 500) }, 80)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [])

  if (!visible) return null
  return (
    <div className={`intro-loader ${flicker ? "is-flickering" : ""} ${exiting ? "is-exiting" : ""}`} role="status" aria-live="polite" aria-label="Portfolio loading">
      <div className="intro-loader__inner">
        <div className="intro-loader__meta">
          <span>LOADING...</span>
          <span>{progress}%</span>
        </div>
        <div className="intro-loader__track" aria-hidden="true">
          <div className="intro-loader__fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="intro-loader__signature">KENZEI / CREATIVE PORTFOLIO</span>
      </div>
    </div>
  )
}

export default function App() {
  return <>
    <IntroLoader />
    <HashRouter><SiteFrame><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/works" element={<Works />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes></SiteFrame></HashRouter>
  </>
}
