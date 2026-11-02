import { Download } from "lucide-react";

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { EmployerApplicationDetail } from "@/lib/types";
import { getFullName } from "@/lib/utils";

interface ApplicationResumeProps {
  application: EmployerApplicationDetail;
}

export function ApplicationResume({ application }: ApplicationResumeProps) {
  const fullName = getFullName(application.firstName, application.lastName);
  const contactLine = [
    application.location,
    application.email,
    application.phone,
  ]
    .filter(Boolean)
    .join("  |  ");

  return (
    <Card as="section" raised aria-labelledby="resume-heading">
      <CardHeader className="mb-4 flex items-center justify-between gap-3 text-body-md font-normal">
        <CardTitle id="resume-heading" className="text-heading-sm">
          Resume
        </CardTitle>
        <Button
          variant="link"
          size="sm"
          leadingIcon={<Download className="size-4" />}
        >
          Download PDF
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-border-subtle bg-muted p-5 text-body-sm">
          <div className="mb-4 text-center">
            <p className="text-heading-sm font-bold text-foreground uppercase">
              {fullName}
            </p>
            <p className="text-muted-foreground">{contactLine}</p>
          </div>

          <h3 className="border-b border-border pb-2 text-label-sm font-semibold text-muted-foreground uppercase">
            Experience
          </h3>
          <ul className="mb-4 flex flex-col gap-3 pt-3" role="list">
            {application.experience.map((role) => (
              <li key={role.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-foreground">
                    {role.title} — {role.companyName}
                  </p>
                  <span className="text-caption text-muted-foreground">
                    {role.periodLabel}
                  </span>
                </div>
                <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <h3 className="border-b border-border pb-2 text-label-sm font-semibold text-muted-foreground uppercase">
            Education
          </h3>
          <ul className="flex flex-col gap-2 pt-3" role="list">
            {application.education.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <p className="font-semibold text-foreground">
                  {entry.degree} — {entry.institution}
                </p>
                <span className="text-caption text-muted-foreground">
                  {entry.graduatedLabel}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
