"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);

  return () => window.removeEventListener("hashchange", onChange);
}

const getHash = () => window.location.hash.slice(1);

const getServerHash = () => "";

interface SetHashOptions {
  /** Push a new history entry, so Back returns to the previous hash. */
  addHistoryEntry?: boolean;
}

/**
 * The URL hash without "#", empty on the server. Setting it doesn't scroll and,
 * by default, replaces the history entry, so it suits state like the open tab.
 */
export function useLocationHash() {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);

  const setHash = useCallback(
    (value: string, { addHistoryEntry = false }: SetHashOptions = {}) => {
      if (addHistoryEntry) {
        window.history.pushState(window.history.state, "", `#${value}`);
      } else {
        window.history.replaceState(window.history.state, "", `#${value}`);
      }
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    },
    [],
  );

  return [hash, setHash] as const;
}
