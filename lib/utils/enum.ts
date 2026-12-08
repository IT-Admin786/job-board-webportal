type EnumObject = Record<string, string | number>;

/**
 * Key/value pairs of an enum. Numeric enums also map each value back to its
 * key, so those reverse entries are left out.
 */
export function getEnumEntries<T extends EnumObject>(enumObject: T) {
  return Object.entries(enumObject).filter(([key]) =>
    Number.isNaN(Number(key)),
  ) as [Extract<keyof T, string>, T[keyof T]][];
}

/** Turns an enum key into a label, e.g. "ON_SITE" -> "On Site". */
export function formatEnumKey(key: string) {
  return key
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** Label of an enum value, built from its key; empty when it isn't a member. */
export function getEnumLabel<T extends EnumObject>(
  enumObject: T,
  value: T[keyof T] | null | undefined,
) {
  const key = getEnumEntries(enumObject).find(
    ([, enumValue]) => enumValue === value,
  )?.[0];

  return key ? formatEnumKey(key) : "";
}

/** Narrows an unknown value, such as a query param, to a member of a string enum. */
export function isEnumValue<T extends EnumObject>(
  enumObject: T,
  value: unknown,
): value is T[keyof T] {
  return getEnumEntries(enumObject).some(
    ([, enumValue]) => enumValue === value,
  );
}
