import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { clients, company } from '../data/company'
import { services } from '../data/services'
import BuildingSection from './BuildingSection'
import { Button, Rise } from './ui'

export function ClientLogos() {
  return (
    <ul className="grid grid-cols-2 items-center gap-x-10 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-16">
      {clients.map((c, i) => (
        <Rise as="li" key={c.name} delay={i * 70} className="flex justify-center lg:justify-start">
          <img src={c.logo} alt={c.name} loading="lazy" className="h-14 w-full max-w-44 object-contain lg:object-left" />
        </Rise>
      ))}
    </ul>
  )
}

/** Shows where a discipline sits in the building, and leads to the other three. */
export function InTheBuilding({ id, heading, text }) {
  const others = services.filter((s) => s.id !== id)
  return (
    <section className="overflow-hidden bg-navy-900 text-white">
      <div className="shell section-y">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <h2 className="display t-section">{heading}</h2>
          <p className="t-lead max-w-xl text-steel-300 lg:justify-self-end">{text}</p>
        </div>
        <BuildingSection active={id} className="mt-14 w-full" />
        <ul className="mt-14 grid border-t border-white/20 md:grid-cols-3">
          {others.map((s) => (
            <li key={s.id} className="border-b border-white/20 md:border-b-0 md:border-r md:last:border-r-0">
              <Link to={s.path} className="group flex items-center justify-between gap-4 py-7 text-xl font-semibold transition-colors hover:text-signal-soft md:px-6">
                {s.name}<ArrowUpRight aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ServiceCta({ id, heading }) {
  return (
    <section className="bg-signal text-navy-950">
      <div className="shell flex flex-col gap-10 py-20 lg:flex-row lg:items-center lg:justify-between lg:py-28">
        <h2 className="display t-section max-w-4xl">{heading}</h2>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Button to={`/contact-us?service=${id}`} variant="navy">Discuss your project</Button>
          <Button href={company.phoneHref} variant="outline" arrow={false}>Call {company.phone}</Button>
        </div>
      </div>
    </section>
  )
}
