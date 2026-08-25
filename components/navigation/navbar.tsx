// import Link from "next/link";
// import { Code, ChevronRight } from "lucide-react";
// import { ThemeToggle } from "./theme-toggle";
// import ReactMarkdown from "react-markdown";

// import announcement from "@/content/announcement-bar.json";

// const navigation = [
//   { label: "Projects", href: "#projects" },
//   { label: "Lab", href: "#lab" },
//   { label: "About", href: "#about" },
// ];

// export function Navbar() {
//   return (
//     <>
//       {/* Announcement bar */}
//       {announcement.enabled && (
//         <div className="relative z-[102] bg-background px-2 py-2 md:px-4">
//           <div className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-center font-mono text-sm text-background">
//             {announcement.message && (
//               <ReactMarkdown
//                 components={{
//                   p: ({ children }) => (
//                     <span className="hidden sm:inline">
//                       {children}
//                     </span>
//                   ),
//                   strong: ({ children }) => (
//                     <strong className="font-bold">
//                       {children}
//                     </strong>
//                   ),
//                 }}
//               >
//                 {announcement.message}
//               </ReactMarkdown>
//             )}

//             {announcement.link && announcement.linkText && (
//               <Link
//                 href={announcement.link}
//                 className="font-medium underline underline-offset-2 transition-opacity hover:opacity-70"
//               >
//                 {announcement.linkText}
//               </Link>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Main navbar */}
//       <header className="sticky top-0 left-0 z-[101] w-full border-b border-border bg-background/80 backdrop-blur-md">
//         <div className="mx-auto max-w-7xl px-6 py-4 lg:px-12">
//           <div className="grid w-full grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">

//             {/* Logo */}
//             <div className="flex items-center">
//               <Link
//                 href="/"
//                 className="font-mono text-sm font-semibold tracking-tight transition-colors hover:text-accent"
//               >
//                 PRABHAKARAN<span className="text-accent font-bold">.</span>VIJAY
//               </Link>
//             </div>

//             {/* Navigation */}
//             <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
//               {navigation.map((item) => (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   className="text-foreground-muted transition-colors hover:text-foreground"
//                 >
//                   {item.label}
//                 </Link>
//               ))}
//             </nav>

//             {/* Right side */}
//             <div className="flex items-center justify-end gap-4">
//               <a
//                 href="https://github.com/PrabhakaranVijay"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hidden items-center gap-2 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground sm:flex"
//               >
//                 <Code className="h-4 w-4" />
//                 <span>GitHub</span>
//               </a>

//               <ThemeToggle />

//               <Link
//                 href="#contact"
//                 className="hidden items-center gap-1 rounded-full bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-hover sm:flex"
//               >
//                 Let's talk
//                 <ChevronRight className="h-4 w-4" />
//               </Link>
//             </div>

//           </div>
//         </div>
//       </header>
//     </>
//   );
// }

import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
    <header
      className="
        sticky
        top-0
        z-[101]
        w-full
        border-b
        border-border
        bg-background/95
        backdrop-blur-sm
      "
    >
      {/* Main container */}
      <div
        className="
          relative
          mx-auto
          flex
          h-16
          w-full
          max-w-[1335px]
          items-center
          justify-between
          border-x
          border-border
          px-5
          lg:px-8
        "
      >
        {/* =================================================
            LEFT — BRAND
        ================================================= */}

        <Link
          href="/"
          className="
            relative
            font-mono
            text-xs
            font-bold
            uppercase
            tracking-[0.12em]
          "
        >
          PRABHAKARAN.VIJAY
        </Link>

        {/* =================================================
            CENTER — NAVIGATION
        ================================================= */}

        <nav
          className="
            absolute
            left-1/2
            hidden
            -translate-x-1/2
            items-center
            gap-8
            md:flex
          "
        >
          <Link
            href="#projects"
            className="
              text-sm
              text-foreground-muted
              transition-colors
              hover:text-foreground
            "
          >
            Projects
          </Link>

          <Link
            href="#lab"
            className="
              text-sm
              text-foreground-muted
              transition-colors
              hover:text-foreground
            "
          >
            Lab
          </Link>

          <Link
            href="#about"
            className="
              text-sm
              text-foreground-muted
              transition-colors
              hover:text-foreground
            "
          >
            About
          </Link>
        </nav>

        {/* =================================================
            RIGHT
        ================================================= */}

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/PrabhakaranVijay"
            target="_blank"
            rel="noreferrer"
            className="
              hidden
              items-center
              gap-1.5
              rounded-lg
              px-3
              py-2
              text-sm
              text-foreground-muted
              transition-colors
              hover:bg-surface-elevated
              hover:text-foreground
              sm:flex
            "
          >
            <span className="font-mono text-xs">&lt;/&gt;</span>
            GitHub
          </a>

          <ThemeToggle />

          <a
            href="#contact"
            className="
              hidden
              rounded-full
              bg-accent
              px-4
              py-2
              text-xs
              font-semibold
              text-background
              transition-transform
              hover:-translate-y-0.5
              sm:block
            "
          >
            Let's talk →
          </a>
        </div>
      </div>

      {/* ===================================================
          CURVED BOTTOM CORNERS
      =================================================== */}

      <div className="pointer-events-none absolute bottom-0 left-1/2 w-full max-w-[1335px] -translate-x-1/2">
        <svg
          viewBox="0 0 22 21"
          className="absolute -bottom-[11px] -left-[11px] h-[21px] w-[22px]"
        >
          <path
            d="M10.5 4C10.5 7.31371 7.81371 10 4.5 10H0.5V11H4.5C7.81371 11 10.5 13.6863 10.5 17V21H11.5V17C11.5 13.6863 14.1863 11 17.5 11H21.5V10H17.5C14.1863 10 11.5 7.31371 11.5 4V0H10.5V4Z"
            fill="var(--border)"
          />
        </svg>

        <svg
          viewBox="0 0 22 21"
          className="absolute -bottom-[11px] -right-[11px] h-[21px] w-[22px] rotate-90"
        >
          <path
            d="M10.5 4C10.5 7.31371 7.81371 10 4.5 10H0.5V11H4.5C7.81371 11 10.5 13.6863 10.5 17V21H11.5V17C11.5 13.6863 14.1863 11 17.5 11H21.5V10H17.5C14.1863 10 11.5 7.31371 11.5 4V0H10.5V4Z"
            fill="var(--border)"
          />
        </svg>
      </div>
    </header>
  );
}