import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { JsonLd, getProjectSchema } from "@/components/seo/json-ld";
import { getProjectBySlug, isValidProjectSlug } from "@/lib/content/projects";
import { buildPageMetadata } from "@/lib/seo/config";

type ProjectDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    keywords: project.techStack,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailProps) {
  const { slug } = await params;

  if (!isValidProjectSlug(slug)) {
    notFound();
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <PageContainer
      eyebrow={`PROJECTS // ${project.category.toUpperCase()}`}
      title={project.title}
      description={project.summary}
      backHref="/projects"
      backLabel="All Projects"
    >
      <JsonLd data={getProjectSchema(project)} />
      <div className="px-5 py-12 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
