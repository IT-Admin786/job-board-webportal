import { AlertTriangle, ArrowRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import { LEGAL_DRAFT_NOTICE, LEGAL_LAST_UPDATED, PATHS } from "@/lib/constants";
import type { LegalRelatedDocument, LegalSection } from "@/lib/types";

interface LegalDocumentProps {
  title: string;
  intro: string;
  sections: LegalSection[];
  relatedDocuments: LegalRelatedDocument[];
}

export function LegalDocument({
  title,
  intro,
  sections,
  relatedDocuments,
}: LegalDocumentProps) {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label={title}
      >
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-caption text-muted-foreground">
            <li>
              <Link href={PATHS.HOME} className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li>Legal</li>
            <li aria-hidden="true">&gt;</li>
            <li aria-current="page" className="font-medium text-primary">
              {title}
            </li>
          </ol>
        </nav>

        <h1 className="text-heading-lg font-bold">{title}</h1>

        <p
          role="note"
          className="flex items-start gap-2 rounded-lg bg-warning-subtle p-3 text-body-md text-warning-subtle-foreground"
        >
          <AlertTriangle
            size={16}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          {LEGAL_DRAFT_NOTICE}
        </p>

        <div className="flex flex-col gap-2">
          <p className="text-body-md text-muted-foreground">{intro}</p>
          <p className="text-caption text-muted-foreground">
            {LEGAL_LAST_UPDATED}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          <aside className="hidden lg:block">
            <nav
              aria-label="Table of contents"
              className="sticky top-24 flex flex-col gap-1"
            >
              <p className="mb-2 text-label-sm font-semibold uppercase text-muted-foreground">
                Table of Contents
              </p>
              {sections.map((section, index) => (
                <Link
                  key={section.title}
                  href={`#section-${index + 1}` as Route}
                  className="text-caption text-primary hover:underline"
                >
                  {index + 1}. {section.title}
                </Link>
              ))}
            </nav>
          </aside>

          <article className="flex flex-col gap-8 lg:col-span-3">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`section-${index + 1}`}
                className="flex flex-col gap-2"
              >
                <h2 className="text-heading-sm font-bold">
                  {index + 1}. {section.title}
                </h2>
                <p className="text-body-md text-muted-foreground">
                  {section.body}
                </p>
              </section>
            ))}
          </article>
        </div>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Related documents"
      >
        <div className="flex items-center justify-between">
          <CardHeader>Related Documents</CardHeader>
          <div className="flex items-center gap-4">
            <Button variant="link" size="sm">
              Print this page
            </Button>
            <Button variant="link" size="sm">
              Download PDF
            </Button>
          </div>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3" role="list">
          {relatedDocuments.map((document) => (
            <li key={document.title}>
              <Card className="flex h-full flex-col gap-2">
                <CardTitle className="text-body-md">{document.title}</CardTitle>
                <p className="text-caption text-muted-foreground">
                  {document.description}
                </p>
                <Button
                  href={document.href}
                  variant="link"
                  size="sm"
                  className="self-start"
                  trailingIcon={<ArrowRight size={12} aria-hidden="true" />}
                >
                  View Document
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
