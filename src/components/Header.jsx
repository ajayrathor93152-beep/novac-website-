import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'

// Pages that open on a dark full-width photograph.
const overDark = ['/', '/civil-engineering', '/electrical-engineering', '/data-center']
const linkCls = ({ isActive }) => `border-b-2 py-2 font-medium transition-colors hover:border-signal ${isActive ? 'border-signal' : 'border-transparent'}`

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [drop, setDrop] = useState(false)
  const dropRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setDrop(false)
      setMenu((open) => { if (open) toggleRef.current?.focus(); return false })
    }
    const onDown = (e) => { if (!dropRef.current?.contains(e.target)) setDrop(false) }
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => wide.matches && setMenu(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    wide.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      wide.removeEventListener('change', onWide)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menu])

  const light = menu || (overDark.includes(pathname) && !scrolled)
  const inService = services.some((s) => s.path === pathname)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${menu ? 'bg-navy-950 text-white' : light ? 'text-white' : 'border-b border-steel-200 bg-white text-navy-900'}`}>
      <div className={`shell flex items-center justify-between transition-[height] duration-500 ${scrolled ? 'h-18' : 'h-22'}`}>
        <Link to="/" aria-label="NOVAC Engineering, home" className="relative z-10 shrink-0">
          <img src={light ? '/brand/novac-logo-light.png' : '/brand/novac-logo.png'} alt="NOVAC" width="644" height="149" className="h-8 w-auto lg:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          <NavLink to="/" end className={linkCls}>Home</NavLink>
          <NavLink to="/about-us" className={linkCls}>About us</NavLink>
          <div ref={dropRef} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(false) }}>
            <button type="button" aria-expanded={drop} aria-controls="services-menu" onClick={() => setDrop(true)} className={`flex items-center gap-1.5 border-b-2 py-2 font-medium hover:border-signal ${inService ? 'border-signal' : 'border-transparent'}`}>
              Services <ChevronDown size={16} aria-hidden className={`transition-transform duration-300 ${drop ? 'rotate-180' : ''}`} />
            </button>
            <div id="services-menu" className={`absolute left-1/2 top-full w-[38rem] -translate-x-1/2 pt-4 transition-all duration-300 ${drop ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'}`}>
              <div className="grid grid-cols-2 bg-white text-navy-900 shadow-2xl shadow-navy-950/25">
                {services.map((s) => (
                  <Link key={s.id} to={s.path} onClick={() => setDrop(false)} className="group p-6 transition-colors hover:bg-navy-900 hover:text-white focus-visible:bg-navy-900 focus-visible:text-white">
                    <span className="block text-lg font-semibold">{s.name}</span>
                    <span className="mt-1 block text-sm leading-snug text-steel-600 group-hover:text-steel-300 group-focus-visible:text-steel-300">{s.short}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <NavLink to="/projects" className={linkCls}>Projects</NavLink>
          <NavLink to="/contact-us" className={linkCls}>Contact us</NavLink>
        </nav>

        <a href={company.phoneHref} className="hidden items-center gap-2.5 bg-signal px-5 py-3 font-semibold text-navy-950 transition-colors hover:bg-signal-soft xl:flex">
          <Phone size={17} aria-hidden /> {company.phone}
        </a>

        <button ref={toggleRef} type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} className="relative z-10 -mr-2.5 grid size-12 place-items-center lg:hidden">
          {menu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menu && (
        <div id="mobile-menu" className="page-enter h-[calc(100dvh-4.5rem)] overflow-y-auto bg-navy-950 lg:hidden">
          <nav aria-label="Mobile" className="shell flex min-h-full flex-col pb-10 pt-6" onClick={(e) => e.target.closest('a') && setMenu(false)}>
            {[['/', 'Home'], ['/about-us', 'About us']].map(([to, label]) => <MobileLink key={to} to={to}>{label}</MobileLink>)}
            <div className="border-b border-white/15 py-4">
              <p className="mb-2 text-steel-300">Services</p>
              {services.map((s) => <NavLink key={s.id} to={s.path} className={({ isActive }) => `block py-2 text-2xl font-semibold ${isActive ? 'text-signal' : ''}`}>{s.name}</NavLink>)}
            </div>
            <MobileLink to="/projects">Projects</MobileLink>
            <MobileLink to="/contact-us">Contact us</MobileLink>
            <div className="mt-auto grid gap-3 pt-8">
              <a href={company.phoneHref} className="flex min-h-14 items-center justify-center gap-3 bg-signal font-semibold text-navy-950"><Phone size={18} aria-hidden /> {company.phone}</a>
              <a href={`mailto:${company.email}`} className="py-2 text-center text-steel-300">{company.email}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

function MobileLink({ to, children }) {
  return <NavLink to={to} end className={({ isActive }) => `border-b border-white/15 py-4 text-2xl font-semibold ${isActive ? 'text-signal' : ''}`}>{children}</NavLink>
}
