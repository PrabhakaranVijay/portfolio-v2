"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CurvyBox } from "@/components/background/hero-background";
import { MEGA_MENUS } from "./nav-config";
import { MegaMenuContent } from "./mega-menu-content";
import { useNavigation } from "./navigation-provider";

export function MegaMenu() {
  const {
    activeMenu,
    closeMenu,
    cancelScheduledMenu,
    scheduleCloseMenu,
  } = useNavigation();
  const shouldReduceMotion = useReducedMotion();

  const currentMenu = activeMenu ? MEGA_MENUS[activeMenu] : null;

  return (
    <AnimatePresence>
      {currentMenu && (
        <motion.div
          key="mega-menu-shell"
          id={`mega-menu-${currentMenu.id}`}
          role="region"
          aria-label={`${currentMenu.label} menu`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: shouldReduceMotion ? 0.08 : 0.16, ease: "easeOut" }}
          onMouseEnter={cancelScheduledMenu}
          onMouseLeave={scheduleCloseMenu}
          className="absolute inset-x-0 top-full z-[100] hidden md:block"
        >
          <div className="mx-auto w-full max-w-[1335px]">
            <div className="relative max-h-[calc(100dvh-5rem)] overflow-y-auto border-x border-b border-border bg-surface shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
              <CurvyBox className="inset-0 border-t-0" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentMenu.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.05 : 0.12,
                    ease: "easeOut",
                  }}
                >
                  <MegaMenuContent menu={currentMenu} onNavigate={closeMenu} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
