import { Info } from "lucide-react";

import { CardTitle } from "@/components/ui";

import type { NumberedTermsSection } from "@/lib/types";

interface TermsSectionContentProps {
  section: NumberedTermsSection;
}

export function TermsSectionContent({ section }: TermsSectionContentProps) {
  const titleId = `${section.id}-title`;

  return (
    <section
      id={section.id}
      aria-labelledby={titleId}
      className="flex scroll-mt-sticky-content flex-col gap-3 border-b border-border py-6 first:pt-0 last:border-b-0 last:pb-0"
    >
      <CardTitle as="h2" id={titleId}>
        {section.number}. {section.title}
      </CardTitle>

      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-body-md text-muted-foreground">
          {paragraph}
        </p>
      ))}

      {section.points?.map((point) => (
        <div key={point.title} className="flex flex-col gap-1">
          <h3 className="text-body-md font-semibold text-foreground">
            {point.title}
          </h3>
          <p className="text-body-md text-muted-foreground">
            {point.description}
          </p>
        </div>
      ))}

      <div className="flex gap-3 rounded-lg border border-info-100 bg-info-subtle p-4 text-info-subtle-foreground">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <div className="flex flex-col gap-1">
          <p className="text-body-sm font-semibold">In plain English</p>
          <p className="text-body-sm">{section.summary}</p>
        </div>
      </div>
    </section>
  );
}
