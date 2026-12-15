import { clsx, type ClassValue } from "clsx";
import { format, isValid, parse, parseISO } from "date-fns";
import { extendTailwindMerge } from "tailwind-merge";
import { ZodError } from "zod";

import {
  DateFormat,
  DEFAULT_API_ERROR_MESSAGE,
  FALLBACK_VALUE,
  GMAIL_COMPOSE_URL,
} from "@/lib/constants/common";
import { PAGINATION_ELLIPSIS } from "@/lib/constants/common-components";
import { HTTPS_REGEX } from "@/lib/constants/regex";
import {
  ShareChannel,
  type PaginationRangeItem,
  type PluralizeOptions,
  type ShareTarget,
} from "@/lib/types";
import { env } from "@/env";

export const customTwMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: ["control-sm", "control-md", "control-lg", "control-textarea"],
    },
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

/** True when the value is a non-empty string, so `null`, `undefined` and `""` all count as missing. */
export function hasText(value?: string | null): value is string {
  return value !== undefined && value !== null && value !== "";
}

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

type GetGoogleMapSearchUrlParams = {
  latitude: number;
  longitude: number;
};

export function getGoogleMapSearchUrl({
  latitude,
  longitude,
}: GetGoogleMapSearchUrlParams): URL {
  return new URL(
    `${env.NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL}/?api=${env.NEXT_PUBLIC_GOOGLE_MAP_SEARCH_URL_VER}&query=${latitude},${longitude}`,
  );
}

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/** Splits a camelCase string into words and capitalizes each, e.g. "contractType" -> "Contract Type". */
export function capitalizeCamelCase(str: string): string {
  return str
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(" ")
    .map((word) => capitalize(word))
    .join(" ");
}

export function createQueryParams<T extends Record<string, unknown>>(
  params?: T,
  searchParams?: URLSearchParams,
) {
  const query = new URLSearchParams(searchParams);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    const isValueArray = Array.isArray(value);

    if (isValueArray) {
      query.delete(key);
      if (value.length > 0) {
        value.forEach((v) => {
          query.append(key, String(v));
        });
      }
    } else if (Boolean(value)) {
      query.set(key, String(value));
    } else {
      query.delete(key);
    }
  });
  return query;
}

export function removeDelimiters(
  value?: string,
  delimiter = "_",
  replaceWith = " ",
  fallback = FALLBACK_VALUE,
): string {
  return hasText(value) ? value.replaceAll(delimiter, replaceWith) : fallback;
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
  // eslint-disable-next-line no-console -- dev-only logger; isDev() keeps it out of production
  info: (...args: unknown[]) => isDev() && console.log(...args),
  warn: (...args: unknown[]) => isDev() && console.warn(...args),
  error: (...args: unknown[]) => isDev() && console.error(...args),
};

