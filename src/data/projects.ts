import { getCollection, type CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'projects'>;
export type PublishedProject = Project & {
  data: { detail: NonNullable<Project['data']['detail']> };
};

export function hasProjectDetail(entry: Project): entry is PublishedProject {
  return Boolean(entry.data.detail && entry.body?.trim());
}

export async function getPublishedProjects() {
  return (await getProjects()).filter(hasProjectDetail);
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => {
    const first = a.data.publishedAt?.getTime() ?? -Infinity;
    const second = b.data.publishedAt?.getTime() ?? -Infinity;
    return first === second ? a.id.localeCompare(b.id) : second - first;
  });
}

