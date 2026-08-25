// // // // import Link from "next/link";
// // // // import { HeroBackground } from "@/components/background/hero-background";
// // // // import hero from "@/content/hero.json";

// // // // export function Hero() {
// // // //   return (
// // // //     <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
// // // //       <HeroBackground />

// // // //       <div className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center">
// // // //         <div className="mx-auto max-w-4xl">

// // // //           {/* Eyebrow */}
// // // //           <p className="mb-6 font-mono text-sm uppercase tracking-[0.2em] text-accent">
// // // //             {hero.eyebrow}
// // // //           </p>

// // // //           {/* Heading */}
// // // //           <h1 className="text-balance text-6xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
// // // //             {hero.title.line1}
// // // //             <br />
// // // //             {hero.title.line2}{" "}
// // // //             <span className="text-accent">
// // // //               {hero.title.highlight}
// // // //             </span>
// // // //           </h1>

// // // //           {/* Description */}
// // // //           <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-foreground-muted sm:text-xl">
// // // //             {hero.description}
// // // //           </p>

// // // //           {/* Actions */}
// // // //           <div className="mt-10 flex flex-wrap justify-center gap-4">
// // // //             {hero.actions.map((action) =>
// // // //               action.external ? (
// // // //                 <a
// // // //                   key={action.label}
// // // //                   href={action.href}
// // // //                   target="_blank"
// // // //                   rel="noreferrer"
// // // //                   className="rounded-lg border border-border bg-surface/60 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
// // // //                 >
// // // //                   {action.label}
// // // //                 </a>
// // // //               ) : (
// // // //                 <Link
// // // //                   key={action.label}
// // // //                   href={action.href}
// // // //                   className="rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
// // // //                 >
// // // //                   {action.label}
// // // //                 </Link>
// // // //               )
// // // //             )}
// // // //           </div>

// // // //         </div>
// // // //       </div>

// // // //       <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
// // // //     </section>
// // // //   );
// // // // }

// // // import Link from "next/link";
// // // import { HeroBackground } from "@/components/background/hero-background";
// // // import hero from "@/content/hero.json";

// // // export function Hero() {
// // //   return (
// // //     <section className="relative grid min-h-screen grid-rows-7 overflow-hidden">
// // //       <HeroBackground cols={12} rows={7} />

// // //       {/* Hero content: rows 2 → 5 */}
// // //       <div className="relative z-10 row-start-2 row-end-6 flex items-center justify-center px-6">
// // //         <div className="w-full max-w-5xl text-center">

// // //           <p className="mb-6 font-mono text-sm uppercase tracking-[0.2em] text-accent">
// // //             {hero.eyebrow}
// // //           </p>

// // //           <h1 className="text-balance text-6xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
// // //             {hero.title.line1}
// // //             <br />
// // //             {hero.title.line2}{" "}
// // //             <span className="text-accent">
// // //               {hero.title.highlight}
// // //             </span>
// // //           </h1>

// // //           <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-foreground-muted sm:text-xl">
// // //             {hero.description}
// // //           </p>

// // //           <div className="mt-10 flex flex-wrap justify-center gap-4">
// // //             {hero.actions.map((action) =>
// // //               action.external ? (
// // //                 <a
// // //                   key={action.label}
// // //                   href={action.href}
// // //                   target="_blank"
// // //                   rel="noreferrer"
// // //                   className="rounded-lg border border-border bg-surface/60 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
// // //                 >
// // //                   {action.label}
// // //                 </a>
// // //               ) : (
// // //                 <Link
// // //                   key={action.label}
// // //                   href={action.href}
// // //                   className="rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
// // //                 >
// // //                   {action.label}
// // //                 </Link>
// // //               )
// // //             )}
// // //           </div>

// // //         </div>
// // //       </div>

// // //       <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
// // //     </section>
// // //   );
// // // }

// // import Link from "next/link";
// // import { HeroBackground } from "@/components/background/hero-background";
// // import hero from "@/content/hero.json";

// // export function Hero() {
// //   return (
// //     <section
// //       id="home-hero"
// //       className="
// //         relative
// //         min-h-screen
// //         overflow-hidden
// //         bg-background
// //       "
// //     >
// //       <HeroBackground />

// //       {/* Hero content */}
// //       <div
// //         className="
// //           relative
// //           z-10
// //           flex
// //           min-h-screen
// //           items-center
// //           justify-center
// //           px-6
// //           pt-20
// //           lg:px-10
// //         "
// //       >
// //         <div
// //           className="
// //             relative
// //             mx-auto
// //             w-full
// //             max-w-[920px]
// //             text-center
// //           "
// //         >
// //           {/* Small top label */}
// //           <div className="mb-7 flex justify-center">
// //             <div
// //               className="
// //                 relative
// //                 rounded-full
// //                 border
// //                 border-border
// //                 bg-background/80
// //                 px-4
// //                 py-2
// //                 font-mono
// //                 text-xs
// //                 uppercase
// //                 tracking-[0.18em]
// //                 text-accent
// //                 backdrop-blur-sm
// //               "
// //             >
// //               {hero.eyebrow}
// //             </div>
// //           </div>

