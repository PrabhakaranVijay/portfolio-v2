import type { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/content/blogs";
import { getAllProjects } from "@/lib/content/projects";
import { SITE_URL } from "@/lib/seo/config";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
  { path: "/projects/featured", changeFrequency: "monthly", priority: 0.8 },
  { path: "/projects/live", changeFrequency: "monthly", priority: 0.8 },
  { path: "/projects/case-studies", changeFrequency: "monthly", priority: 0.7 },
  { path: "/projects/architecture", changeFrequency: "monthly", priority: 0.7 },
  { path: "/projects/open-source", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/journey", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blogs/notes", changeFrequency: "weekly", priority: 0.7 },
  { path: "/certifications", changeFrequency: "monthly", priority: 0.7 },
  { path: "/lab", changeFrequency: "weekly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap = getAllProjects().map(
    (project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  const blogEntries: MetadataRoute.Sitemap = getAllBlogs().map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...projectEntries, ...blogEntries];
}
