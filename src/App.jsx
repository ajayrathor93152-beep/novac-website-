import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Civil from './pages/Civil'
import Electrical from './pages/Electrical'
import Hvac from './pages/Hvac'
import DataCenter from './pages/DataCenter'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Addresses used by the old site, kept working so existing links survive.
const legacy = {
  '/index.html': '/', '/about-us.html': '/about-us', '/civil-engineering.html': '/civil-engineering', '/civil-engineering-2.html': '/civil-engineering',
  '/electrical-engineering.html': '/electrical-engineering', '/electrical-engineering-2.html': '/electrical-engineering', '/hvac.html': '/hvac',
  '/data-center.html': '/data-center', '/data-center-.html': '/data-center', '/gallery.html': '/projects', '/clients.html': '/about-us', '/contact-us.html': '/contact-us',
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return (
    <>
      <a href="#main" className="fixed left-4 top-0 z-[60] -translate-y-full bg-signal px-5 py-3 font-semibold text-navy-950 focus:translate-y-4">Skip to content</a>
      <Header key={pathname} />
      <main id="main" key={`m${pathname}`} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/civil-engineering" element={<Civil />} />
          <Route path="/electrical-engineering" element={<Electrical />} />
          <Route path="/hvac" element={<Hvac />} />
          <Route path="/data-center" element={<DataCenter />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact-us" element={<Contact />} />
          {Object.entries(legacy).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
