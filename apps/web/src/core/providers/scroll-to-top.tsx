"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Determines whether a pathname effect run should reset scroll to the top.
 * Skips initial mount, same-pathname query updates, and hash-targeted navigations.
 */
export function shouldResetScrollOnNavigation(
  prevPathname: string | null,
  nextPathname: string,
  hash: string,
): boolean {
  if (prevPathname === null) return false;
  if (prevPathname === nextPathname) return false;
  if (hash.length > 0) return false;
  return true;
}

/**
 * Resets window scroll position immediately after client-side route transitions.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    const prevPathname = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    if (!shouldResetScrollOnNavigation(prevPathname, pathname, window.location.hash)) {
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const frameId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}
