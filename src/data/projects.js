// Titles are the ones used in NOVAC's own project gallery. Client, location and
// value are not published, so `details` stays null until NOVAC supplies them.
export const projects = [
  { id: 'steel-frame', title: 'MS structure and shed', category: 'Steel structures', image: '/images/p-steel-frame.webp', caption: 'Mild steel portal frame over a poured slab, with the site team walking the bays.', details: null },
  { id: 'datahall-blue', title: 'Data center', category: 'Data center', image: '/images/p-datahall-blue.webp', caption: 'Data hall with perforated floor tiles and full-height racks.', details: null },
  { id: 'pumps', title: 'Pumps and piping', category: 'Pumps and piping', image: '/images/p-pumps.webp', caption: 'Pump sets, valves and flanged pipework in a plant room.', details: null },
  { id: 'chiller-units', title: 'HVAC chiller units', category: 'HVAC', image: '/images/p-chiller-units.webp', caption: 'Outdoor units with insulated pipe runs on a roof deck.', details: null },
  { id: 'steel-erection', title: 'MS structure and shed, erection', category: 'Steel structures', image: '/images/p-steel-erection.webp', caption: 'Boom lifts and a mobile crane setting columns and rafters.', details: null },
  { id: 'chiller-pipework', title: 'HVAC chiller pipework', category: 'HVAC', image: '/images/p-chiller-pipework.webp', caption: 'Air-cooled chiller with flanged headers and valves.', details: null },
  { id: 'datahall-white', title: 'Data center aisle', category: 'Data center', image: '/images/p-datahall-white.webp', caption: 'Cold aisle between two rows of enclosed racks.', details: null },
  { id: 'hvac-yard', title: 'HVAC plant yard', category: 'HVAC', image: '/images/p-hvac-yard.webp', caption: 'Chillers and supply headers in an external plant yard.', details: null },
]
export const projectCategories = ['All', ...new Set(projects.map((p) => p.category))]
