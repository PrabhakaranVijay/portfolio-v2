import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "My Journey",
  description:
    "Engineering timeline, education milestones, and progression into AI systems and full-stack infrastructure.",
  path: "/journey",
  keywords: ["Engineering Journey", "Career Timeline", "AI/ML"],
});

export default function JourneyPage() {
  return (
    <RoutePlaceholder
      eyebrow="ABOUT // JOURNEY"
      title="My Journey"
      description="Milestones, technical explorations, and the progression from full-stack development to production AI systems."
      backHref="/about"
      backLabel="About Me"
      relatedLinks={[
        { label: "About Me", href: "/about" },
        { label: "Projects", href: "/projects" },
      ]}
    />
  );
}
