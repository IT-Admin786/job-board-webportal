import type { NumberedTermsSection, TermsSection } from "@/lib/types";

export function getTermsSectionText(section: TermsSection): string {
  return [
    section.title,
    section.summary,
    ...section.paragraphs,
    ...(section.points ?? []).flatMap(({ title, description }) => [
      title,
      description,
    ]),
  ].join(" ");
}

/** Sections matching the query, numbered by their position in the full list. */
export function filterTermsSections(
  sections: TermsSection[],
  query: string,
): NumberedTermsSection[] {
  const normalizedQuery = query.trim().toLowerCase();

  return sections.flatMap((section, index) =>
    normalizedQuery === "" ||
    getTermsSectionText(section).toLowerCase().includes(normalizedQuery)
      ? [{ ...section, number: index + 1 }]
      : [],
  );
}
