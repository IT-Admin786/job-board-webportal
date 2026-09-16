import { useEffect, useMemo, useRef } from "react";

/** Returns a stable, debounced wrapper around `callback` that delays invocation by `delayMs`. */
export function useDebouncedCallback<TArgs extends unknown[]>(
  callback: (..._args: TArgs) => void,
  delayMs: number,
) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return useMemo(() => {
    return (...args: TArgs) => {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => callbackRef.current(...args), delayMs);
    };
  }, [delayMs]);
}
