import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CurvyBox } from "@/components/background/hero-background";
import { Navbar } from "@/components/navigation/navbar";
import Footer from "@/components/sections/footer";

export interface RoutePlaceholderSection {
  id: string;
  label: string;
  description: string;
}

interface RoutePlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  relatedLinks?: Array<{ label: string; href: string }>;
  sections?: RoutePlaceholderSection[];
}

export function RoutePlaceholder({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
  relatedLinks = [],
  sections = [],
}: RoutePlaceholderProps) {
  return (
    <>
      <Navbar />
      <main id="top" className="min-h-screen bg-background text-foreground">
        <div className="mx-auto w-full max-w-[1335px] border-x border-border">
          <div className="px-5 py-16 lg:px-8 lg:py-24">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-foreground-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>

            <div className="mt-8 max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {eyebrow}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-foreground-muted">
                {description}
              </p>
            </div>

            {relatedLinks.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}

            {sections.length > 0 && (
              <div className="mt-12 grid gap-4 border-t border-border pt-10 md:grid-cols-3">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="relative scroll-mt-24 border border-border bg-surface p-5"
                  >
                    <CurvyBox className="inset-0 border-0" />
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {section.label}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {section.description}
                    </p>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}
