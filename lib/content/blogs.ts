export type BlogCategory = "article" | "note";

export interface BlogEntry {
  slug: string;
  title: string;
  summary: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  readingTime?: string;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidBlogSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

/**
 * Registry prepared for future MDX or CMS-backed blog articles.
 * Intentionally empty until articles are authored.
 */
const BLOGS: BlogEntry[] = [];

export function getAllBlogs(category?: BlogCategory): BlogEntry[] {
  if (!category) return BLOGS;
  return BLOGS.filter((entry) => entry.category === category);
}

export function getBlogBySlug(slug: string): BlogEntry | null {
  if (!isValidBlogSlug(slug)) return null;
  return BLOGS.find((entry) => entry.slug === slug) ?? null;
}
