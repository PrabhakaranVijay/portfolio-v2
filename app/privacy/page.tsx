import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Prabhakaran Vijay's portfolio website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <RoutePlaceholder
      eyebrow="LEGAL // PRIVACY"
      title="Privacy Policy"
      description="This portfolio collects minimal technical telemetry and only processes contact details you explicitly submit."
      relatedLinks={[
        { label: "Terms of Use", href: "/terms" },
        { label: "Contact", href: "/#connect" },
      ]}
      sections={[
        {
          id: "data-collection",
          label: "Data Collection",
          description:
            "No invasive tracking cookies or third-party ad networks are used on this site.",
        },
        {
          id: "contact-submissions",
          label: "Contact Form",
          description:
            "Email addresses submitted through the Connect section are used solely to respond to your inquiry.",
        },
        {
          id: "updates",
          label: "Policy Updates",
          description:
            "This policy may be updated as new features or analytics are introduced.",
        },
      ]}
    />
  );
}
