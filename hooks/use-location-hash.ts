"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);

  return () => window.removeEventListener("hashchange", onChange);
}

const getHash = () => window.location.hash.slice(1);

const getServerHash = () => "";

/**
 * The URL hash without "#", empty on the server. Setting it replaces the
 * history entry and doesn't scroll, so it suits state like the open tab.
 */
export function useLocationHash() {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);

  const setHash = useCallback((value: string) => {
    window.history.replaceState(window.history.state, "", `#${value}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }, []);

  return [hash, setHash] as const;
}
