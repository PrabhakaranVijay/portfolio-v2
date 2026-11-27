export type ProjectCategory =
  | "featured"
  | "live"
  | "case-studies"
  | "architecture"
  | "open-source";

export interface ProjectEntry {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  techStack: string[];
  year: string;
  liveUrl?: string;
  repoUrl?: string;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidProjectSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

/**
 * Registry prepared for future data-driven or MDX project entries.
 * Intentionally empty until project content is authored.
 */
const PROJECTS: ProjectEntry[] = [];

export function getAllProjects(category?: ProjectCategory): ProjectEntry[] {
  if (!category) return PROJECTS;
  return PROJECTS.filter((project) => project.category === category);
}

export function getProjectBySlug(slug: string): ProjectEntry | null {
  if (!isValidProjectSlug(slug)) return null;
  return PROJECTS.find((project) => project.slug === slug) ?? null;
}
