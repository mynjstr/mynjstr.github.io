import { getCollection } from 'astro:content';

export async function orderedProjects() {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

const demoFiles: Record<string,string> = {
  codetunes: 'scripts/records.ts',
  network: 'components/previews/Network.astro',
  novamart: 'components/previews/ReturnWindow.astro',
  'chatbot-evaluation': 'components/previews/Ticket.astro',
  'customer-support': 'components/previews/Pricing.astro',
  'fragrance-ratings': 'components/previews/Ratings.astro',
};

export function demoSource(id: string) {
  const file = demoFiles[id];
  if (!file) throw new Error('Missing demo source for ' + id);
  return 'https://github.com/mynjstr/mynjstr.github.io/blob/main/src/' + file;
}
