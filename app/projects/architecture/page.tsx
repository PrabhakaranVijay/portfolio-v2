import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "System Architecture",
  description:
    "Reference architectures for hybrid RAG pipelines, agentic AI workflows, MLOps, and self-hosted infrastructure.",
  path: "/projects/architecture",
  keywords: ["AI Architecture", "RAG Pipelines", "LLMOps", "Infrastructure"],
});

export default function ArchitecturePage() {
  return (
    <RoutePlaceholder
      eyebrow="ENGINEERING // ARCHITECTURE"
      title="System Architecture"
      description="Reference architectures for hybrid RAG pipelines, agentic workflows, and self-hosted infrastructure."
      backHref="/projects"
      backLabel="All Projects"
      relatedLinks={[
        { label: "Case Studies", href: "/projects/case-studies" },
        { label: "Technology Stack", href: "/#stack" },
      ]}
    />
  );
}
