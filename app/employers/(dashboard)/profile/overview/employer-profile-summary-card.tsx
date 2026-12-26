import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { ProfilePhoto } from "@/components/profile";
import { Card } from "@/components/ui";

import { hasText } from "@/lib/utils";

interface EmployerProfileSummaryCardProps {
  fullName: string;
  profileUrl?: string;
  email?: string;
  phone?: string;
  jobTitle?: string;
  schoolName?: string;
  /** The school's public page; only verified schools have one. */
  schoolHref?: Route;
  /** The edit button for the photo and name. */
  action: ReactNode;
}

export function EmployerProfileSummaryCard({
  fullName,
  profileUrl,
  email,
  phone,
  jobTitle,
  schoolName,
  schoolHref,
  action,
}: EmployerProfileSummaryCardProps) {
  const hasJobTitle = hasText(jobTitle);
  const hasSchoolName = hasText(schoolName);
  const contactDetails = [
    { icon: Mail, value: email },
    { icon: Phone, value: phone },
  ].filter(({ value }) => hasText(value));

  return (
    <Card
      as="section"
      padded="md"
      aria-label="Profile summary"
      className="relative flex flex-col items-center gap-3 text-center"
    >
      <div className="absolute top-5 right-5">{action}</div>
      <ProfilePhoto fullName={fullName} profileUrl={profileUrl} />
      <h2 className="text-heading-sm font-semibold wrap-break-word text-primary">
        {fullName}
      </h2>
      {(hasJobTitle || hasSchoolName) && (
        <p className="text-body-sm wrap-break-word text-muted-foreground">
          {jobTitle}
          {hasJobTitle && hasSchoolName && " at "}
          {hasSchoolName &&
            (schoolHref === undefined ? (
              schoolName
            ) : (
              <Link
                href={schoolHref}
                className="inline-flex items-center gap-1 hover:text-foreground hover:underline"
              >
                {schoolName}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
        </p>
      )}
      {contactDetails.length > 0 && (
        <ul className="flex flex-col items-center gap-1">
          {contactDetails.map(({ icon: Icon, value }) => (
            <li
              key={value}
              className="flex max-w-full items-center gap-2 text-body-sm text-muted-foreground"
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{value}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
