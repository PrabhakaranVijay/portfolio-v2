import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Open Source",
  description:
    "Open-source repositories, AI engineering utilities, and developer tools.",
  path: "/projects/open-source",
  keywords: ["Open Source", "GitHub", "Developer Tools"],
});

export default function OpenSourcePage() {
  return (
    <RoutePlaceholder
      eyebrow="ENGINEERING // OPEN SOURCE"
      title="Open Source"
      description="Public repositories, developer utilities, and open-source contributions."
      backHref="/projects"
      backLabel="All Projects"
      relatedLinks={[
        { label: "Featured Projects", href: "/projects/featured" },
        { label: "Technical Notes", href: "/blogs/notes" },
      ]}
    />
  );
}
