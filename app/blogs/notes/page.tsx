import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Technical Notes",
  description:
    "Concise engineering field notes, retrieval benchmarks, and architecture memos.",
  path: "/blogs/notes",
  keywords: ["Technical Notes", "RAG Benchmarks", "AI Infrastructure"],
});

export default function TechnicalNotesPage() {
  return (
    <RoutePlaceholder
      eyebrow="RESOURCES // TECHNICAL NOTES"
      title="Technical Notes"
      description="Concise field notes, benchmarks, and implementation memos on RAG, embeddings, and infrastructure."
      backHref="/blogs"
      backLabel="All Blogs"
      relatedLinks={[
        { label: "Blogs", href: "/blogs" },
        { label: "Architecture", href: "/projects/architecture" },
      ]}
    />
  );
}
