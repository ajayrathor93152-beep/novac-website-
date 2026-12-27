import { Droplets, Thermometer, Wind } from 'lucide-react'
import { InTheBuilding, ServiceCta } from '../components/shared'
import { HeroLines, Photo, Rise } from '../components/ui'
import { usePageTitle } from '../hooks/usePageTitle'

const controls = [
  [Thermometer, 'Temperature', 'Heat is removed or added to keep people comfortable and equipment within limits.'],
  [Droplets, 'Humidity', 'Moisture is held in range, protecting finishes, stock and electronics.'],
  [Wind, 'Air purity', 'Fresh air is brought in while smoke, dust, odours and carbon dioxide are taken out.'],
]

function WaterLoop() {
  return (
    <svg viewBox="0 0 1000 400" role="img" aria-label="Chilled water loop: chiller, pump, air handling unit and room, with cold supply and warm return" className="w-full min-w-[620px] text-navy-900">
      <g className="dwg" strokeWidth="4">
        <path d="M250 150H355M405 150H560" stroke="#1f6fd1" className="flow" />
        <path d="M560 260H250" stroke="var(--color-signal)" className="flow" />
        <path d="M710 170H800" stroke="#1f6fd1" className="flow" /><path d="M800 245H710" stroke="var(--color-signal)" className="flow" />
      </g>
      <g className="dwg" stroke="currentColor" strokeWidth="2.5">
        <path d="M50 120H250V290H50ZM70 290V306M230 290V306M72 120V104H118V120M127 120V104H173V120M182 120V104H228V120M75 150H225M75 170H225" />
        <circle cx="380" cy="150" r="25" /><path d="M368 138L402 150L368 162" />
        <path d="M560 120H710V290H560ZM610 120V290M572 140L598 270M598 140L572 270" /><circle cx="660" cy="205" r="30" /><path d="M660 175V235M630 205H690" />
        <path d="M800 110H950V300H800ZM840 300V262H880V300M905 300V280" /><circle cx="860" cy="248" r="10" />
      </g>
      <g className="fill-navy-900 text-[20px] font-semibold" textAnchor="middle"><text x="150" y="345">Chiller</text><text x="380" y="215">Pump</text><text x="635" y="345">Air handling unit</text><text x="875" y="345">Room</text></g>
      <g className="fill-steel-600 text-[17px]" textAnchor="middle"><text x="480" y="130">Cold supply</text><text x="405" y="290">Warm return</text></g>
    </svg>
  )
}

export default function Hvac() {
  usePageTitle('HVAC')
  return (
    <>
      <section className="bg-steel-100 pt-22">
        <div className="grid lg:min-h-[84svh] lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col justify-between gap-12 px-[clamp(1.25rem,4vw,4rem)] py-16 lg:py-20">
            <h1 className="display text-[clamp(4.5rem,11vw,11rem)]"><HeroLines lines={['HVAC']} /></h1>
            <p className="t-lead max-w-md">Heating, ventilation and air conditioning. The goal is thermal comfort and good indoor air, held steady all year.</p>
          </div>
          <div className="min-h-80 overflow-hidden"><img src="/images/plant-room.webp" alt="Water-cooled chillers and insulated pipework in a bright plant room" className="hero-photo h-full w-full object-cover object-[75%_50%]" /></div>
        </div>
      </section>

      <section className="shell section-y">
        <h2 className="display t-section max-w-4xl">Three things a good system controls</h2>
        <div className="mt-16 grid gap-px bg-steel-200 md:grid-cols-3">
          {controls.map(([Icon, title, text]) => (
            <div key={title} className="bg-white py-8 md:px-10 md:first:pl-0">
              <Icon size={44} strokeWidth={1.4} aria-hidden className="text-signal-ink" />
              <h3 className="mt-8 text-3xl font-bold">{title}</h3>
              <p className="mt-3 text-lg text-steel-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-[clamp(5rem,10vw,10rem)]">
        <div className="grid gap-8 border-t border-steel-200 pt-16 lg:grid-cols-2 lg:items-end">
          <h2 className="display t-section">How cooling reaches the room</h2>
          <p className="t-lead max-w-xl text-steel-600 lg:justify-self-end">The chiller cools water, pumps move it, and the air handling unit uses it to cool the air you feel. The warm water then goes back to start again.</p>
        </div>
        <div tabIndex={0} role="group" aria-label="Chilled water diagram, scrolls sideways on small screens" className="-mx-5 mt-12 overflow-x-auto px-5"><WaterLoop /></div>
      </section>

      <section className="grid gap-2 lg:grid-cols-3">
        {[['rooftop-chillers', 'Air-cooled chillers seen from above', 'Chillers'], ['p-pumps', 'Yellow pipework with pumps and valves', 'Pumps and piping'], ['p-chiller-units', 'Outdoor condensing units on a roof', 'Outdoor units']].map(([img, alt, label], i) => (
          <figure key={img} className="relative">
            <Photo src={`/images/${img}.webp`} alt={alt} delay={i * 110} className="aspect-[4/3] lg:aspect-[4/5]" />
            <figcaption className="absolute bottom-0 left-0 bg-white px-6 py-4 text-xl font-bold">{label}</figcaption>
          </figure>
        ))}
      </section>

      <section className="shell section-y grid gap-14 lg:grid-cols-12 lg:items-center">
        <Photo src="/images/plant-piping.webp" alt="Stainless pipework and a blue motor in a process plant room" className="aspect-[4/3] lg:col-span-7" />
        <Rise className="lg:col-span-5">
          <h2 className="display t-section">For offices, industry and data halls</h2>
          <p className="t-lead mt-6 text-steel-600">Residential blocks, hotels, hospitals and industrial buildings all need conditioned air, each with its own load. Data halls need it every hour of the day.</p>
        </Rise>
      </section>

      <InTheBuilding id="hvac" heading="Plant on the roof, air in every room" text="Ducts and pipes take more space than any other service, so they are drawn in with the structure from the start." />
      <ServiceCta id="hvac" heading="Have a building that needs to stay cool?" />
    </>
  )
}
