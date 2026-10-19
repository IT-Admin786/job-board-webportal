import parse from "html-react-parser";
import DOMPurify, { type UponSanitizeElementHook } from "isomorphic-dompurify";
import type { ReactNode } from "react";

import { TRUSTED_EMBED_URL_REGEX } from "@/lib/constants/regex";

export function stripHtml(html: string | null | undefined): string {
  return (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Sanitizes untrusted HTML; returns "" when there is no visible text. */
export function sanitizeHtml(html: string | null | undefined): string {
  if (!stripHtml(html)) return "";

  return DOMPurify.sanitize(html ?? "");
}

/** Sanitizes untrusted HTML and converts it to React elements; returns null when there is no visible text. */
export function renderHtml(html: string | null | undefined): ReactNode {
  const sanitized = sanitizeHtml(html);

  return sanitized ? parse(sanitized) : null;
}

const EMBED_IFRAME_ATTRIBUTES = [
  "allow",
  "allowfullscreen",
  "frameborder",
  "referrerpolicy",
];

const removeUntrustedIframe: UponSanitizeElementHook = (node, data) => {
  if (data.tagName !== "iframe") return;

  const src = (node as Element).getAttribute("src") ?? "";

  if (!TRUSTED_EMBED_URL_REGEX.test(src)) {
    node.parentNode?.removeChild(node);
  }
};

/**
 * Sanitizes blog HTML written in the admin portal. Unlike sanitizeHtml it keeps
 * iframes, but only YouTube and Vimeo player embeds; any other iframe is removed.
 */
export function sanitizeBlogHtml(html: string | null | undefined): string {
  if (!html?.trim()) return "";

  DOMPurify.addHook("uponSanitizeElement", removeUntrustedIframe);

  try {
    return DOMPurify.sanitize(html, {
      ADD_TAGS: ["iframe"],
      ADD_ATTR: EMBED_IFRAME_ATTRIBUTES,
    });
  } finally {
    DOMPurify.removeHook("uponSanitizeElement", removeUntrustedIframe);
  }
}

/** Sanitizes blog HTML (keeping trusted video embeds) and converts it to React elements. */
export function renderBlogHtml(html: string | null | undefined): ReactNode {
  const sanitized = sanitizeBlogHtml(html);

  return sanitized ? parse(sanitized) : null;
}
