"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MegaMenuConfig, NavLinkItem } from "./nav-config";
import { NavIcon } from "./nav-icon";
import { FeaturedPanel } from "./featured-panel";

function MegaMenuLink({
  item,
  onNavigate,
}: {
  item: NavLinkItem;
  onNavigate: () => void;
}) {
  const content = (
    <>
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-border bg-surface-elevated text-foreground-muted transition-colors group-hover:border-accent/40 group-hover:text-accent">
        <NavIcon name={item.icon} className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
          <span>{item.label}</span>
          {item.external && (
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            />
          )}
        </span>
        {item.description && (
          <span className="mt-0.5 block text-xs leading-snug text-foreground-muted">
            {item.description}
          </span>
        )}
      </span>
    </>
  );

  const linkClassName =
    "group flex items-start gap-3 border border-transparent p-2.5 transition-colors hover:border-border hover:bg-surface-elevated/80";

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={linkClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onNavigate} className={linkClassName}>
      {content}
    </Link>
  );
}

export function MegaMenuContent({
  menu,
  onNavigate,
}: {
  menu: MegaMenuConfig;
  onNavigate: () => void;
}) {
  const columnCount = menu.groups.length;

  return (
    <div className="flex flex-col gap-6 p-6 lg:flex-row lg:gap-0 lg:p-7">
      {/* Navigation link groups */}
      <div
        className={cn(
          "grid flex-1 gap-6 lg:pr-7",
          columnCount === 3 ? "grid-cols-3" : "grid-cols-2",
        )}
      >
        {menu.groups.map((group) => (
          <div key={group.heading} className="min-w-0">
            <p className="mb-2.5 px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-muted">
              {group.heading}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.label}>
                  <MegaMenuLink item={item} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Thin vertical separator */}
      <div
        aria-hidden="true"
        className="hidden w-px shrink-0 bg-border lg:block"
      />

      {/* Featured content panel (~33% width on desktop) */}
      <div className="lg:w-[33%] lg:shrink-0 lg:pl-7">
        <FeaturedPanel data={menu.featured} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
