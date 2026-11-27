import type { Metadata } from "next";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://prabhakaranvijay.dev";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "Prabhakaran Vijay",
  title: "Prabhakaran Vijay — AI/ML Engineer & Full Stack Developer",
  description:
    "AI/ML Engineer and Full Stack Developer building production AI systems, RAG pipelines, LLM infrastructure, and developer tools.",
  url: SITE_URL,
  locale: "en_US",
  ogImage: "/me1.png",
  ogImageAlt: "Prabhakaran Vijay — AI/ML Engineer & Full Stack Developer",
  author: {
    name: "Prabhakaran Vijay",
    jobTitle: "AI/ML Engineer & Full Stack Developer",
    location: "Bangalore, India",
    education: "Alliance University",
    github: "https://github.com/PrabhakaranVijay",
    linkedin: "https://www.linkedin.com/in/prabhakaran-vijay",
    instagram: "https://www.instagram.com/prabhakaran_vijay",
  },
} as const;

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [
        {
          url: SITE_CONFIG.ogImage,
          alt: SITE_CONFIG.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_CONFIG.ogImage],
    },
  };
}
