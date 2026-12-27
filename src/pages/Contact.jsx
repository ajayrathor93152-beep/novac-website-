import EnquiryForm from '../components/EnquiryForm'
import { Awaiting, HeroLines } from '../components/ui'
import { company } from '../data/company'
import { usePageTitle } from '../hooks/usePageTitle'

const rows = [
  ['Phone', company.phone, company.phoneHref],
  ['WhatsApp', company.phone, company.whatsapp],
  ['Email', company.email, `mailto:${company.email}`],
]

export default function Contact() {
  usePageTitle('Contact us')
  return (
    <>
      <section className="grid pt-22 lg:min-h-svh lg:grid-cols-2">
        <div className="relative flex flex-col justify-between gap-16 overflow-hidden bg-navy-950 px-[clamp(1.25rem,4vw,4rem)] py-16 text-white lg:py-20">
          <img src="/images/towers.webp" alt="" className="hero-photo absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="relative">
            <h1 className="display text-[clamp(2.8rem,6vw,6rem)]"><HeroLines lines={['Contact us']} /></h1>
            <p className="t-lead mt-6 max-w-md text-steel-200">Call, message or write. If you have drawings or a site address, mention them and we will start from there.</p>
          </div>
          <dl className="relative">
            {rows.map(([label, value, href]) => (
              <div key={label} className="border-t border-white/25 py-5">
                <dt className="text-steel-300">{label}</dt>
                <dd><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="text-2xl font-bold transition-colors hover:text-signal-soft lg:text-3xl">{value}</a></dd>
              </div>
            ))}
            <div className="border-t border-white/25 py-5">
              <dt className="text-steel-300">Office</dt>
              <dd><span className="text-2xl font-bold lg:text-3xl">{company.officeAddress ?? company.base}</span>
                {!company.officeAddress && <div className="mt-3"><Awaiting dark>Placeholder: street address to be supplied by NOVAC</Awaiting></div>}</dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-16 lg:py-20">
          <h2 className="display text-[clamp(1.9rem,3vw,2.9rem)]">Send an enquiry</h2>
          <p className="mb-10 mt-4 text-lg text-steel-600">Fill this in and it opens as a ready-written message in your email app or WhatsApp.</p>
          <EnquiryForm />
        </div>
      </section>
    </>
  )
}
