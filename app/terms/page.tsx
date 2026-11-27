import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for using Prabhakaran Vijay's portfolio website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <RoutePlaceholder
      eyebrow="LEGAL // TERMS"
      title="Terms & Conditions"
      description="Guidelines governing the use of content, code samples, and interactive demos hosted on this portfolio."
      relatedLinks={[
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Open Source", href: "/projects/open-source" },
      ]}
      sections={[
        {
          id: "content",
          label: "Intellectual Property",
          description:
            "Original writing, diagrams, and branding belong to Prabhakaran Vijay unless otherwise noted.",
        },
        {
          id: "code-samples",
          label: "Open Source & Demos",
          description:
            "Public repositories are governed by their respective repository licenses.",
        },
        {
          id: "availability",
          label: "Availability",
          description:
            "Experimental tools and lab demos are provided as-is without uptime guarantees.",
        },
      ]}
    />
  );
}
