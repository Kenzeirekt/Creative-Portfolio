import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteFrame } from './components/layout'
import Home from './pages/Home'
import Works from './pages/Works'
import Profile from './pages/Profile'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <SiteFrame>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SiteFrame>
    </BrowserRouter>
  )
}
