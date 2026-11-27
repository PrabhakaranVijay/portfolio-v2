"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { CurvyBox } from "@/components/background/hero-background";
import { CTA_LINK, PRIMARY_NAV_ITEMS } from "./nav-config";
import { NavigationProvider, useNavigation } from "./navigation-provider";
import { NavTrigger } from "./nav-trigger";
import { MegaMenu } from "./mega-menu";
import { MobileNavigation } from "./mobile-navigation";
import { ThemeToggle } from "./theme-toggle";

function PvLogo() {
  return (
    <Link
      href="/"
      aria-label="Prabhakaran Vijay — Home"
      className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-85"
    >
      {/* <span className="flex size-8 items-center justify-center border border-border bg-surface-elevated font-mono text-xs font-bold tracking-tight text-foreground transition-colors group-hover:border-accent/50 group-hover:text-accent">
        PV
      </span> */}
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-foreground lg:text-xs">
        PRABHAKARAN<span className="text-accent">.</span>VIJAY
      </span>
    </Link>
  );
}

function NavbarInner() {
  const headerRef = useRef<HTMLElement>(null);
  const { activeMenu, closeMenu, mobileOpen, toggleMobile } = useNavigation();

  // Close desktop mega menu on outside click
  useEffect(() => {
    if (!activeMenu) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [activeMenu, closeMenu]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[101] w-full"
    >
      <div className="border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto w-full max-w-[1335px]">
        <div className="relative flex h-16 items-center justify-between border-x border-border px-5 lg:px-8">
          <CurvyBox className="inset-0 border-0" />
          {/* Left: PV Monogram */}
          <PvLogo />

          {/* Center: Primary Navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavTrigger key={item.id} item={item} />
            ))}
          </nav>

          {/* Right: Theme Toggle + CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <Link
              href={CTA_LINK.href}
              onClick={closeMenu}
              className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-background transition-transform hover:-translate-y-0.5 hover:bg-accent-hover md:inline-flex"
            >
              <span>{CTA_LINK.label}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-surface-elevated md:hidden"
            >
              {mobileOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      <MegaMenu />

      {/* Dedicated Mobile Navigation */}
      <MobileNavigation />
    </header>
  );
}

export function Navbar() {
  return (
    <NavigationProvider>
      <NavbarInner />
    </NavigationProvider>
  );
}
