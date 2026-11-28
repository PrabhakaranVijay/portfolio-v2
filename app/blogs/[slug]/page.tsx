import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { JsonLd, getBlogPostingSchema } from "@/components/seo/json-ld";
import { getBlogBySlug, isValidBlogSlug } from "@/lib/content/blogs";
import { buildPageMetadata } from "@/lib/seo/config";

type BlogDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blogs/${post.slug}`,
    type: "article",
    keywords: post.tags,
  });
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;

  if (!isValidBlogSlug(slug)) {
    notFound();
  }

  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <PageContainer
      eyebrow={`RESOURCES // ${post.category.toUpperCase()}`}
      title={post.title}
      description={post.summary}
      backHref="/blogs"
      backLabel="All Blogs"
    >
      <JsonLd data={getBlogPostingSchema(post)} />
      <div className="px-5 py-12 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
