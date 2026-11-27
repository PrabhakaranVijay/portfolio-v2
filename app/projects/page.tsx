import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Explore AI engineering systems, RAG pipelines, full-stack web applications, and developer tools built by Prabhakaran Vijay.",
  path: "/projects",
  keywords: ["AI Projects", "RAG Systems", "Full Stack", "LLM Engineering"],
});

export default function ProjectsPage() {
  return (
    <RoutePlaceholder
      eyebrow="PROJECTS // INDEX"
      title="All Projects"
      description="Central index of AI systems, full-stack applications, and developer tools. Detailed project entries are being curated here."
      relatedLinks={[
        { label: "Featured Projects", href: "/projects/featured" },
        { label: "Live Products", href: "/projects/live" },
        { label: "Architecture", href: "/projects/architecture" },
      ]}
    />
  );
}