// //           {/* Heading */}
// //           <h1
// //             className="
// //               text-balance
// //               text-5xl
// //               font-semibold
// //               leading-[0.94]
// //               tracking-[-0.055em]
// //               sm:text-6xl
// //               md:text-7xl
// //               lg:text-[clamp(4.5rem,8vw,7.5rem)]
// //             "
// //           >
// //             {hero.title.line1}
// //             <br />

// //             <span className="text-foreground">
// //               {hero.title.line2}
// //             </span>{" "}

// //             <span className="text-accent">
// //               {hero.title.highlight}
// //             </span>
// //           </h1>

// //           {/* Description */}
// //           <p
// //             className="
// //               mx-auto
// //               mt-8
// //               max-w-[620px]
// //               text-base
// //               leading-7
// //               text-foreground-muted
// //               sm:text-lg
// //               sm:leading-8
// //             "
// //           >
// //             {hero.description}
// //           </p>

// //           {/* Actions */}
// //           <div className="mt-10 flex flex-wrap justify-center gap-3">
// //             {hero.actions.map((action) =>
// //               action.external ? (
// //                 <a
// //                   key={action.label}
// //                   href={action.href}
// //                   target="_blank"
// //                   rel="noreferrer"
// //                   className="
// //                     rounded-lg
// //                     border
// //                     border-border
// //                     bg-surface/70
// //                     px-6
// //                     py-3.5
// //                     text-sm
// //                     font-semibold
// //                     backdrop-blur-sm
// //                     transition-all
// //                     duration-200
// //                     hover:-translate-y-0.5
// //                     hover:border-accent
// //                     hover:text-accent
// //                   "
// //                 >
// //                   {action.label}
// //                 </a>
// //               ) : (
// //                 <Link
// //                   key={action.label}
// //                   href={action.href}
// //                   className="
// //                     rounded-lg
// //                     bg-accent
// //                     px-6
// //                     py-3.5
// //                     text-sm
// //                     font-semibold
// //                     text-background
// //                     transition-all
// //                     duration-200
// //                     hover:-translate-y-0.5
// //                     hover:bg-accent-hover
// //                   "
// //                 >
// //                   {action.label}
// //                 </Link>
// //               )
// //             )}
// //           </div>

// //           {/* Small technical readout */}
// //           <div
// //             className="
// //               mt-12
// //               hidden
// //               items-center
// //               justify-center
// //               gap-3
// //               font-mono
// //               text-[10px]
// //               uppercase
// //               tracking-[0.16em]
// //               text-foreground/30
// //               sm:flex
// //             "
// //           >
// //             <span>[ SYSTEM ONLINE ]</span>
// //             <span className="h-px w-8 bg-foreground/10" />
// //             <span>[ AI / RAG / INFRA ]</span>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// import Link from "next/link";
// import { HeroBackground } from "@/components/background/hero-background";
// import hero from "@/content/hero.json";

// export function Hero() {
//   return (
//     <section
//       id="home-hero"
//       className="relative min-h-screen overflow-hidden"
//     >
//       <HeroBackground />
// {/* 
//       <div className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-24">
//         <div className="w-full max-w-5xl text-center">

//           <p className="mb-6 font-mono text-sm uppercase tracking-[0.2em] text-accent">
//             {hero.eyebrow}
//           </p>

//           <h1 className="text-balance text-6xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
//             {hero.title.line1}
//             <br />
//             {hero.title.line2}{" "}
//             <span className="text-accent">
//               {hero.title.highlight}
//             </span>
//           </h1>

//           <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-foreground-muted sm:text-xl">
//             {hero.description}
//           </p>

//           <div className="mt-10 flex flex-wrap justify-center gap-4">
//             {hero.actions.map((action) =>
//               action.external ? (
//                 <a
//                   key={action.label}
//                   href={action.href}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="rounded-lg border border-border bg-surface/60 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
//                 >
//                   {action.label}
//                 </a>
//               ) : (
//                 <Link
//                   key={action.label}
//                   href={action.href}
//                   className="rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
//                 >
//                   {action.label}
//                 </Link>
//               ),
//             )}
//           </div>

//         </div>
//       </div> */}
//     </section>
//   );
// }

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
              text-6xl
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