import Link from "next/link";
import ReactMarkdown from "react-markdown";

import announcement from "@/content/announcement-bar.json";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Lab", href: "#lab" },
  { label: "About", href: "#about" },
];

const cornerPath =
  "M10.5 4C10.5 7.31371 7.81371 10 4.5 10H0.5V11H4.5C7.81371 11 10.5 13.6863 10.5 17V21H11.5V17C11.5 13.6863 14.1863 11 17.5 11H21.5V10H17.5C14.1863 10 11.5 7.31371 11.5 4V0H10.5V4Z";

function Corner({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="21"
      viewBox="0 0 22 21"
      width="22"
      className={`pointer-events-none absolute -bottom-[10.5px] ${
        side === "left" ? "-left-[10.5px]" : "-right-[10.5px]"
      }`}
    >
      <path d={cornerPath} fill="var(--border)" />
    </svg>
  );
}

// function AnnouncementBar() {
//   if (!announcement.enabled) return null;

//   return (
//     <section className="relative z-[102]">
//       <div className="relative mx-auto w-full max-w-[1335px] px-2 py-3 md:px-4 md:py-4">
//         <div
//           className="
//             relative
//             overflow-hidden
//             rounded-[10px]
//             bg-accent
//             px-4
//             py-3
//             text-center
//             font-mono
//             text-xs
//             text-background
//             md:px-6
//             md:py-4
//             md:text-sm
//           "
//         >
//           <span className="relative z-10">
//             {announcement.message && (
//               <ReactMarkdown
//                 components={{
//                   p: ({ children }) => <span>{children}</span>,
//                   strong: ({ children }) => (
//                     <strong className="font-bold">{children}</strong>
//                   ),
//                 }}
//               >
//                 {announcement.message}
//               </ReactMarkdown>
//             )}

//             {announcement.link && announcement.linkText && (
//               <>
//                 {" "}
//                 <Link
//                   href={announcement.link}
//                   target={
//                     announcement.link.startsWith("http")
//                       ? "_blank"
//                       : undefined
//                   }
//                   rel={
//                     announcement.link.startsWith("http")
//                       ? "noopener noreferrer"
//                       : undefined
//                   }
//                   className="
//                     font-medium
//                     underline
//                     underline-offset-2
//                     transition-opacity
//                     hover:opacity-70
//                   "
//                 >
//                   {announcement.linkText}
//                 </Link>
//               </>
//             )}
//           </span>
//         </div>

//         {/* Full-width border */}
//         <div
//           className="
//             absolute
//             bottom-0
//             left-[calc(50%-50vw)]
//             h-px
//             w-screen
//             bg-border
//           "
//         />

//         <Corner side="left" />
//         <Corner side="right" />
//       </div>
//     </section>
//   );
// }

function AnnouncementBar() {
  if (!announcement.enabled) return null;

  return (
    <section className="relative z-[102]">
      <div className="relative mx-auto w-full max-w-[1335px] px-2 py-2 md:px-4 md:py-3">
        <div
          className="
            relative
            w-full
            overflow-hidden
            rounded-[14px]
            bg-accent
            px-4
            py-2
            text-center
            font-mono
            text-xs
            leading-5
            text-background
            md:px-6
            md:py-2
            md:text-sm
          "
        >
          <div className="relative z-10 flex items-center justify-center gap-2">
            {announcement.message && (
              <ReactMarkdown
                components={{
                  p: ({ children }) => (
                    <span>{children}</span>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-bold">
                      {children}
                    </strong>
                  ),
                }}
              >
                {announcement.message}
              </ReactMarkdown>
            )}

            {announcement.link && announcement.linkText && (
              <Link
                href={announcement.link}
                target={
                  announcement.link.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  announcement.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="
                  shrink-0
                  font-medium
                  underline
                  underline-offset-2
                  transition-opacity
                  hover:opacity-70
                "
              >
                {announcement.linkText}
              </Link>
            )}
          </div>
        </div>

        {/* Bottom border */}
        <div
          className="
            absolute
            bottom-0
            left-[calc(50%-50vw)]
            h-px
            w-screen
            bg-border
          "
        />

        {/* Custom corners */}
        <Corner side="left" />
        <Corner side="right" />
      </div>
    </section>
  );
}

export function Navbar() {
  return (
    <>
      {/* NOT STICKY */}
      {/* <AnnouncementBar /> */}

      {/* ONLY THE NAVBAR IS STICKY */}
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
        <div className="mx-auto w-full max-w-[1335px]">
          <div
            className="
              flex
              h-16
              items-center
              justify-between
              border-x
              border-border
              px-5
              lg:px-8
            "
          >
            {/* Brand */}
            <Link
              href="/"
              className="
                font-mono
                text-xs
                font-bold
                uppercase
                tracking-[0.12em]
                transition-opacity
                hover:opacity-70
              "
            >
              PRABHAKARAN.VIJAY
            </Link>

            {/* Navigation */}
            <nav
              aria-label="Primary navigation"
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
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    text-sm
                    text-foreground-muted
                    transition-colors
                    hover:text-foreground
                  "
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/PrabhakaranVijay"
                target="_blank"
                rel="noopener noreferrer"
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

              <Link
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
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}