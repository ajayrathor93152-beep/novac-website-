import { useId, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, MessageCircle } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'

const empty = { name: '', phone: '', email: '', service: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!v.phone.trim() && !v.email.trim()) e.phone = 'Enter a phone number or an email address.'
  else if (v.phone.trim() && v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a phone number with at least 10 digits.'
  if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Enter an email address like name@company.com.'
  if (!v.message.trim()) e.message = 'Tell us a little about the project.'
  return e
}

/** No server is involved: the enquiry opens in the visitor's email app or WhatsApp. */
export default function EnquiryForm() {
  const [params] = useSearchParams()
  const preset = services.find((s) => s.id === params.get('service'))?.name ?? ''
  const [values, setValues] = useState({ ...empty, service: preset })
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState('')
  const id = useId()

  const set = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (Object.keys(errors).length) setErrors(validate({ ...values, [name]: value }))
  }

  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { form.elements[first].focus(); return }
    const text = [
      `Name: ${values.name}`,
      ...(values.phone ? [`Phone: ${values.phone}`] : []),
      ...(values.email ? [`Email: ${values.email}`] : []),
      ...(values.service ? [`Service: ${values.service}`] : []),
      '', values.message,
    ].join('\n')
    if (e.nativeEvent.submitter?.value === 'whatsapp') {
      window.open(`${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      setOpened('WhatsApp')
    } else {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Project enquiry: ${values.service || 'General'}`)}&body=${encodeURIComponent(text)}`
      setOpened('your email app')
    }
  }

  const field = (name, label, props = {}, Tag = 'input') => (
    <div className={props.wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={id + name} className="mb-2 block font-medium">{label}</label>
      <Tag id={id + name} name={name} value={values[name]} onChange={set} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${id}${name}-e` : undefined}
        className={`block w-full border bg-white ${Tag === 'textarea' ? '' : 'h-14'} px-4 py-3.5 text-base text-navy-900 transition-colors hover:border-navy-900 ${errors[name] ? 'border-red-700' : 'border-steel-600/50'}`} {...props.input}>{props.children}</Tag>
      {errors[name] && <p id={`${id}${name}-e`} className="mt-2 text-sm font-medium text-red-700">{errors[name]}</p>}
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-6 gap-y-6 text-navy-900 sm:grid-cols-2">
      {field('name', 'Name', { input: { autoComplete: 'name' } })}
      {field('phone', 'Phone', { input: { type: 'tel', autoComplete: 'tel' } })}
      {field('email', 'Email', { input: { type: 'email', autoComplete: 'email' } })}
      {field('service', 'Service', { children: <><option value="">Choose a service</option>{services.map((s) => <option key={s.id}>{s.name}</option>)}</> }, 'select')}
      {field('message', 'About the project', { wide: true, input: { rows: 4, placeholder: 'Location, type of building, timeline' } }, 'textarea')}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button type="submit" value="email" className="inline-flex min-h-13 items-center justify-center gap-3 bg-navy-900 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy-700"><Mail size={18} aria-hidden /> Send by email</button>
        <button type="submit" value="whatsapp" className="inline-flex min-h-13 items-center justify-center gap-3 border border-navy-900/40 px-7 py-3.5 font-semibold transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white"><MessageCircle size={18} aria-hidden /> Send on WhatsApp</button>
      </div>
      <p role="status" className={opened ? 'sm:col-span-2' : 'sr-only'}>{opened && `Your enquiry is ready in ${opened}. Press send there to finish. If nothing opened, call ${company.phone}.`}</p>
    </form>
  )
}
