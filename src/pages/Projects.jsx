import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Awaiting, Button, HeroLines } from '../components/ui'
import { projectCategories, projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'

// Column spans that fill a 6-column grid for the full list; filtered lists use an even split.
const spans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-2']

export default function Projects() {
  usePageTitle('Projects')
  const [params, setParams] = useSearchParams()
  const category = projectCategories.includes(params.get('type')) ? params.get('type') : 'All'
  const shown = category === 'All' ? projects : projects.filter((p) => p.category === category)
  const index = shown.findIndex((p) => p.id === params.get('open'))

  const update = (key, value) => setParams((prev) => {
    const next = new URLSearchParams(prev)
    if (value && value !== 'All') next.set(key, value); else next.delete(key)
    return next
  }, { replace: true, preventScrollReset: true })

  return (
    <>
      <section className="shell pb-14 pt-40 lg:pt-52">
        <h1 className="display t-page"><HeroLines lines={['Projects']} /></h1>
        <p className="t-lead mt-8 max-w-2xl text-steel-600">Steel structures, data halls, chillers and pipework from the NOVAC project gallery.</p>
        <div role="group" aria-label="Filter projects by type" className="mt-12 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <button key={c} type="button" aria-pressed={c === category} onClick={() => update('type', c)}
              className={`min-h-11 border px-5 py-2 font-medium transition-colors ${c === category ? 'border-navy-900 bg-navy-900 text-white' : 'border-steel-300 hover:border-navy-900'}`}>{c}</button>
          ))}
        </div>
      </section>

      <section aria-label="Project gallery" className="shell pb-[clamp(5rem,10vw,10rem)]">
        <ul key={category} className="page-enter grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {shown.map((p, i) => (
            <li key={p.id} className={category === 'All' ? spans[i] : 'lg:col-span-3'}>
              <button type="button" onClick={() => update('open', p.id)} className="group relative block h-80 w-full overflow-hidden text-left text-white lg:h-[27rem]">
                <img src={p.image} alt={p.caption} loading={i < 3 ? 'eager' : 'lazy'} className="h-full w-full object-cover transition-transform duration-1000 ease-out-quint group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <span className="block text-2xl font-bold leading-tight">{p.title}</span>
                  {p.category.toLowerCase() !== p.title.toLowerCase() && <span className="mt-1 block text-steel-200">{p.category}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="shell flex flex-col gap-8 py-24 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="display t-section max-w-3xl">Is your project next?</h2>
          <Button to="/contact-us" className="self-start lg:self-auto">Contact Us</Button>
        </div>
      </section>

      {index >= 0 && <Lightbox items={shown} index={index} onMove={(i) => update('open', shown[(i + shown.length) % shown.length].id)} onClose={() => update('open', null)} />}
    </>
  )
}

function Lightbox({ items, index, onMove, onClose }) {
  const ref = useRef(null)
  const item = items[index]
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = '' }
  }, [])
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') onMove(index + 1)
    if (e.key === 'ArrowLeft') onMove(index - 1)
  }
  const nav = 'grid size-12 place-items-center border border-white/40 transition-colors hover:bg-white hover:text-navy-900'
  return (
    <dialog ref={ref} aria-label={item.title} onCancel={(e) => { e.preventDefault(); onClose() }} onKeyDown={onKeyDown} onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[94dvh] w-[min(1200px,94vw)] max-w-none overflow-y-auto bg-navy-950 text-white backdrop:bg-navy-950/85">
      <img src={item.image} alt={item.caption} className="max-h-[62dvh] w-full bg-black object-contain" />
      <div className="flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between lg:p-9">
        <div aria-live="polite">
          <h2 className="text-3xl font-bold leading-tight">{item.title}</h2>
          <p className="mt-2 text-lg text-steel-300">{item.caption}</p>
          <div className="mt-4">{item.details ? <p>{item.details}</p> : <Awaiting dark>Placeholder: client, location and scope to be supplied by NOVAC</Awaiting>}</div>
        </div>
        <div className="flex shrink-0 gap-2">
          {items.length > 1 && <>
            <button type="button" aria-label="Previous project" onClick={() => onMove(index - 1)} className={nav}><ChevronLeft /></button>
            <button type="button" aria-label="Next project" onClick={() => onMove(index + 1)} className={nav}><ChevronRight /></button>
          </>}
          <button type="button" aria-label="Close" onClick={onClose} className={nav}><X /></button>
        </div>
      </div>
    </dialog>
  )
}
