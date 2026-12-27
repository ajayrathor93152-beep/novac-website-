import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import BuildingSection from '../components/BuildingSection'
import EnquiryForm from '../components/EnquiryForm'
import { ClientLogos } from '../components/shared'
import { Awaiting, Button, CountUp, HeroLines, Photo, Rise, TextLink } from '../components/ui'
import { company, stats, testimonials } from '../data/company'
import { projects } from '../data/projects'
import { services } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Featured />
      <Why />
      <Expertise />
      <Clients />
      <Enquiry />
    </>
  )
}

function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-navy-950 text-white">
      <img src="/images/site-slab.webp" alt="Engineers in high-visibility vests crossing a large reinforced slab under construction" fetchPriority="high" className="hero-photo absolute inset-0 h-full w-full object-cover object-[42%_100%] lg:object-[50%_88%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-navy-950/35 lg:via-navy-950/15" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-navy-950/90 via-navy-950/55 to-transparent lg:block" />
      <div className="shell relative pb-12 pt-36 lg:pb-16">
        <h1 className="display t-hero max-w-[16ch] lg:max-w-none">
          <HeroLines lines={['We build the structure,', 'and everything', 'running inside it.']} />
        </h1>
        <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:items-end">
          <p className="t-lead max-w-xl text-steel-200">Civil, electrical, HVAC and data centre engineering from one New Delhi company, on projects across India.</p>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Button to="/#services" onClick={(e) => { e.preventDefault(); document.getElementById('services').scrollIntoView() }}>Explore Our Services</Button>
            <Button to="/contact-us" variant="outlineLight" arrow={false}>Contact Us</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="shell section-y">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Rise className="lg:col-span-7">
          <h2 className="display t-section">Complex projects, handled by one team since {company.founded}.</h2>
          <p className="t-lead mt-8 max-w-2xl text-steel-600">NOVAC Engineering is a professionally managed company based in New Delhi. We work in infrastructure, architecture, data centre projects, EPC and MEP, and we have delivered challenging jobs in very different locations across India.</p>
          <TextLink to="/about-us" className="mt-9">About NOVAC</TextLink>
        </Rise>
        <Photo src="/images/survey.webp" alt="Two surveyors with a tripod level on a construction site" className="aspect-[5/4] lg:col-span-5" />
      </div>
      <dl className="mt-20 grid border-t-2 border-navy-900 sm:grid-cols-[1.6fr_1fr_1fr]">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end border-b border-steel-200 py-8 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0">
            <dt className="mt-3 text-steel-600">{s.label}</dt>
            <dd className="display text-[clamp(3.5rem,7vw,7rem)]"><CountUp value={s.value} suffix={s.suffix} /></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Services() {
  const [open, setOpen] = useState('civil')
  return (
    <section id="services" className="bg-navy-950 text-white">
      <div className="shell grid gap-6 pb-14 pt-24 lg:grid-cols-2 lg:items-end lg:pt-32">
        <h2 className="display t-section">Four disciplines that have to fit together</h2>
        <p className="t-lead max-w-lg text-steel-300 lg:justify-self-end">Each trade depends on the one before it. We keep all four under the same roof.</p>
      </div>
      <div className="flex flex-col lg:h-[min(78vh,760px)] lg:flex-row">
        {services.map((s) => {
          const on = open === s.id
          return (
            <Link key={s.id} to={s.path} onMouseEnter={() => setOpen(s.id)} onFocus={() => setOpen(s.id)}
              className={`group relative flex h-[21rem] items-end overflow-hidden outline-offset-[-6px] transition-[flex-grow] duration-700 ease-out-quint lg:h-auto lg:min-w-0 lg:basis-0 ${on ? 'lg:grow-[2.6]' : 'lg:grow'}`}>
              <img src={s.image} alt={s.alt} loading="lazy" style={{ objectPosition: s.position }} className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${on ? '' : 'lg:brightness-75 lg:saturate-[.35]'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-transparent" />
              <div className="relative w-full p-6 lg:p-9">
                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-2xl font-bold leading-tight lg:text-[1.75rem]">{s.name}</h3>
                  <ArrowUpRight size={30} aria-hidden className={`shrink-0 text-signal transition-opacity duration-500 ${on ? '' : 'lg:opacity-0'}`} />
                </div>
                <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-quint ${on ? '' : 'lg:grid-rows-[0fr] lg:opacity-0'} grid-rows-[1fr]`}>
                  <p className="overflow-hidden text-steel-200 lg:w-[26rem]"><span className="block pt-3">{s.short}</span></p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

const featured = ['steel-frame', 'datahall-blue', 'pumps', 'chiller-units'].map((id) => projects.find((p) => p.id === id))
const slots = [
  ['lg:col-span-8', 'aspect-[16/10] lg:aspect-[2/1]'],
  ['lg:col-span-4 lg:mt-32', 'aspect-[4/5]'],
  ['lg:col-span-4 lg:-mt-24', 'aspect-[4/5]'],
  ['lg:col-span-8 lg:mt-4', 'aspect-[1152/519]'],
]

function Featured() {
  return (
    <section className="shell section-y">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="display t-section">Featured projects</h2>
        <TextLink to="/projects">See all projects</TextLink>
      </div>
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
        {featured.map((p, i) => (
          <Link key={p.id} to={`/projects?open=${p.id}`} className={`group ${slots[i][0]}`}>
            <div className="overflow-hidden">
              <Photo src={p.image} alt={p.caption} className={`${slots[i][1]} transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]`} />
            </div>
            <h3 className="mt-5 flex items-center gap-2 text-2xl font-bold">{p.title}<ArrowUpRight size={22} aria-hidden className="text-signal-ink opacity-0 transition-opacity group-hover:opacity-100" /></h3>
            <p className="mt-1 text-steel-600">{p.caption}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

const reasons = [
  ['One company across four disciplines', 'Civil, electrical, HVAC and data centre work are planned together, so the slab already has the openings the ducts and cables need.'],
  ['Engineering through to construction', 'As an EPC contractor we can take a project from engineering, through procurement, to the finished build.'],
  ['Experience across India', 'We have proven ability on complex and challenging projects in different types of locations across India.'],
  [`In business since ${company.founded}`, 'A professionally managed company, founded to contribute its best to the construction industry.'],
]

function Why() {
  return (
    <section className="bg-steel-100">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[24rem] lg:min-h-0">
          <div className="lg:sticky lg:top-0 lg:h-svh"><img src="/images/cranes.webp" alt="Tower cranes above a building frame" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></div>
        </div>
        <div className="px-[clamp(1.25rem,5vw,6rem)] py-20 lg:py-36">
          <h2 className="display t-section">Why choose NOVAC</h2>
          <ul className="mt-12">
            {reasons.map(([title, text]) => (
              <Rise as="li" key={title} className="border-t border-navy-900/20 py-9">
                <h3 className="text-2xl font-bold leading-snug lg:text-3xl">{title}</h3>
                <p className="mt-3 max-w-xl text-lg text-steel-600">{text}</p>
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Expertise() {
  const [active, setActive] = useState('civil')
  const current = services.find((s) => s.id === active)
  return (
    <section className="overflow-hidden bg-navy-900 text-white">
      <div className="shell section-y">
        <h2 className="display t-section max-w-4xl">Cut a building in half and you can see what we do</h2>
        <div role="group" aria-label="Highlight a discipline in the drawing" className="mt-12 grid grid-cols-2 border-t border-white/20 lg:grid-cols-4">
          {services.map((s) => (
            <button key={s.id} type="button" aria-pressed={active === s.id} onClick={() => setActive(s.id)} onMouseEnter={() => setActive(s.id)}
              className={`-mt-px border-t-4 py-5 pr-4 text-left text-lg font-semibold transition-colors duration-300 lg:text-xl ${active === s.id ? 'border-signal text-white' : 'border-transparent text-steel-300 hover:text-white'}`}>
              {s.name}
            </button>
          ))}
        </div>
        <BuildingSection active={active} onSelect={setActive} className="mt-10 w-full" />
        <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p aria-live="polite" className="t-lead text-steel-200">{current.drawing}</p>
          <TextLink to={current.path} className="shrink-0 self-start">{current.name}</TextLink>
        </div>
      </div>
    </section>
  )
}

function Clients() {
  const [lead, ...rest] = testimonials
  return (
    <section className="shell section-y">
      <h2 className="display t-section mb-16">Our clients</h2>
      <ClientLogos />
      <div className="mt-24 grid gap-12 border-t border-steel-200 pt-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="display text-3xl lg:text-4xl">What customers say</h3>
          <Testimonial {...lead} large />
        </div>
        <div>{rest.map((t) => <Testimonial key={t.name} {...t} />)}</div>
      </div>
    </section>
  )
}

function Testimonial({ name, role, quote, large }) {
  return (
    <figure className={large ? 'mt-10' : 'border-b border-steel-200 py-7 first:pt-0'}>
      {quote ? <blockquote className={large ? 't-lead' : 'text-lg'}>{quote}</blockquote> : <Awaiting>Placeholder: testimonial text to be supplied by NOVAC</Awaiting>}
      <figcaption className="mt-4"><span className={`font-bold ${large ? 'text-2xl' : 'text-xl'}`}>{name}</span>{role && <span className="block text-steel-600">{role}</span>}</figcaption>
    </figure>
  )
}

function Enquiry() {
  return (
    <section className="bg-signal text-navy-950">
      <div className="shell grid gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <h2 className="display t-section">Tell us what you are building</h2>
            <p className="t-lead mt-6 max-w-md">Send the outline and we will talk through the scope with you.</p>
          </div>
          <div>
            <a href={company.phoneHref} className="display block text-[clamp(1.9rem,3.4vw,3.4rem)] underline-offset-8 hover:underline">{company.phone}</a>
            <a href={`mailto:${company.email}`} className="mt-4 inline-block text-xl font-medium underline-offset-4 hover:underline">{company.email}</a>
          </div>
        </div>
        <div className="bg-white p-6 sm:p-10"><EnquiryForm /></div>
      </div>
    </section>
  )
}
