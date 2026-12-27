export const services = [
  {
    id: 'civil', name: 'Civil Engineering', path: '/civil-engineering', image: '/images/rebar-columns.webp', position: '50% 50%',
    alt: 'Workers tying steel reinforcement for tall concrete columns',
    short: 'Yards, warehouses, roads, drainage and water supply for logistics centres and infrastructure.',
    drawing: 'Foundations, frame, road, drains and the underground tank.',
  },
  {
    id: 'electrical', name: 'Electrical Engineering', path: '/electrical-engineering', image: '/images/switchgear.webp', position: '30% 50%',
    alt: 'Row of red, yellow and blue electrical switchgear cabinets',
    short: 'Power brought in, stepped down, protected and distributed to every part of the building.',
    drawing: 'Transformer, main panel, cable riser, trays and lighting.',
  },
  {
    id: 'hvac', name: 'HVAC', path: '/hvac', image: '/images/plant-room.webp', position: '70% 50%',
    alt: 'Water-cooled chillers and insulated pipework in a plant room',
    short: 'Heating, ventilation and air conditioning, from chiller plant and pumps to the air in the room.',
    drawing: 'Rooftop chillers, pipework, air handling and ducts.',
  },
  {
    id: 'data', name: 'Data Center', path: '/data-center', image: '/images/p-datahall-blue.webp', position: '40% 50%',
    alt: 'Data hall with rows of racks lit in blue',
    short: 'Power, cooling, connectivity and security for the rooms that cannot go down.',
    drawing: 'Racks on a raised floor, fed by the power and cooling around them.',
  },
]
export const serviceById = Object.fromEntries(services.map((s) => [s.id, s]))