export function handleApiError(e: unknown) {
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

export function getApiMessage(response: Pick<ApiResponse, "message">): string {
  if (Array.isArray(response.message)) {
    const [firstMessage] = response.message;
    return hasText(firstMessage) ? firstMessage : DEFAULT_API_ERROR_MESSAGE;
  }

  return response.message;
}

type SafeDateFormatDateType = Date | string | number | null | undefined;
export function safeDateFormat(
  date: Date,
  dateFormat: DateFormat,
  fallback: string | null,
): string;
export function safeDateFormat(
  date: Date,
  dateFormat: DateFormat,
  fallback: undefined,
): string;
export function safeDateFormat(
  date: SafeDateFormatDateType,
  dateFormat: DateFormat,
  fallback: null,
): string | null;
export function safeDateFormat(
  date: SafeDateFormatDateType,
  dateFormat: DateFormat,
  fallback?: undefined,
): string;
export function safeDateFormat(
  date: SafeDateFormatDateType,
  dateFormat: DateFormat,
  fallback: string,
): string;
export function safeDateFormat(
  date: SafeDateFormatDateType,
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

/** Formats an ISO date-only string as "Jan 2024", or returns null when it's missing or invalid. */
export function formatMonthYear(date?: string | null) {
  return hasText(date)
    ? safeDateFormat(parseISO(date), DateFormat.MONTH_YEAR, null)
    : null;
}

/**
 * Pick the empty text, or the singular or plural form of a noun based on
 * `length`, optionally prefixed with the count.
 *
 * @example pluralize({ length: 1, singular: "Job", plural: "Jobs", empty: "No jobs" }) // "Job"
 * @example pluralize({ length: 3, singular: "Applicant", plural: "Applicants", empty: "No applicants", showCount: true }) // "3 Applicants"
 * @example pluralize({ length: 0, singular: "Open Role", plural: "Open Roles", empty: "No open roles", showCount: true }) // "No open roles"
 */
export const pluralize = (options: PluralizeOptions): string => {
  if (options.length === 0) {
    return options.empty;
  }

  const noun = options.length === 1 ? options.singular : options.plural;

  return options.showCount === true ? `${options.length} ${noun}` : noun;
};

/** "Yes", "No", or the fallback when the answer is missing. */
export function getYesNoLabel(value?: boolean | null) {
  if (value === null || value === undefined) {
    return FALLBACK_VALUE;
  }

  return value ? "Yes" : "No";
}

export function getFullName(firstName: string, lastName?: string | null) {
  return `${firstName} ${lastName ?? ""}`;
}

export function safeDateParse(
  dateString: string | null | undefined,
  dateFormat: DateFormat = DateFormat.DATE,
): Date | null {
  if (!hasText(dateString)) {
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

export function getPaginationRange(
  currentPage: number,
  totalPages: number,
  siblingCount = 1,
): PaginationRangeItem[] {
  const firstPage = 1;
  const lastPage = totalPages;
  const totalVisiblePages = siblingCount * 2 + 5;

  if (totalVisiblePages >= totalPages) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const leftSibling = Math.max(currentPage - siblingCount, firstPage);
  const rightSibling = Math.min(currentPage + siblingCount, lastPage);

  const showLeftEllipsis = leftSibling > firstPage + 1;
  const showRightEllipsis = rightSibling < lastPage - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRangeCount = siblingCount * 2 + 3;
    const leftRange = Array.from(
      { length: leftRangeCount },
      (_, index) => index + 1,
    );

    return [...leftRange, PAGINATION_ELLIPSIS, lastPage];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightRangeCount = siblingCount * 2 + 3;
    const rightRange = Array.from(
      { length: rightRangeCount },
      (_, index) => lastPage - rightRangeCount + index + 1,
    );

    return [firstPage, PAGINATION_ELLIPSIS, ...rightRange];
  }

  const middleRange = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, index) => leftSibling + index,
  );

  return [
    firstPage,
    PAGINATION_ELLIPSIS,
    ...middleRange,
    PAGINATION_ELLIPSIS,
    lastPage,
  ];
}

export function getShareChannelUrl(
  channel: ShareChannel,
  { title, url }: ShareTarget,
) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  switch (channel) {
    case ShareChannel.WHATSAPP:
      return `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
    case ShareChannel.FACEBOOK:
      return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    case ShareChannel.X:
      return `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
    case ShareChannel.LINKEDIN:
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    case ShareChannel.EMAIL:
      return `mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`${title}\n${url}`)}`;
  }
}

export function getAbsoluteUrl(path: string) {
  return new URL(path, window.location.origin).href;
}

export function getSchemaFieldName(fieldName?: string) {
  return fieldName ?? "This Field";
}

type FormArrayError = {
  hasErrors: boolean;
  errorMessage: string;
};

type GetArrayErrorOptions = {
  error:
    | {
        root?: {
          message?: string;
        };
        length?: number;
      }
    | undefined;
  fallback: string;
};

export function getFormArrayError({
  error,
  fallback,
}: GetArrayErrorOptions): FormArrayError {
  const message = error?.root?.message;

  return {
    hasErrors: hasText(message) || (error?.length ?? 0) > 0,
    errorMessage: message ?? fallback,
  };
}

/** Opens Gmail in the browser with a new email to `email`. */
export function getGmailComposeUrl(email: string) {
  return `${GMAIL_COMPOSE_URL}&to=${encodeURIComponent(email)}`;
}

/** A user-entered link as an absolute http(s) URL ("linkedin.com/in/jane" gets https://); undefined when it can't be one. */
export function getExternalUrl(value?: string | null) {
  const trimmed = value?.trim();
  if (!hasText(trimmed)) {
    return undefined;
  }

  try {
    const url = new URL(
      HTTPS_REGEX.test(trimmed) ? trimmed : `https://${trimmed}`,
    );
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}

/** Opens the device's calling app; formatting like "(555) 234-5678" is dropped. */
export function getPhoneCallUrl(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** "5551241000" → "555-124-1000"; anything that isn't 10 digits is returned as-is. */
export function formatPhoneNumber(phone: string) {
  return phone.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1-$2-$3");
}

/** A random item of a non-empty list. */
export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}
