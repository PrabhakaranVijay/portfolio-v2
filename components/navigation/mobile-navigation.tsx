"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { CurvyBox } from "@/components/background/hero-background";
import { cn } from "@/lib/utils";
import {
  CTA_LINK,
  MEGA_MENUS,
  PRIMARY_NAV_ITEMS,
  SOCIAL_LINKS,
  type MegaMenuId,
  type NavLinkItem,
} from "./nav-config";
import { NavIcon } from "./nav-icon";
import { useNavigation } from "./navigation-provider";

function MobileMenuLink({
  item,
  onNavigate,
}: {
  item: NavLinkItem;
  onNavigate: () => void;
}) {
  const content = (
    <>
      <span className="flex size-8 shrink-0 items-center justify-center border border-border bg-surface text-foreground-muted">
        <NavIcon name={item.icon} className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          <span>{item.label}</span>
          {item.external && (
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 text-foreground-muted"
            />
          )}
        </span>
        {item.description && (
          <span className="mt-0.5 block text-xs text-foreground-muted">
            {item.description}
          </span>
        )}
      </span>
    </>
  );

  const className =
    "flex min-h-11 items-start gap-3 rounded-lg px-2 py-2.5 transition-colors active:bg-surface-elevated";

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onNavigate} className={className}>
      {content}
    </Link>
  );
}

export function MobileNavigation() {
  const { mobileOpen, closeAll } = useNavigation();
  const [expandedGroup, setExpandedGroup] = useState<MegaMenuId | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const toggleAccordion = (id: MegaMenuId) => {
    setExpandedGroup((prev) => (prev === id ? null : id));
  };

  return (
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          id="mobile-navigation-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: shouldReduceMotion ? 0.08 : 0.18, ease: "easeOut" }}
          className="fixed inset-x-0 top-16 bottom-0 z-[100] h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background md:hidden"
        >
          <nav
            aria-label="Mobile primary navigation"
            className="mx-auto flex min-h-full w-full max-w-[1335px] flex-col justify-between px-5 py-6"
          >
            <div className="space-y-2">
              {PRIMARY_NAV_ITEMS.map((item) => {
                if (!item.menuId) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href ?? "/"}
                      onClick={closeAll}
                      className="flex min-h-12 items-center justify-between rounded-lg border border-transparent px-3 text-base font-medium text-foreground transition-colors hover:bg-surface-elevated"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 text-foreground-muted"
                      />
                    </Link>
                  );
                }

                const menuId = item.menuId;
                const menu = MEGA_MENUS[menuId];
                const isExpanded = expandedGroup === menuId;

                return (
                  <div
                    key={item.id}
                    className="relative border border-border bg-surface/60"
                  >
                    <CurvyBox className="inset-0 border-0" />
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`mobile-accordion-${menuId}`}
                      onClick={() => toggleAccordion(menuId)}
                      className="flex min-h-12 w-full items-center justify-between px-3.5 py-3 text-left text-base font-medium text-foreground"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-4 text-foreground-muted transition-transform duration-200",
                          isExpanded && "rotate-180 text-accent",
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`mobile-accordion-${menuId}`}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: shouldReduceMotion ? 0.05 : 0.2,
                            ease: "easeOut",
                          }}
                          className="overflow-hidden border-t border-border"
                        >
                          <div className="space-y-4 px-3 py-3">
                            {menu.groups.map((group) => (
                              <div key={group.heading}>
                                <p className="mb-1.5 px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-muted">
                                  {group.heading}
                                </p>
                                <div className="space-y-0.5">
                                  {group.items.map((linkItem) => (
                                    <MobileMenuLink
                                      key={linkItem.label}
                                      item={linkItem}
                                      onNavigate={closeAll}
                                    />
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-4">
                <Link
                  href={CTA_LINK.href}
                  onClick={closeAll}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  <span>{CTA_LINK.label}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Bottom social links */}
            <div className="mt-8 border-t border-border pt-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground-muted">
                Find Me Online
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SOCIAL_LINKS.map((social) => {
                  const inner = (
                    <>
                      <NavIcon name={social.icon} className="size-4" />
                      <span>{social.label}</span>
                    </>
                  );

                  const cls =
                    "flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-foreground-muted transition-colors hover:text-foreground";

                  if (social.external) {
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeAll}
                        className={cls}
                      >
                        {inner}
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={social.label}
                      href={social.href}
                      onClick={closeAll}
                      className={cls}
                    >
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
