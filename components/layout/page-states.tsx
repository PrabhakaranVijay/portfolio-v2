import Link from "next/link";
import { AlertTriangle, ArrowLeft, Inbox, RefreshCw } from "lucide-react";
import { CurvyBox } from "@/components/background/hero-background";

export function LoadingState({
  label = "LOADING // SEGMENT",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="px-5 py-16 lg:px-8 lg:py-24"
    >
      <div className="relative border border-border bg-surface p-6">
        <CurvyBox className="inset-0 border-0" />
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          {label}
        </p>
        <div className="mt-4 space-y-3">
          <div className="h-7 w-1/3 animate-pulse bg-surface-elevated" />
          <div className="h-4 w-2/3 animate-pulse bg-surface-elevated" />
          <div className="h-4 w-1/2 animate-pulse bg-surface-elevated" />
        </div>
      </div>
    </div>
  );
}

export function EmptyState({
  eyebrow = "INDEX // EMPTY",
  title,
  description,
  actionHref = "/",
  actionLabel = "Return Home",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="px-5 py-16 lg:px-8 lg:py-24">
      <div className="relative border border-border bg-surface p-8">
        <CurvyBox className="inset-0 border-0" />
        <div className="flex size-10 items-center justify-center border border-border bg-surface-elevated text-foreground-muted">
          <Inbox className="size-5" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground-muted">
          {description}
        </p>
        <div className="mt-6">
          <Link
            href={actionHref}
            className="inline-flex items-center gap-1.5 border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>{actionLabel}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred while loading this route.",
  onRetry,
  backHref = "/",
  backLabel = "Return Home",
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="px-5 py-16 lg:px-8 lg:py-24">
      <div className="relative border border-border bg-surface p-8">
        <CurvyBox className="inset-0 border-0" />
        <div className="flex size-10 items-center justify-center border border-border bg-surface-elevated text-accent">
          <AlertTriangle className="size-5" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          SYSTEM // ERROR
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground-muted">
          {description}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 bg-accent px-4 py-2 text-xs font-semibold text-background transition-opacity hover:opacity-90"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              <span>Try again</span>
            </button>
          )}
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function NotFoundState({
  eyebrow = "404 // NOT FOUND",
  title = "Page not found",
  description = "The requested route or resource could not be found.",
  backHref = "/",
  backLabel = "Return Home",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="px-5 py-16 lg:px-8 lg:py-24">
      <div className="relative border border-border bg-surface p-8">
        <CurvyBox className="inset-0 border-0" />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground-muted">
          {description}
        </p>
        <div className="mt-6">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
