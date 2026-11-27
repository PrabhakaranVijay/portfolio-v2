"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { CurvyBox } from "@/components/background/hero-background";
import type { FeaturedPanelData } from "./nav-config";

interface FeaturedPanelProps {
  data: FeaturedPanelData;
  onNavigate: () => void;
}

export function FeaturedPanel({ data, onNavigate }: FeaturedPanelProps) {
  if (data.kind === "project") {
    return (
      <div className="relative flex h-full flex-col justify-between border border-border bg-surface-elevated/70 p-5">
        <CurvyBox className="inset-0 border-0" />
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            {data.badge}
          </span>

          {/* Technical project preview */}
          <div
            aria-label={data.thumbnailAlt}
            className="relative mt-3 overflow-hidden border border-border bg-background p-4"
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-foreground-muted">
              <span>PIPELINE // VECTORLAB</span>
              <span className="inline-flex items-center gap-1.5 text-accent">
                <span className="size-1.5 bg-accent" />
                ACTIVE
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
              <div className="border border-border bg-surface px-2 py-1.5 text-center text-foreground-muted">
                Chunk
              </div>
              <div className="border border-accent/40 bg-accent/10 px-2 py-1.5 text-center text-foreground">
                Embed
              </div>
              <div className="border border-border bg-surface px-2 py-1.5 text-center text-foreground-muted">
                Rerank
              </div>
            </div>
          </div>

          <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
            {data.name}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-foreground-muted">
            {data.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {data.techStack.map((tech) => (
              <span
                key={tech}
                className="border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-foreground-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <Link
            href={data.detailsHref}
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>Project Details</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          {data.liveDemoUrl && (
            <Link
              href={data.liveDemoUrl}
              onClick={onNavigate}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground-muted transition-colors hover:text-foreground"
            >
              <span>Live Demo</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (data.kind === "profile") {
    return (
      <div className="relative flex h-full flex-col justify-between border border-border bg-surface-elevated/70 p-5">
        <CurvyBox className="inset-0 border-0" />
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            {data.badge}
          </span>

          <div className="mt-4 flex items-center gap-3.5">
            <div className="relative size-14 shrink-0 overflow-hidden border border-border bg-background">
              <Image
                src={data.imageSrc}
                alt={data.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                {data.name}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-foreground-muted">
                {data.positioning}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-foreground-muted">
            {data.intro}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <a
            href={data.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>

          <Link
            href={data.resumeHref}
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground-muted transition-colors hover:text-foreground"
          >
            <span>Resume</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col justify-between border border-border bg-surface-elevated/70 p-5">
      <CurvyBox className="inset-0 border-0" />
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
          {data.badge}
        </span>

        <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground">
          {data.title}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-foreground-muted">
          {data.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {data.tags.map((tag) => (
            <span
              key={tag}
              className="border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-foreground-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <Link
          href={data.href}
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
        >
          <span>{data.ctaLabel}</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
