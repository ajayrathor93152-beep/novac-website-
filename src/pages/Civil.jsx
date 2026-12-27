import { InTheBuilding, ServiceCta } from '../components/shared'
import { HeroLines, Photo, Rise } from '../components/ui'
import { usePageTitle } from '../hooks/usePageTitle'

const scope = [
  ['On the surface', ['Yards', 'Roads', 'Pavements', 'Site development']],
  ['Below ground', ['Underground tanks', 'Culverts', 'Drains', 'Storm water drainage', 'Water supply']],
  ['Above ground', ['Warehouses', 'Compound walls', 'Security cabins']],
]

export default function Civil() {
  usePageTitle('Civil Engineering')
  return (
    <>
      <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-navy-950 text-white">
        <img src="/images/site-crew.webp" alt="Site crew in orange workwear fixing reinforcement, seen from above" className="hero-photo absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/50" />
        <div className="shell relative pb-14 pt-40 lg:pb-20">
          <h1 className="display t-page"><HeroLines lines={['Civil', 'Engineering']} /></h1>
          <p className="t-lead mt-8 max-w-2xl text-steel-200">Construction and development for logistics centres, and all the civil and infrastructure work that goes with them.</p>
        </div>
      </section>

      <section className="shell section-y">
        <h2 className="display t-section max-w-4xl">From the drain under the road to the roof over the warehouse</h2>
        <div className="mt-16 grid gap-14 lg:grid-cols-3 lg:gap-10">
          {scope.map(([group, items], i) => (
            <Rise key={group} delay={i * 100}>
              <h3 className="border-b-4 border-signal pb-4 text-xl font-semibold text-steel-600">{group}</h3>
              <ul>{items.map((x) => <li key={x} className="border-b border-steel-200 py-4 text-2xl font-bold lg:text-[1.7rem]">{x}</li>)}</ul>
            </Rise>
          ))}
        </div>
      </section>

      <section className="grid gap-2 md:grid-cols-12">
        <Photo src="/images/earthworks.webp" alt="Excavators and trucks on terraced earthworks, seen from the air" className="aspect-[4/3] md:col-span-7 md:aspect-auto md:h-[38rem]" />
        <Photo src="/images/concrete-pour.webp" alt="Two workers raking fresh concrete over reinforcement" delay={120} position="60% 50%" className="aspect-[4/3] md:col-span-5 md:aspect-auto md:h-[38rem]" />
      </section>

      <section className="bg-steel-100">
        <div className="shell section-y grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <h2 className="display t-section">Built for logistics</h2>
            <p className="t-lead mt-6 text-steel-600">A logistics centre is more than its shed. Trucks need yards and pavements that hold, water needs somewhere to go, and the site needs walls, gates and cabins to run securely.</p>
            <p className="mt-5 text-lg text-steel-600">We take on the whole site, including the mild steel structures shown in our project gallery.</p>
          </Rise>
          <Photo src="/images/p-steel-erection.webp" alt="Cranes and boom lifts erecting a steel portal frame" className="aspect-[16/10] lg:col-span-7" />
        </div>
      </section>

      <InTheBuilding id="civil" heading="The part everything else stands on" text="Openings, sleeves and plinths for cables, pipes and plant are decided at this stage. Having the other trades in the same company helps." />
      <ServiceCta id="civil" heading="Planning a yard, a warehouse or a road?" />
    </>
  )
}
