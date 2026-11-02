import { useEffect, useState } from "react";

type UseDebounce = {
  value: string;
  delay?: number;
  callback?: (value: string) => void;
};

/** Returns `value` trimmed, once it has stopped changing for `delay` ms. */
export function useDebounce({
  value,
  delay = 300,
  callback,
}: UseDebounce): string {
  const [debouncedValue, setDebouncedValue] = useState(value.trim());

  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmedValue = value.trim();
      setDebouncedValue(trimmedValue);
      callback?.(trimmedValue);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay, callback]);

  return debouncedValue;
}
