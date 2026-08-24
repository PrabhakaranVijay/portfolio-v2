import Link from "next/link";
import { HeroBackground } from "@/components/background/hero-background";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <HeroBackground />
      {/* Background will be added here */}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24">
        <div className="max-w-4xl">
          <p className="mb-6 font-mono text-sm uppercase tracking-[0.2em] text-accent">
            AI Engineer · Builder · Systems
          </p>

          <h1 className="text-balance text-6xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            Building
            <br />
            systems that
            <br />
            <span className="text-accent">think.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-foreground-muted sm:text-xl">
            I build production AI systems, RAG pipelines, backend
            infrastructure and developer tools.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-background transition-all hover:bg-accent-hover hover:-translate-y-0.5"
            >
              View Projects
            </Link>

            <a
              href="https://github.com/PrabhakaranVijay"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-surface/60 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}