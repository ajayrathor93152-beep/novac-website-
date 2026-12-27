import { InTheBuilding, ServiceCta } from '../components/shared'
import { HeroLines, Photo, Rise } from '../components/ui'
import { usePageTitle } from '../hooks/usePageTitle'

const path = [
  ['Incoming supply', 'Power arrives from the grid at high voltage.'],
  ['Transformer', 'It is stepped down to a level the building can use.'],
  ['Main panel', 'Breakers protect every outgoing circuit.'],
  ['Distribution', 'Risers, trays and boards carry it to each floor.'],
  ['Loads', 'Lighting, chillers, pumps and server racks.'],
]

function LineDiagram() {
  return (
    <svg viewBox="0 0 1200 190" role="img" aria-label="Single-line diagram: supply, transformer, main panel, distribution, loads" className="w-full text-navy-900">
      <g className="dwg" stroke="currentColor" strokeWidth="2.5">
        <path d="M100 150V40M70 58H130M80 80H120M100 40L84 150M100 40L116 150" />
        <circle cx="342" cy="95" r="30" /><circle cx="380" cy="95" r="30" />
        <path d="M555 40H645V150H555ZM585 40V150M615 40V150M565 60H575M595 60H605M625 60H635" />
        <path d="M840 35V155M840 55H880M840 95H880M840 135H880" />
        <circle cx="1090" cy="55" r="15" /><path d="M1080 45L1100 65M1100 45L1080 65" /><circle cx="1090" cy="95" r="15" /><path d="M1084 101V89L1090 97L1096 89V101" /><path d="M1077 120H1103V150H1077ZM1083 129H1097M1083 139H1097" />
      </g>
      <g className="dwg flow" stroke="var(--color-signal)" strokeWidth="3.5">
        <path d="M130 95H312M410 95H555M645 95H840M880 55H1075M880 95H1075M880 135H1077" />
      </g>
    </svg>
  )
}

export default function Electrical() {
  usePageTitle('Electrical Engineering')
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <img src="/images/pylons-sunset.webp" alt="Transmission towers against an orange sunset" className="hero-photo absolute inset-0 h-full w-full object-cover object-[50%_70%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/50 to-transparent" />
        <div className="shell relative flex min-h-[86svh] flex-col justify-center pb-20 pt-36">
          <h1 className="display text-[clamp(2.4rem,6.6vw,6.6rem)]"><HeroLines lines={['Electrical', 'Engineering']} /></h1>
          <p className="t-lead mt-8 max-w-lg text-steel-200">Equipment, devices and systems that bring power into a building and put it safely to work.</p>
        </div>
      </section>

      <section className="shell section-y">
        <h2 className="display t-section max-w-4xl">Follow the power</h2>
        <p className="t-lead mt-6 max-w-2xl text-steel-600">Every electrical job in a building sits somewhere on this line, between the grid connection and the switch on the wall.</p>
        <div className="mt-14 hidden md:block"><LineDiagram /></div>
        <ol className="mt-10 grid border-l-4 border-signal pl-6 md:mt-4 md:grid-cols-5 md:border-l-0 md:pl-0 md:text-center">
          {path.map(([title, text]) => (
            <li key={title} className="py-4 md:px-4"><h3 className="text-xl font-bold">{title}</h3><p className="mt-1.5 text-steel-600">{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="grid bg-navy-900 text-white lg:grid-cols-2">
        <Photo src="/images/switchroom.webp" alt="Switch room aisle between two rows of grey panels" className="aspect-square lg:aspect-auto lg:min-h-[46rem]" />
        <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-20">
          <Rise>
            <h2 className="display t-section">Panels you can read at a glance</h2>
            <p className="t-lead mt-6 text-steel-300">Clear aisles, labelled sections and tidy terminations make a switch room safer to work in and quicker to maintain.</p>
          </Rise>
          <Photo src="/images/distribution-board.webp" alt="Open distribution board with neat wiring and a row of breakers" className="mt-12 aspect-[16/9]" />
        </div>
      </section>

      <section className="shell section-y grid gap-8 lg:grid-cols-12 lg:items-center">
        <Photo src="/images/electrician.webp" alt="Electrician in a yellow helmet and gloves working on a wall-mounted unit" className="aspect-[4/3] lg:order-2 lg:col-span-7" />
        <Rise className="lg:col-span-5 lg:pr-8">
          <h2 className="display t-section">Part of a full MEP package</h2>
          <p className="t-lead mt-6 text-steel-600">Electrical work rarely stands alone. Chillers, pumps and data halls all depend on it, so we plan the loads with the teams who install the equipment.</p>
        </Rise>
      </section>

      <InTheBuilding id="electrical" heading="From the pole to the last light fitting" text="One continuous route through the building, shared with the structure, the ducts and the racks." />
      <ServiceCta id="electrical" heading="Need power planned for a new building?" />
    </>
  )
}
