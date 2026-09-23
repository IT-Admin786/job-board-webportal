import parse from "html-react-parser";
import DOMPurify from "isomorphic-dompurify";
import type { ReactNode } from "react";

export function stripHtml(html: string | null | undefined): string {
  return (html ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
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
