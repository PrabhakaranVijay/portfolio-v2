import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import ApiProfile from "@/components/sections/api-profile";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "The Lab",
  description:
    "Interactive Portfolio API playground, homelab infrastructure, and AI engineering experiments.",
  path: "/lab",
  keywords: ["API Playground", "Homelab", "AI Infrastructure", "Experiments"],
});

export default function LabPage() {
  return (
    <PageContainer
      eyebrow="SYSTEMS // THE LAB"
      title="The Lab"
      description="Interactive API Playground, homelab infrastructure, and technical experiments."
      backHref="/"
      backLabel="Back to Home"
    >
      <div className="border-b border-border">
        <ApiProfile />
      </div>
    </PageContainer>
  );
}
