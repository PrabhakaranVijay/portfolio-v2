"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import type { MegaMenuId } from "./nav-config";

interface NavigationContextValue {
  activeMenu: MegaMenuId | null;
  mobileOpen: boolean;
  openMenu: (id: MegaMenuId) => void;
  closeMenu: () => void;
  toggleMenu: (id: MegaMenuId) => void;
  scheduleOpenMenu: (id: MegaMenuId) => void;
  scheduleCloseMenu: () => void;
  cancelScheduledMenu: () => void;
  setMobileOpen: (open: boolean) => void;
  toggleMobile: () => void;
  closeAll: () => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

const HOVER_OPEN_DELAY_MS = 120;
const HOVER_CLOSE_DELAY_MS = 180;

export function NavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [activeMenu, setActiveMenu] = useState<MegaMenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMenu(null);
    setMobileOpen(false);
  }

  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (id: MegaMenuId) => {
      clearTimers();
      setActiveMenu(id);
    },
    [clearTimers],
  );

  const closeMenu = useCallback(() => {
    clearTimers();
    setActiveMenu(null);
  }, [clearTimers]);

  const toggleMenu = useCallback(
    (id: MegaMenuId) => {
      clearTimers();
      setActiveMenu((prev) => (prev === id ? null : id));
    },
    [clearTimers],
  );

  const scheduleOpenMenu = useCallback(
    (id: MegaMenuId) => {
      if (
        typeof window !== "undefined" &&
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }
      clearTimers();
      // If another menu is already open, switch immediately on hover
      if (activeMenu !== null) {
        setActiveMenu(id);
        return;
      }
      openTimerRef.current = setTimeout(() => {
        setActiveMenu(id);
      }, HOVER_OPEN_DELAY_MS);
    },
    [activeMenu, clearTimers],
  );

  const scheduleCloseMenu = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, HOVER_CLOSE_DELAY_MS);
  }, [clearTimers]);

  const cancelScheduledMenu = useCallback(() => {
    clearTimers();
  }, [clearTimers]);

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const closeAll = useCallback(() => {
    clearTimers();
    setActiveMenu(null);
    setMobileOpen(false);
  }, [clearTimers]);

  // Clear hover timers on route change
  useEffect(() => {
    clearTimers();
  }, [pathname, clearTimers]);

  // Close menus on Escape key
  useEffect(() => {
    if (!activeMenu && !mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMenu, mobileOpen, closeAll]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  // Cleanup timers on unmount
  useEffect(() => clearTimers, [clearTimers]);

  return (
    <NavigationContext.Provider
      value={{
        activeMenu,
        mobileOpen,
        openMenu,
        closeMenu,
        toggleMenu,
        scheduleOpenMenu,
        scheduleCloseMenu,
        cancelScheduledMenu,
        setMobileOpen,
        toggleMobile,
        closeAll,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return ctx;
}
