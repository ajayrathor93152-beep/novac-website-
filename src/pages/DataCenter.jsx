import { InTheBuilding, ServiceCta } from '../components/shared'
import { HeroLines, Photo, Rise } from '../components/ui'
import { usePageTitle } from '../hooks/usePageTitle'

const systems = [
  ['Power supply', 'Main supply with redundant or backup components, so one failure does not stop the room.'],
  ['Environmental control', 'Air conditioning sized for the racks, along with fire suppression.'],
  ['Data connections', 'Structured cabling on trays, overhead or beneath a raised floor.'],
  ['Security', 'Controlled access and devices that protect the equipment inside.'],
]

/** Plan view: racks face each other over cold aisles and exhaust into hot ones. */
function HallPlan() {
  const rows = [90, 190, 330, 430]
  return (
    <svg viewBox="0 0 900 540" role="img" aria-label="Plan of a data hall with four rack rows, cold aisles in blue and a hot aisle in orange" className="w-full text-white">
      <rect x="150" y="138" width="600" height="52" fill="#2f7fe0" opacity=".28" /><rect x="150" y="378" width="600" height="52" fill="#2f7fe0" opacity=".28" />
      <rect x="150" y="238" width="600" height="92" fill="var(--color-signal)" opacity=".3" />
      <g className="dwg" stroke="currentColor" strokeWidth="2">
        <path d="M30 30H870V510H30ZM30 250H50M30 310H50" />
        {rows.map((y) => <path key={y} d={`M150 ${y}H750V${y + 48}H150Z` + Array.from({ length: 11 }, (_, i) => `M${200 + i * 50} ${y}V${y + 48}`).join('')} />)}
        {[60, 200, 400].map((y) => <path key={y} d={`M800 ${y}H850V${y + 80}H800ZM800 ${y}L850 ${y + 80}M850 ${y}L800 ${y + 80}`} />)}
      </g>
      <g className="dwg flow" strokeWidth="3"><path d="M800 164H160M800 404H160" stroke="#6fb0ff" /><path d="M160 284H800" stroke="var(--color-signal-soft)" /></g>
      <g className="fill-white text-[19px] font-semibold"><text x="45" y="170">Cold aisle</text><text x="45" y="410">Cold aisle</text><text x="55" y="290">Hot aisle</text></g>
    </svg>
  )
}

export default function DataCenter() {
  usePageTitle('Data Center')
  return (
    <div className="bg-navy-950 text-white">
      <section className="relative flex min-h-svh items-center justify-center overflow-hidden text-center">
        <img src="/images/p-datahall-blue.webp" alt="Data hall with rows of racks lit in blue" className="hero-photo absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-950/55" /><div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950 to-transparent" />
        <div className="shell relative pt-20">
          <h1 className="display t-page"><HeroLines lines={['Data Center']} /></h1>
          <p className="t-lead mx-auto mt-8 max-w-2xl text-steel-200">Business continuity depends on IT operations. We build the rooms those operations depend on.</p>
        </div>
      </section>

      <section className="shell section-y">
        <h2 className="display t-section max-w-4xl">Four systems, and none of them can be an afterthought</h2>
        <div className="mt-16 grid gap-x-16 md:grid-cols-2">
          {systems.map(([title, text], i) => (
            <Rise key={title} delay={(i % 2) * 100} className="border-t border-white/25 py-10">
              <h3 className="text-3xl font-bold lg:text-4xl">{title}</h3><p className="mt-4 max-w-md text-lg text-steel-300">{text}</p>
            </Rise>
          ))}
        </div>
      </section>

      <section className="shell grid items-center gap-14 pb-[clamp(5rem,10vw,10rem)] lg:grid-cols-12">
        <div className="lg:col-span-7"><HallPlan /></div>
        <Rise className="lg:col-span-5 lg:pl-6">
          <h2 className="display t-section">Keep hot air away from cold</h2>
          <p className="t-lead mt-6 text-steel-300">In a typical hall, racks face each other across a cold aisle and push their heat into a shared hot aisle. Cooling units draw that heat off and return cold air.</p>
        </Rise>
      </section>

      <section className="grid gap-2 md:grid-cols-[1fr_1.5fr_1fr]">
        <Photo src="/images/server-aisle.webp" alt="Narrow aisle between tall racks with blue cabling" className="aspect-[4/3] md:aspect-auto md:h-[36rem]" />
        <Photo src="/images/network-rack.webp" alt="Dense network cabling with status lights" delay={100} className="aspect-[4/3] md:aspect-auto md:h-[36rem]" />
        <Photo src="/images/patch-panel.webp" alt="Blue network cables in a numbered patch panel" delay={200} className="aspect-[4/3] md:aspect-auto md:h-[36rem]" />
      </section>

      <section className="bg-white text-navy-900">
        <div className="shell section-y grid gap-10 lg:grid-cols-2">
          <h2 className="display t-section">All three trades meet in this room</h2>
          <div className="t-lead space-y-5 text-steel-600">
            <p>A data centre needs a sound building, dependable power and constant cooling, delivered together. Those are the same civil, electrical and HVAC skills we bring to every project.</p>
            <p>Our client list includes Airtel and Nxtra by Airtel.</p>
          </div>
        </div>
      </section>

      <InTheBuilding id="data" heading="A room that draws on the whole building" text="The racks are a small part of the drawing. Nearly everything around them exists to keep them running." />
      <ServiceCta id="data" heading="Planning a server room or data hall?" />
    </div>
  )
}
