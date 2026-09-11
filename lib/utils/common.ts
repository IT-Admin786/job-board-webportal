import { clsx, type ClassValue } from "clsx";
import { format, isValid, parse } from "date-fns";
import { extendTailwindMerge } from "tailwind-merge";
import { ZodError } from "zod";

import { DateFormat, DEFAULT_API_ERROR_MESSAGE, FALLBACK_VALUE } from "@/lib/constants";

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

export function removeDelimiters(
  value?: string,
  delimiter = "_",
  replaceWith = " ",
  fallback = FALLBACK_VALUE,
): string {
  return value ? value.replaceAll(delimiter, replaceWith) : fallback;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isDev() {
  return process.env.NODE_ENV === "development";
}

export const debugLog = {
  info: (...args: unknown[]) => isDev() && console.log(...args),
  warn: (...args: unknown[]) => isDev() && console.warn(...args),
  error: (...args: unknown[]) => isDev() && console.error(...args),
};

export function handleApiError<T = undefined>(e: unknown): ApiResponse<T> {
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
  fallback: string | null = FALLBACK_VALUE,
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
