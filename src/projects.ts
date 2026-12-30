import { getCollection } from 'astro:content';

export async function orderedProjects() {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}
