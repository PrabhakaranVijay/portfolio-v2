import Link from "next/link";
import { HeroBackground } from "@/components/background/hero-background";
import hero from "@/content/hero.json";

export function Hero() {
  return (
    <section
      id="home-hero"
      className="
        relative
        min-h-screen
        overflow-hidden
      "
    >
      {/* Background geometry */}
      <HeroBackground />

      {/* =====================================================
          HERO CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-10
          flex
          min-h-screen
          items-center
          justify-center
          px-6
          pt-24
          pb-32
        "
      >
        <div className="w-full max-w-5xl text-center">

          {/* Eyebrow */}
          <div
            className="
              mx-auto
              mb-8
              flex
              w-fit
              items-center
              rounded-full
              border
              border-border
              bg-background/80
              px-4
              py-2
              font-mono
              text-xs
              uppercase
              tracking-[0.18em]
              text-accent
              backdrop-blur-sm
            "
          >
            {hero.eyebrow}
          </div>

          {/* Heading */}

          <h1
            className="
              mx-auto
              max-w-5xl
              text-balance
              text-[clamp(2.5rem,11vw,4.5rem)]
              font-semibold
              leading-[0.92]
              tracking-[-0.055em]
              sm:text-7xl
              md:text-8xl
              lg:text-[7.5rem]
            "
          >
            {hero.title.line1}
            <br />

            {hero.title.line2}{" "}

            <span className="text-accent">
              {hero.title.highlight}
            </span>
          </h1>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-8
              max-w-2xl
              text-base
              leading-7
              text-foreground-muted
              sm:text-lg
              sm:leading-8
            "
          >
            {hero.description}
          </p>

          {/* Actions */}

          <div
            className="
              mt-10
              flex
              flex-wrap
              items-center
              justify-center
              gap-3
            "
          >
            {hero.actions.map((action) =>
              action.external ? (
                <a
                  key={action.label}
                  href={action.href}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    rounded-lg
                    border
                    border-border
                    bg-background/80
                    px-6
                    py-3.5
                    text-sm
                    font-semibold
                    backdrop-blur-sm
                    transition-all
                    hover:border-accent
                    hover:text-accent
                  "
                >
                  {action.label}
                </a>
              ) : (
                <Link
                  key={action.label}
                  href={action.href}
                  className="
                    rounded-lg
                    bg-accent
                    px-6
                    py-3.5
                    text-sm
                    font-semibold
                    text-background
                    transition-all
                    hover:-translate-y-0.5
                    hover:bg-accent-hover
                  "
                >
                  {action.label}
                </Link>
              ),
            )}
          </div>

          {/* System status */}

          <div
            className="
              mt-12
              flex
              items-center
              justify-center
              gap-3
              font-mono
              text-[10px]
              uppercase
              tracking-[0.18em]
              text-foreground-muted/60
            "
          >
            <span>[ SYSTEM ONLINE ]</span>

            <span className="h-px w-8 bg-border" />

            <span>[ AI / RAG / INFRA ]</span>
          </div>
        </div>
      </div>
    </section>
  );
}