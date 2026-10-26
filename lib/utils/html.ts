import parse from "html-react-parser";
import DOMPurify, {
  type ElementHook,
  type UponSanitizeElementHook,
} from "isomorphic-dompurify";
import type { ReactNode } from "react";

import { TRUSTED_EMBED_URL_REGEX } from "@/lib/constants/regex";

export function stripHtml(html: string | null | undefined): string {
  return (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const NEW_TAB_TARGET = "_blank";
const NEW_TAB_REL = "noopener noreferrer nofollow";

// Links from the admin editor open in a new tab. Only "_blank" is kept, and it
// always gets a safe rel so the opened page can't control the blog tab.
const secureLinkTarget: ElementHook = (node) => {
  if (node.tagName !== "A" || !node.hasAttribute("target")) return;

  if (node.getAttribute("target") === NEW_TAB_TARGET) {
    node.setAttribute("rel", NEW_TAB_REL);
  } else {
    node.removeAttribute("target");
  }
};

/** Sanitizes untrusted HTML; returns "" when there is no visible text. */
export function sanitizeHtml(html: string | null | undefined): string {
  if (!stripHtml(html)) return "";

  DOMPurify.addHook("afterSanitizeAttributes", secureLinkTarget);

  try {
    return DOMPurify.sanitize(html ?? "", { ADD_ATTR: ["target"] });
  } finally {
    DOMPurify.removeHook("afterSanitizeAttributes", secureLinkTarget);
  }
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
 * Links keep target="_blank" (with a safe rel) so readers stay on the blog.
 */
export function sanitizeBlogHtml(html: string | null | undefined): string {
  if (!html?.trim()) return "";

  DOMPurify.addHook("uponSanitizeElement", removeUntrustedIframe);
  DOMPurify.addHook("afterSanitizeAttributes", secureLinkTarget);

  try {
    return DOMPurify.sanitize(html, {
      ADD_TAGS: ["iframe"],
      ADD_ATTR: [...EMBED_IFRAME_ATTRIBUTES, "target"],
    });
  } finally {
    DOMPurify.removeHook("uponSanitizeElement", removeUntrustedIframe);
    DOMPurify.removeHook("afterSanitizeAttributes", secureLinkTarget);
  }
}

/** Sanitizes blog HTML (keeping trusted video embeds) and converts it to React elements. */
export function renderBlogHtml(html: string | null | undefined): ReactNode {
  const sanitized = sanitizeBlogHtml(html);

  return sanitized ? parse(sanitized) : null;
}
