import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const variants = {
  signal: 'bg-signal text-navy-950 hover:bg-signal-soft',
  navy: 'bg-navy-900 text-white hover:bg-navy-700',
  outlineLight: 'border border-white/50 text-white hover:border-white hover:bg-white hover:text-navy-900',
  outline: 'border border-navy-900/30 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white',
}

export function Button({ to, href, variant = 'signal', arrow = true, className = '', children, ...rest }) {
  const cls = `group inline-flex min-h-13 items-center justify-center gap-3 px-7 py-3.5 text-base font-semibold transition-colors duration-300 ${variants[variant]} ${className}`
  const inner = <>{children}{arrow && <ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />}</>
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}

export function TextLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2 self-start border-b-2 border-signal pb-1 font-semibold ${className}`}>
      {children}<ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  )
}

export function Rise({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useInView()
  return <Tag ref={ref} style={{ '--d': `${delay}ms` }} className={`rise ${seen ? 'is-in' : ''} ${className}`} {...rest}>{children}</Tag>
}

/** Photograph that opens on scroll. Size it with className (aspect ratio or height). */
export function Photo({ src, alt, className = '', position = '50% 50%', delay = 0, eager = false }) {
  const [ref, seen] = useInView('100000px 0px -8% 0px')
  return (
    <div ref={ref} className={className}>
      <div style={{ '--d': `${delay}ms` }} className={`shutter h-full w-full overflow-hidden ${seen ? 'is-in' : ''}`}>
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className="h-full w-full object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  )
}

export function HeroLines({ lines, start = 150 }) {
  return lines.map((line, i) => (
    <span className="hero-line" key={line}><span style={{ '--d': `${start + i * 110}ms` }}>{line}</span></span>
  ))
}

export function CountUp({ value, suffix = '' }) {
  const [ref, seen] = useInView()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(value); return }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / 1600, 1)
      setN(Math.round(value * (1 - (1 - t) ** 4)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, value])
  return (
    <span ref={ref}>
      <span className="sr-only">{value.toLocaleString('en-IN')}{suffix}</span>
      <span aria-hidden className="tabular-nums">{n.toLocaleString('en-IN')}<span className="text-signal">{suffix}</span></span>
    </span>
  )
}

/** Marks content the current NOVAC site does not provide. */
export function Awaiting({ children, dark = false }) {
  return (
    <span className={`inline-block border border-dashed px-3 py-1.5 text-sm ${dark ? 'border-white/40 text-steel-300' : 'border-steel-600/60 text-steel-600'}`}>
      {children}
    </span>
  )
}
