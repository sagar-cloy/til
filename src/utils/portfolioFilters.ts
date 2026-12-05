import type { ProjectItem } from '../data/portfolio';

export type ProjectFilterOption = 'All' | 'Python' | 'Java' | 'Web & Git';

export const PROJECT_FILTERS: ProjectFilterOption[] = [
  'All',
  'Python',
  'Java',
  'Web & Git',
];

export function filterProjects(
  projects: readonly ProjectItem[],
  activeFilter: ProjectFilterOption
): ProjectItem[] {
  if (activeFilter === 'All') {
    return [...projects];
  }

  if (activeFilter === 'Web & Git') {
    return projects.filter((project) => project.category === 'Web & UI');
  }

  return projects.filter((project) =>
    project.technologies.some(
      (tech) => tech.toLowerCase() === activeFilter.toLowerCase()
    )
  );
}

export function getFilterCount(
  projects: readonly ProjectItem[],
  filter: ProjectFilterOption
): number {
  return filterProjects(projects, filter).length;
}
