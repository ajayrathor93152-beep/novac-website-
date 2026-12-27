import { ClientLogos } from '../components/shared'
import { Button, HeroLines, Photo, Rise } from '../components/ui'
import { company, fields } from '../data/company'
import { usePageTitle } from '../hooks/usePageTitle'

const epc = [
  ['Engineering', 'The design is worked out first: structure, services and how they share the same space.', '/images/drawings.webp', 'Engineer marking up a construction drawing'],
  ['Procurement', 'Materials and equipment are sourced to match the design and the programme.', '/images/warehouse.webp', 'Tall racking in a warehouse'],
  ['Construction', 'The same company takes the design to site and builds it.', '/images/foundation.webp', 'Concrete being poured over reinforcement'],
]

export default function About() {
  usePageTitle('About us')
  return (
    <>
      <section className="shell pb-20 pt-40 lg:pt-52">
        <h1 className="display t-page"><HeroLines lines={['Engineers', 'since 2011']} /></h1>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Photo eager src="/images/architecture.webp" alt="Angular white contemporary building against a pale sky" className="aspect-[16/10] lg:col-span-8" />
          <div className="flex flex-col justify-end lg:col-span-4">
            <p className="t-lead">NOVAC Engineering was founded in {company.founded}, with the utmost zeal to contribute its best to the construction industry.</p>
            <p className="mt-5 text-lg text-steel-600">We are a professionally managed company based in {company.base}, with proven abilities in complex and challenging projects in different types of locations across the country.</p>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="shell section-y">
          <h2 className="display t-section max-w-3xl">Five fields we work in</h2>
          <ul className="mt-14">
            {fields.map((f) => (
              <li key={f.name} className="group grid gap-2 border-t border-white/20 py-7 transition-colors last:border-b hover:border-signal md:grid-cols-2 md:items-baseline md:gap-10 lg:py-9">
                <h3 className="display text-[clamp(1.75rem,3.6vw,3.4rem)] transition-transform duration-500 ease-out-quint group-hover:translate-x-4">{f.name}</h3>
                <p className="text-lg text-steel-300">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell section-y">
        <div className="max-w-3xl">
          <h2 className="display t-section">What EPC means for you</h2>
          <p className="t-lead mt-6 text-steel-600">Engineering, procurement and construction sit in one contract, with one company answering for the result.</p>
        </div>
        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {epc.map(([title, text, src, alt], i) => (
            <li key={title} className={['', 'md:mt-16', 'md:mt-32'][i]}>
              <Photo src={src} alt={alt} delay={i * 120} className="aspect-[4/5]" />
              <h3 className="mt-6 text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-lg text-steel-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid bg-steel-100 lg:grid-cols-[1.15fr_1fr]">
        <Photo src="/images/team.webp" alt="Site team in white and red helmets gathered around column reinforcement, seen from above" className="aspect-[4/3] lg:aspect-auto lg:min-h-[40rem]" />
        <Rise className="self-center px-[clamp(1.25rem,5vw,6rem)] py-20">
          <h2 className="display t-section">Based in New Delhi, on site across India</h2>
          <p className="t-lead mt-6 text-steel-600">Our projects range from logistics yards to data halls. Each site brings its own ground, access and climate, and we plan for them.</p>
          <Button to="/projects" variant="navy" className="mt-10">See our projects</Button>
        </Rise>
      </section>

      <section className="shell section-y">
        <h2 className="display t-section mb-16">Companies we have worked with</h2>
        <ClientLogos />
      </section>

      <section className="relative overflow-hidden bg-navy-950 text-white">
        <img src="/images/towers.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="shell relative py-28 text-center lg:py-40">
          <h2 className="display t-section mx-auto max-w-4xl">Please feel free to call us</h2>
          <a href={company.phoneHref} className="display mt-8 inline-block text-[clamp(2rem,5vw,4.5rem)] text-signal hover:text-signal-soft">{company.phone}</a>
          <div className="mt-10"><Button to="/contact-us" variant="outlineLight">Contact Us</Button></div>
        </div>
      </section>
    </>
  )
}
