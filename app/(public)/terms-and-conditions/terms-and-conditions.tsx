"use client";

import { Printer, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Button,
  Card,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui";

import { TERMS_PDF_PATH, TERMS_SECTIONS } from "@/lib/constants";
import { filterTermsSections, pluralize } from "@/lib/utils";
import { useActiveSection } from "@/hooks";
import { TermsContentsNav } from "./terms-contents-nav";
import { TermsQuickSummary } from "./terms-quick-summary";
import { TermsSectionContent } from "./terms-section-content";

export function TermsAndConditions() {
  const [query, setQuery] = useState("");

  const visibleSections = useMemo(
    () => filterTermsSections(TERMS_SECTIONS, query),
    [query],
  );
  const visibleSectionIds = useMemo(
    () => visibleSections.map(({ id }) => id),
    [visibleSections],
  );
  const activeSectionId = useActiveSection(visibleSectionIds);
  const isSearching = query.trim() !== "";

  return (
    <>
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="muted"
        layout="banner"
        aria-labelledby="terms-title"
      >
        <div className="mx-auto flex w-full max-w-content flex-col items-center gap-4 text-center">
          <h1
            id="terms-title"
            className="text-heading-lg font-bold text-foreground"
          >
            Terms and Conditions
          </h1>
          <p className="max-w-lg text-body-md text-muted-foreground">
            Clear, transparent, and easy to understand. Please review our terms
            before using Rolenaro.
          </p>
          <search className="w-full max-w-lg print:hidden">
            <InputGroup>
              <InputGroupAddon>
                <Search aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search terms, clauses, or keywords..."
                aria-label="Search the Terms and Conditions"
              />
              {isSearching && (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                  >
                    <X aria-hidden="true" />
                  </InputGroupButton>
                </InputGroupAddon>
              )}
            </InputGroup>
          </search>
          <p aria-live="polite" className="sr-only">
            {isSearching &&
              pluralize({
                length: visibleSections.length,
                singular: "section matches",
                plural: "sections match",
                empty: "No sections match",
                showCount: true,
              })}
          </p>
          <Button
            asChild
            variant="ghost"
            size="sm"
            leadingIcon={<Printer aria-hidden="true" className="size-4" />}
            className="print:hidden"
          >
            <a href={TERMS_PDF_PATH} target="_blank" rel="noopener noreferrer">
              Print or save as PDF
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </Card>

      <div className="mx-auto flex w-full max-w-app flex-col gap-6 px-4 py-8 md:px-6 lg:flex-row lg:items-start">
        <TermsContentsNav
          sections={visibleSections}
          activeSectionId={activeSectionId}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-6 xl:flex-row-reverse xl:items-start">
          <TermsQuickSummary />

          <div className="flex min-w-0 flex-1 flex-col">
            <div
              aria-hidden="true"
              className="sticky top-header z-10 -mt-6 print:hidden"
            >
              <div className="h-6 bg-background" />
              <div className="h-5 rounded-t-xl border-x border-t border-border bg-card md:h-8" />
            </div>
            <Card
              padded="md"
              className="flex min-w-0 flex-1 flex-col rounded-t-none border-t-0 pt-0 md:p-8 md:pt-0"
            >
              {visibleSections.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-8 text-center">
                  <p className="text-body-md text-muted-foreground">
                    No sections match &ldquo;{query.trim()}&rdquo;.
                  </p>
                  <Button variant="secondary" onClick={() => setQuery("")}>
                    Clear search
                  </Button>
                </div>
              ) : (
                visibleSections.map((section) => (
                  <TermsSectionContent key={section.id} section={section} />
                ))
              )}
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
