import { ALLOWED_KEYS } from "@/lib/constants/validation";

export const preventKeys = (
  e: React.KeyboardEvent<HTMLElement>,
  keys: string[],
) => {
  if (keys.includes(e.key)) {
    e.preventDefault();
  }
};

export const lengthLimitingFilter = (
  value: string,
  setValue: (value: string) => void,
  length: number,
) => {
  if (value.length > length) {
    setValue(value.slice(0, length));
  } else {
    setValue(value);
  }
};

export function filterNullishFromRecord(
  record: Record<string, unknown>,
): Record<string, unknown> {
  const newRecord: Record<string, unknown> = {};
  Object.entries(record).forEach(([key, value]) => {
    const isArrayEmpty = Array.isArray(value) ? value.length === 0 : false;

    if (
      value !== undefined &&
      value !== null &&
      !isArrayEmpty &&
      value !== ""
    ) {
      newRecord[key] = value;
    }
  });

  return newRecord;
}

export function isIgnoredKey(e: React.KeyboardEvent<HTMLInputElement>) {
  return e.ctrlKey || e.metaKey || e.altKey || ALLOWED_KEYS.has(e.key);
}
