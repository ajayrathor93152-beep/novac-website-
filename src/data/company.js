// Every fact here is published on https://www.novac.in/ (read December 2026).
// See CONTENT-NOTES.md for items NOVAC still needs to confirm or supply.
export const company = {
  name: 'NOVAC Engineering',
  founded: 2011,
  base: 'New Delhi, India',
  phone: '+91 73037 07121',
  phoneHref: 'tel:+917303707121',
  email: 'info@novac.in',
  whatsapp: 'https://wa.me/917303707121',
  officeAddress: null, // not published on the current site
}

export const stats = [
  { value: 2100, suffix: '+', label: 'Projects completed' },
  { value: 50, suffix: '+', label: 'Products' },
  { value: new Date().getFullYear() - company.founded, suffix: '', label: `Years in business, since ${company.founded}` },
]

export const fields = [
  { name: 'Infrastructure', text: 'Roads, storm water drainage, water supply and site development.' },
  { name: 'Architecture', text: 'The buildings themselves, planned alongside the systems they hold.' },
  { name: 'Data centre projects', text: 'Rooms where power, cooling and connectivity have to work together.' },
  { name: 'EPC', text: 'Engineering, procurement and construction under one contract.' },
  { name: 'MEP', text: 'Mechanical, electrical and plumbing services.' },
]

export const clients = [
  { name: 'York by Johnson Controls', logo: '/brand/client-1.png' },
  { name: 'AB InBev', logo: '/brand/client-2.png' },
  { name: 'Danone', logo: '/brand/client-3.png' },
  { name: 'Airtel', logo: '/brand/client-4.png' },
  { name: 'Nxtra by Airtel', logo: '/brand/client-5.png' },
]

// The current site names these four people but shows dummy text as their quotes.
// Put the real words in `quote` and the placeholder disappears.
export const testimonials = [
  { name: 'Mr. Deepak Arora', role: 'CEO, Janta News Channel', quote: null },
  { name: 'KR Mangalam School', role: null, quote: null },
  { name: 'Mr. Kapoor', role: null, quote: null },
  { name: 'Mrs. Shalini', role: null, quote: null },
]
