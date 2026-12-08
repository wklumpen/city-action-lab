import { getCollection } from 'astro:content';

/** Published team members in Team page order. */
export async function getTeam() {
  const members = await getCollection('team', ({ data }) => !data.draft);
  return members.sort((a, b) => a.data.order - b.data.order);
}

export function displayName(data: { name: string; credentials?: string }) {
  return data.credentials ? `${data.name}, ${data.credentials}` : data.name;
}
