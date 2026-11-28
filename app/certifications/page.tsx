import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Certifications",
  description:
    "Verified technical certifications in cloud infrastructure, AI/ML, and software engineering.",
  path: "/certifications",
  keywords: ["Certifications", "AI/ML Credentials", "Cloud Engineering"],
});

export default function CertificationsPage() {
  return (
    <RoutePlaceholder
      eyebrow="RESOURCES // CREDENTIALS"
      title="Certifications"
      description="Verified technical certifications across cloud platforms, AI/ML, and software engineering."
      relatedLinks={[
        { label: "About & Resume", href: "/about#resume" },
        { label: "Technology Stack", href: "/#stack" },
      ]}
    />
  );
}
