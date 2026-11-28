import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Live Products",
  description:
    "Deployed AI applications, interactive developer tools, and live product demos.",
  path: "/projects/live",
  keywords: ["Live Demos", "AI Products", "Web Applications"],
});

export default function LiveProductsPage() {
  return (
    <RoutePlaceholder
      eyebrow="PROJECTS // LIVE"
      title="Live Products"
      description="Deployed web applications, interactive demos, and public endpoints."
      backHref="/projects"
      backLabel="All Projects"
      relatedLinks={[
        { label: "Featured Projects", href: "/projects/featured" },
        { label: "The Lab", href: "/lab" },
      ]}
    />
  );
}
