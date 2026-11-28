import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Blogs & Writing",
  description:
    "Technical articles on AI engineering, RAG systems, LLMOps, and full-stack software architecture.",
  path: "/blogs",
  keywords: ["AI Engineering Blog", "RAG", "LLMOps", "System Design"],
});

export default function BlogsPage() {
  return (
    <RoutePlaceholder
      eyebrow="RESOURCES // BLOGS"
      title="Blogs & Writing"
      description="Long-form engineering articles on AI systems, retrieval architecture, and backend infrastructure."
      relatedLinks={[
        { label: "Technical Notes", href: "/blogs/notes" },
        { label: "Certifications", href: "/certifications" },
      ]}
    />
  );
}
