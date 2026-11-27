import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Featured Projects",
  description:
    "Highlighted production-grade AI systems, retrieval workbenches, and full-stack software builds.",
  path: "/projects/featured",
  keywords: ["Featured Projects", "VectorLab", "AI Engineering"],
});

export default function FeaturedProjectsPage() {
  return (
    <RoutePlaceholder
      eyebrow="PROJECTS // FEATURED"
      title="Featured Projects"
      description="Highlighted engineering builds including VectorLab and production RAG / agentic systems. Full case details will be published here."
      backHref="/projects"
      backLabel="All Projects"
      relatedLinks={[
        { label: "Case Studies", href: "/projects/case-studies" },
        { label: "Live Products", href: "/projects/live" },
      ]}
    />
  );
}
