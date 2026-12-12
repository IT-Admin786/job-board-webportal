"use client";

import { Check, MapPin, X } from "lucide-react";
import Link from "next/link";

import { Avatar, Badge, Button, Card, CardTitle } from "@/components/ui";

import {
  CANDIDATE_PROFILE_OVERVIEW_PLACEHOLDER,
  FALLBACK_VALUE,
  PATHS,
} from "@/lib/constants";
import {
  ContactDocumentTypeEnum,
  type CandidateProfileChecklistItem,
} from "@/lib/types";
import { cn, formatPhoneNumber, getFullName } from "@/lib/utils";
import { useAuth, useContactDocuments } from "@/hooks";
import { CandidateProfileFactList } from "./candidate-profile-fact-list";
import { CandidateProfileResumeCard } from "./candidate-profile-resume-card";

const {
  headline,
  location,
  contactFacts: placeholderContactFacts,
  checklist: placeholderChecklist,
  skills,
  experience,
  education,
  preferenceSummary,
} = CANDIDATE_PROFILE_OVERVIEW_PLACEHOLDER;

export function CandidateProfileOverview() {
  const contact = useAuth({ key: "contact" });
  const { documents, isLoading, isError } = useContactDocuments();

  if (contact == null) {
    return (
      <Card padded="md" className="flex flex-col items-start gap-3">
        <p className="text-body-md text-foreground">
          Your profile couldn&apos;t be loaded. Sign in again to continue.
        </p>
        <Button asChild>
          <Link href={PATHS.CANDIDATE.SIGN_IN}>Sign In</Link>
        </Button>
      </Card>
    );
  }

  const fullName = getFullName(contact.firstName, contact.lastName).trim();
  const email = contact.emails.at(0)?.email;
  const mobile = contact.mobiles
    .map((item) => item.mobile)
    .find((value): value is string => value != null && value !== "");
  const resume = documents.find(
    ({ type }) => type === ContactDocumentTypeEnum.RESUME,
  );

  const checklist: CandidateProfileChecklistItem[] = [
    {
      id: "contact",
      label: "Contact Information",
      isComplete: email !== undefined && mobile !== undefined,
    },
    {
      id: "resume",
      label: "Resume uploaded",
      isComplete: resume !== undefined,
    },
    ...placeholderChecklist,
  ];
  const completionPercent = Math.round(
    (checklist.filter(({ isComplete }) => isComplete).length /
      checklist.length) *
      100,
  );

  const contactFacts = [
    { label: "Email Address", value: email ?? FALLBACK_VALUE },
    {
      label: "Phone Number",
      value: mobile === undefined ? FALLBACK_VALUE : formatPhoneNumber(mobile),
    },
    ...placeholderContactFacts,
  ];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-6">
        <Card padded="md" className="flex items-center gap-4">
          <Avatar
            name={fullName}
            imageUrl={contact.profileUrl ?? undefined}
            size={72}
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-heading-lg font-bold text-foreground">
              {fullName}
            </h2>
            <p className="mt-1 text-body-sm text-muted-foreground">
              {headline}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-body-sm text-muted-foreground">
              <MapPin size={16} aria-hidden="true" />
              {location}
            </p>
          </div>
          <Button variant="secondary" size="sm" disabled>
            Edit Profile
          </Button>
        </Card>

        <Card as="section" padded="md">
          <CardTitle as="h2" size="md">
            Profile Completion
          </CardTitle>
          <div className="mt-4 flex items-center gap-3">
            <div
              role="progressbar"
              aria-label="Profile completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completionPercent}
              className="h-2 flex-1 overflow-hidden rounded-full bg-secondary"
            >
              <div
                className="h-full rounded-full bg-primary"
                style={{ inlineSize: `${completionPercent}%` }}
              />
            </div>
            <span className="text-body-sm font-medium whitespace-nowrap text-muted-foreground">
              {completionPercent}% Complete
            </span>
          </div>
          <ul className="mt-4 flex flex-col gap-2" role="list">
            {checklist.map(({ id, label, isComplete }) => (
              <li key={id} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex",
                    isComplete ? "text-success-600" : "text-muted-foreground",
                  )}
                >
                  {isComplete ? <Check size={16} /> : <X size={16} />}
                </span>
                <span
                  className={cn(
                    "text-body-sm",
                    isComplete ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card as="section" padded="md">
          <CardTitle as="h2" size="md">
            Contact Information
          </CardTitle>
          <CandidateProfileFactList facts={contactFacts} />
        </Card>

        <Card as="section" padded="md">
          <CardTitle as="h2" size="md">
            Skills &amp; Expertise
          </CardTitle>
          <ul className="mt-4 flex flex-wrap gap-2" role="list">
            {skills.map((skill) => (
              <li key={skill}>
                <Badge tone="info">{skill}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <Card as="section" padded="md">
          <CardTitle as="h2" size="md">
            Work Experience
          </CardTitle>
          <ol className="mt-4 flex flex-col gap-5" role="list">
            {experience.map((role) => (
              <li
                key={role.id}
                className="flex flex-col gap-1 border-l-2 border-border pl-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-body-md font-semibold text-foreground">
                    {role.title}
                  </h3>
                  <span className="text-body-sm whitespace-nowrap text-muted-foreground">
                    {role.startLabel} – {role.endLabel}
                  </span>
                </div>
                <p className="text-body-sm font-medium text-muted-foreground">
                  {role.companyName}
                  {role.location !== undefined && ` · ${role.location}`}
                </p>
                {role.description !== undefined && (
                  <p className="text-body-sm text-muted-foreground">
                    {role.description}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </Card>

        <Card as="section" padded="md">
          <CardTitle as="h2" size="md">
            Education
          </CardTitle>
          <ul className="mt-4 flex flex-col gap-5" role="list">
            {education.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-1 border-l-2 border-border pl-4"
              >
                <h3 className="text-body-md font-semibold text-foreground">
                  {entry.degree}
                </h3>
                <p className="text-body-sm font-medium text-muted-foreground">
                  {entry.institution}
                </p>
                <p className="text-body-sm whitespace-nowrap text-muted-foreground">
                  {entry.startLabel} – {entry.endLabel}
                </p>
              </li>
            ))}
          </ul>
        </Card>

        <CandidateProfileResumeCard
          resume={resume}
          isLoading={isLoading}
          isError={isError}
        />

        <Card as="section" padded="md">
          <CardTitle as="h2" size="md">
            Job Preferences
          </CardTitle>
          <CandidateProfileFactList facts={preferenceSummary} />
        </Card>
      </div>
    </div>
  );
}
