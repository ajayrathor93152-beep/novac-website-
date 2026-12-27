import { serviceById } from '../data/services'

/*
 * The site's signature drawing: one facility cut in half, with each NOVAC
 * discipline on its own layer. `active` lights a layer; `onSelect` makes
 * the layers clickable (the adjacent buttons are the accessible control).
 */
const range = (n) => Array.from({ length: n }, (_, i) => i)

const Civil = () => (
  <>
    {/* ground, basement slab and frame */}
    <path d="M20 470H320M920 470H1180" />
    <path d="M320 470V560H920V470M320 470H920M320 340H920M320 210H920M308 198H932V210H308Z" />
    <path d="M320 210V470M520 210V560M720 210V560M920 210V470" />
    {[320, 520, 720, 920].map((x) => <path key={x} d={`M${x - 26} 578H${x + 26}V560H${x - 26}Z M${x - 12} 578V606M${x + 12} 578V606`} />)}
    {/* warehouse portal frame */}
    <path d="M960 470V352L1062 312L1164 352V470M960 352H1164M1011 332V352M1062 312V352M1113 332V352M960 352L1011 332L1062 352L1113 332L1164 352" />
    {/* road, kerb and storm drain */}
    <path d="M20 482H150M150 470V500H178V470M164 500V528H250" />
    <path d="M60 476H84M104 476H128" />
    {/* underground tank */}
    <path d="M200 516H296V586H200ZM200 540C216 532 232 548 248 540S280 532 296 540" />
  </>
)
const Electrical = () => (
  <>
    {/* incoming line and transformer */}
    <path d="M52 470V250M30 268H74M36 290H68M74 268C130 300 170 330 206 396" />
    <path d="M188 408H258V462H188ZM200 408V394M223 408V394M246 408V394M196 420V452M206 420V452M240 420V452M250 420V452M188 470V462M258 470V462" />
    {/* cable to the main panel, then riser */}
    <path d="M258 440H300V512H352" className="flow" />
    <path d="M352 488H476V552H352ZM383 488V552M414 488V552M445 488V552M362 502H373M393 502H404M424 502H435M455 502H466" />
    <path d="M414 488V452H500V232" className="flow" />
    <path d="M500 368H900M500 232H900" />
    {[570, 640, 780, 850].map((x) => <path key={x} d={`M${x} 368V378M${x - 18} 378H${x + 18}`} />)}
    <path d="M920 456H980V372H1140M1010 372V384M1062 372V384M1114 372V384" />
  </>
)
const Hvac = () => (
  <>
    {/* rooftop chillers */}
    {[560, 690].map((x) => (
      <g key={x}>
        <path d={`M${x} 190V148H${x + 110}V190ZM${x + 8} 198V190M${x + 102} 198V190M${x + 14} 160V180M${x + 26} 160V180M${x + 84} 160V180M${x + 96} 160V180`} />
        {[22, 55, 88].map((o) => <path key={o} d={`M${x + o - 13} 148V138H${x + o + 13}V148M${x + o - 8} 132H${x + o + 8}`} />)}
      </g>
    ))}
    {/* chilled water down to pumps and the air handler */}
    <path d="M800 172H884V526H840" className="flow" />
    <path d="M800 182H872V500H700" className="flow" />
    <circle cx="824" cy="526" r="15" /><path d="M816 526H832M824 518V534M808 541H840" />
    <path d="M548 484H700V546H548ZM598 484V546M650 484V546M556 494L590 536M556 536L590 494" /><circle cx="624" cy="515" r="15" />
    {/* supply ducts */}
    <path d="M560 484V400H340M572 484V412H340M340 400V412M572 400H700M572 412H700M700 400V412" />
    {[380, 440, 620, 670].map((x) => <path key={x} d={`M${x - 9} 412V420H${x + 9}V412M${x - 5} 428V436M${x + 5} 428V436`} />)}
  </>
)
const Data = () => (
  <>
    <path d="M530 326H862M530 326V340M580 326V340M630 326V340M680 326V340M730 326V340M780 326V340M830 326V340M862 326V340" />
    {range(8).map((i) => {
      const x = 540 + i * 39 + (i > 3 ? 8 : 0)
      return <path key={i} d={`M${x} 250H${x + 30}V326H${x}Z ${range(5).map((r) => `M${x + 6} ${262 + r * 13}H${x + 24}`).join('')}`} />
    })}
  </>
)
const layers = [['civil', Civil], ['electrical', Electrical], ['hvac', Hvac], ['data', Data]]

export default function BuildingSection({ active, onSelect, className = '' }) {
  return (
    <svg viewBox="0 110 1200 510" className={className} role="img" aria-label={`Cross-section of a facility with the ${serviceById[active].name} work highlighted. ${serviceById[active].drawing}`}>
      {layers.map(([id, Layer]) => (
        <g key={id} className={`dwg dwg-layer ${id === active ? 'on' : ''} ${onSelect ? 'cursor-pointer' : ''}`} pointerEvents={onSelect ? 'stroke' : 'none'} onClick={onSelect && (() => onSelect(id))}>
          <Layer />
        </g>
      ))}
      {/* active layer again on top, so it is never crossed by a quieter one */}
      {layers.filter(([id]) => id === active).map(([id, Layer]) => <g key={id} className="dwg dwg-layer on" pointerEvents="none"><Layer /></g>)}
    </svg>
  )
}
