import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CurvyBox } from "@/components/background/hero-background";
import { Navbar } from "@/components/navigation/navbar";
import Footer from "@/components/sections/footer";

interface PageContainerProps {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}

export function PageContainer({
  children,
  eyebrow,
  title,
  description,
  backHref,
  backLabel = "Back",
}: PageContainerProps) {
  return (
    <>
      <Navbar />
      <main id="top" className="min-h-screen bg-background text-foreground">
        <div className="relative mx-auto w-full max-w-[1335px] border-x border-border">
          <CurvyBox className="inset-0 border-0" />
          {(eyebrow || title || backHref) && (
            <header className="border-b border-border px-5 py-12 lg:px-8 lg:py-16">
              {backHref && (
                <Link
                  href={backHref}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-foreground-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  <span>{backLabel}</span>
                </Link>
              )}
              {eyebrow && (
                <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {title}
                </h1>
              )}
              {description && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground-muted">
                  {description}
                </p>
              )}
            </header>
          )}
          {children}
        </div>
        <Footer />
      </main>
    </>
  );
}
