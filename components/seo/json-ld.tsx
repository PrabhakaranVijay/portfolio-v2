import { SITE_CONFIG, SITE_URL } from "@/lib/seo/config";
import type { BlogEntry } from "@/lib/content/blogs";
import type { ProjectEntry } from "@/lib/content/projects";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}

export function getPersonSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_CONFIG.author.name,
    url: SITE_URL,
    image: `${SITE_URL}${SITE_CONFIG.ogImage}`,
    jobTitle: SITE_CONFIG.author.jobTitle,
    description: SITE_CONFIG.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.author.education,
    },
    sameAs: [
      SITE_CONFIG.author.github,
      SITE_CONFIG.author.linkedin,
      SITE_CONFIG.author.instagram,
    ],
  };
}

export function getWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_URL,
    description: SITE_CONFIG.description,
    inLanguage: "en-US",
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
  };
}

export function getProfilePageSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/about#profile`,
    url: `${SITE_URL}/about`,
    name: `About ${SITE_CONFIG.author.name}`,
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
    },
  };
}

export function getProjectSchema(project: ProjectEntry): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}/projects/${project.slug}`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Cross-platform",
    author: {
      "@id": `${SITE_URL}/#person`,
    },
    keywords: project.techStack.join(", "),
  };
}

export function getBlogPostingSchema(post: BlogEntry): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    url: `${SITE_URL}/blogs/${post.slug}`,
    datePublished: post.publishedAt,
    author: {
      "@id": `${SITE_URL}/#person`,
    },
    keywords: post.tags.join(", "),
  };
}
