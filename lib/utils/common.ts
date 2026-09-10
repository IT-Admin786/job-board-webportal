import { clsx, type ClassValue } from "clsx";
import { format, isValid, parse } from "date-fns";
import { extendTailwindMerge } from "tailwind-merge";
import { ZodError } from "zod";

import { DateFormat, DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";

export const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // Add your custom font size keys here
      "font-size": [
        "text-body-sm",
        "text-body-md",
        "text-body-lg",
        "text-heading-sm",
        "text-heading-md",
        "text-heading-lg",
        "text-label-sm",
        "text-label-md",
        "text-label-lg",
        "text-caption",
        "text-caption-sm",
        "text-caption-lg",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Removes delimiters from any delimited string (snake_case, kebab-case, camelCase)
 * and title-cases the result, e.g. "FULL_TIME" / "part-time" / "contractType" -> "Full Time".
 */
export function removeDelimiters(value?: string | null, fallback = "—"): string {
  if (!value) return fallback;

  const words = value
    // Split camelCase if present (e.g., "contractType" -> "contract Type")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    // Replace delimiters (hyphens, underscores, extra whitespace) with spaces
    .replace(/[-_\s]+/g, " ")
    .trim()
    .toLowerCase()
    .split(/\s+/);

  if (words.length === 0) return fallback;

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function isDev() {
  return process.env.NODE_ENV === "development";
}

export const debugLog = {
  info: (...args: unknown[]) => isDev() && console.log(...args),
  warn: (...args: unknown[]) => isDev() && console.warn(...args),
  error: (...args: unknown[]) => isDev() && console.error(...args),
};

export function handleApiError(e: unknown): ApiResponse {
  let message = DEFAULT_API_ERROR_MESSAGE;

  debugLog.error(e);
  if (e instanceof ZodError) {
    message = "Internal Server Error";
  }

  return {
    success: false,
    message: message,
  };
}

export function getApiMessage(response: ApiResponse<unknown>): string {
  if (Array.isArray(response.message)) {
    return response.message?.[0] || DEFAULT_API_ERROR_MESSAGE;
  }

  return response.message;
}

export function safeDateFormat(
  date: Date | string | number | null | undefined,
  dateFormat: DateFormat = DateFormat.DATE,
  fallback: string | null = "-",
): string | null {
  if (date === null || date === undefined || date === "") {
    return fallback;
  }

  const parsedDate = date instanceof Date ? date : new Date(date);

  if (!isValid(parsedDate)) {
    return fallback;
  }

  return format(parsedDate, dateFormat);
}

export function safeDateParse(
  dateString: string | null | undefined,
  dateFormat: DateFormat = DateFormat.DATE,
): Date | null {
  if (!dateString) {
    return null;
  }
  try {
    const parsedDate = parse(dateString, dateFormat, new Date());

    return isValid(parsedDate) ? parsedDate : null;
  } catch (e) {
    debugLog.error(e);
    return null;
  }
}
