import { Link } from 'react-router-dom'
import { company } from '../data/company'
import { services } from '../data/services'

const link = 'inline-block py-1.5 transition-colors hover:text-signal-soft'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="shell grid gap-12 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr] lg:gap-16">
        <div>
          <img src="/brand/novac-logo-light.png" alt="NOVAC" width="644" height="149" loading="lazy" className="h-11 w-auto" />
          <p className="mt-6 max-w-sm text-steel-300">Civil, electrical, HVAC and data centre engineering. Based in New Delhi, working across India since {company.founded}.</p>
        </div>
        <nav aria-label="Services">
          <h2 className="mb-3 font-semibold text-steel-300">Services</h2>
          <ul>{services.map((s) => <li key={s.id}><Link to={s.path} className={link}>{s.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="mb-3 font-semibold text-steel-300">Company</h2>
          <ul>
            {[['/', 'Home'], ['/about-us', 'About us'], ['/projects', 'Projects'], ['/contact-us', 'Contact us']].map(([to, l]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-semibold text-steel-300">Get in touch</h2>
          <ul>
            <li><a href={company.phoneHref} className={link}>{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`} className={link}>{company.email}</a></li>
            <li><a href={company.whatsapp} target="_blank" rel="noreferrer" className={link}>WhatsApp</a></li>
            <li className="py-1.5">{company.base}</li>
          </ul>
        </div>
      </div>
      <div className="shell"><p className="border-t border-white/15 py-7 text-sm text-steel-300">© {new Date().getFullYear()} {company.name}. All rights reserved.</p></div>
    </footer>
  )
}
