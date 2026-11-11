export const business = {
  name: 'Nexelle Roofers', owner: 'Frank', phone: '0491 570 006',
  phoneLink: 'tel:+61491570006', email: 'info@nexelle.example.invalid', website: 'jroof.com.au',
  whatsapp: 'https://wa.me/61491570006?text=' + encodeURIComponent('Hi Nexelle Roofers, I would like to enquire about your roof restoration services. Could you please assist me?'),
};
export const services = [
  { name: 'High-Pressure Roof Washing', short: 'Roof Washing', description: "Remove accumulated dirt, grime and surface build-up with professional roof washing suited to the roof’s condition and material." },
  { name: 'Roof Repointing', short: 'Repointing', description: 'Maintain tiled roof ridge caps with repointing work designed to help support your roof’s weather resistance.' },
  { name: 'Roof Painting', short: 'Roof Painting', description: 'Refresh your roof with a professional painting service and a finish suited to the roofing material.' },
  { name: 'Roof Tile Replacement', short: 'Tile Replacement', description: 'Replace damaged or broken tiles to help maintain the condition and functionality of your tiled roof.' },
  { name: 'Gutter Cleaning', short: 'Gutter Cleaning', description: 'Clear leaves and accumulated debris to help rainwater drain away from your property.' },
];
export const serviceOptions = [...services.map(s => s.name), 'Multiple Services', 'General roof inspection or assessment', 'Other'];
export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} | ${business.name}` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | ${business.name}` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}