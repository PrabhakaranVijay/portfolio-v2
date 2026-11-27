"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PrimaryNavItem } from "./nav-config";
import { useNavigation } from "./navigation-provider";

export function NavTrigger({ item }: { item: PrimaryNavItem }) {
  const pathname = usePathname();
  const {
    activeMenu,
    toggleMenu,
    scheduleOpenMenu,
    scheduleCloseMenu,
    closeMenu,
  } = useNavigation();

  if (item.menuId) {
    const menuId = item.menuId;
    const isOpen = activeMenu === menuId;

    return (
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`mega-menu-${menuId}`}
        onClick={() => toggleMenu(menuId)}
        onMouseEnter={() => scheduleOpenMenu(menuId)}
        onMouseLeave={scheduleCloseMenu}
        className={cn(
          "group inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
          isOpen
            ? "bg-surface-elevated text-foreground"
            : "text-foreground-muted hover:bg-surface-elevated/60 hover:text-foreground",
        )}
      >
        <span>{item.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 text-foreground-muted transition-transform duration-200",
            isOpen && "rotate-180 text-accent",
          )}
        />
      </button>
    );
  }

  const href = item.href ?? "/";
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={closeMenu}
      onMouseEnter={closeMenu}
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
        isActive
          ? "text-foreground"
          : "text-foreground-muted hover:bg-surface-elevated/60 hover:text-foreground",
      )}
    >
      {item.label}
    </Link>
  );
}
