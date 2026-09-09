import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { ZodError } from "zod";

import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";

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
