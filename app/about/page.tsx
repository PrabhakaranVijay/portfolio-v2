import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/sections/route-placeholder";
import { JsonLd, getProfilePageSchema } from "@/components/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "About Prabhakaran Vijay — AI/ML Engineer and Full Stack Developer based in Bangalore, India. Education, experience, and engineering philosophy.",
  path: "/about",
  type: "profile",
  keywords: ["Prabhakaran Vijay", "AI/ML Engineer", "Full Stack Developer", "Bangalore"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getProfilePageSchema()} />
      <RoutePlaceholder
        eyebrow="ABOUT // PRABHAKARAN VIJAY"
        title="About Me"
        description="AI/ML Engineer and Full Stack Developer based in Bangalore, India. Focused on production AI systems, RAG pipelines, and developer infrastructure."
        relatedLinks={[
          { label: "My Journey", href: "/journey" },
          { label: "Technology Stack", href: "/#stack" },
          { label: "Get in Touch", href: "/#connect" },
        ]}
        sections={[
          {
            id: "experience",
            label: "Experience",
            description:
              "Hands-on engineering across AI/ML pipelines, backend APIs, full-stack web apps, and team leadership.",
          },
          {
            id: "education",
            label: "Education",
            description:
              "B.Tech in Computer Science & Engineering (AI/ML) at Alliance University, Bangalore.",
          },
          {
            id: "resume",
            label: "Resume",
            description:
              "Structured CV and downloadable PDF will be linked here. Reach out via the Connect section for the latest copy.",
          },
        ]}
      />
    </>
  );
}
