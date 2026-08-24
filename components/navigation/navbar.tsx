import Link from "next/link";
import { Code, ChevronRight } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import ReactMarkdown from "react-markdown";

import announcement from "@/content/announcement-bar.json";

const navigation = [
  { label: "Projects", href: "#projects" },
  { label: "Lab", href: "#lab" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  return (
    <>
      {/* Announcement bar */}
      {announcement.enabled && (
        <div className="relative z-[102] bg-background px-2 py-2 md:px-4">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-center font-mono text-sm text-background">
            {announcement.message && (
              <ReactMarkdown
                components={{
                  p: ({ children }) => (
                    <span className="hidden sm:inline">
                      {children}
                    </span>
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
                className="font-medium underline underline-offset-2 transition-opacity hover:opacity-70"
              >
                {announcement.linkText}
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Main navbar */}
      <header className="sticky top-0 left-0 z-[101] w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-12">
          <div className="grid w-full grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">

            {/* Logo */}
            <div className="flex items-center">
              <Link
                href="/"
                className="font-mono text-sm font-semibold tracking-tight transition-colors hover:text-accent"
              >
                PRABHAKARAN<span className="text-accent font-bold">.</span>VIJAY
              </Link>
            </div>

            {/* Navigation */}
            <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-foreground-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center justify-end gap-4">
              <a
                href="https://github.com/PrabhakaranVijay"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground sm:flex"
              >
                <Code className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <ThemeToggle />

              <Link
                href="#contact"
                className="hidden items-center gap-1 rounded-full bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-hover sm:flex"
              >
                Let's talk
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

          </div>
        </div>
      </header>
    </>
  );
}