import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies",
  description:
    "Engineering case studies covering problem framing, system constraints, trade-offs, and production outcomes.",
  path: "/projects/case-studies",
  keywords: ["Engineering Case Studies", "System Design", "AI Systems"],
});

export default function CaseStudiesPage() {
  return (
    <RoutePlaceholder
      eyebrow="ENGINEERING // CASE STUDIES"
      title="Case Studies"
      description="Deep dives into problem framing, system constraints, trade-offs, and measured outcomes."
      backHref="/projects"
      backLabel="All Projects"
      relatedLinks={[
        { label: "Architecture", href: "/projects/architecture" },
        { label: "Open Source", href: "/projects/open-source" },
      ]}
    />
  );
}
