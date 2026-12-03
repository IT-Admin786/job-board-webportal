import * as React from "react";

const DEFAULT_MOBILE_BREAKPOINT = "48rem";

interface UseIsMobileOptions {
  /** Widths below this CSS length count as mobile; use `rem` to match Tailwind breakpoints. */
  breakpoint?: string;
}

export function useIsMobile({
  breakpoint = DEFAULT_MOBILE_BREAKPOINT,
}: UseIsMobileOptions = {}) {
  const mediaQuery = `(width < ${breakpoint})`;

  const subscribe = React.useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(mediaQuery);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [mediaQuery],
  );

  const getSnapshot = React.useCallback(
    () => window.matchMedia(mediaQuery).matches,
    [mediaQuery],
  );

  return React.useSyncExternalStore(subscribe, getSnapshot, () => false);
}
