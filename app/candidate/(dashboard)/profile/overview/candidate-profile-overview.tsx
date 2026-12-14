"use client";

import Link from "next/link";
import { Suspense } from "react";

import { Avatar, Button, Card, CardTitle } from "@/components/ui";

import { FALLBACK_VALUE, PATHS } from "@/lib/constants";
import type { ApiContactDocument } from "@/lib/schemas";
import { formatPhoneNumber, getFullName } from "@/lib/utils";
import { useAuth } from "@/hooks";
import { CandidateProfileCompletionCard } from "./candidate-profile-completion-card";
import { CandidateProfileCompletionSection } from "./candidate-profile-completion-section";
import { CandidateProfileFactList } from "./candidate-profile-fact-list";
import { CandidateProfileResumeCard } from "./candidate-profile-resume-card";
import { CandidateProfileResumeSection } from "./candidate-profile-resume-section";
import { CandidateProfileUnavailableCard } from "./candidate-profile-unavailable-card";

interface CandidateProfileOverviewProps {
  documentsPromise: Promise<ApiPaginationResponse<ApiContactDocument[]>>;
}

export function CandidateProfileOverview({
  documentsPromise,
}: CandidateProfileOverviewProps) {
  const contact = useAuth({ key: "contact" });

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

  const contactFacts = [
    { label: "Email Address", value: email ?? FALLBACK_VALUE },
    {
      label: "Phone Number",
      value: mobile === undefined ? FALLBACK_VALUE : formatPhoneNumber(mobile),
    },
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
          </div>
          <Button variant="secondary" size="sm" disabled>
            Edit Profile
          </Button>
        </Card>

        <Suspense
          fallback={
            <CandidateProfileCompletionCard
              completionPercent={0}
              isLoading
              isError={false}
            />
          }
        >
          <CandidateProfileCompletionSection
            documentsPromise={documentsPromise}
            isContactComplete={email !== undefined && mobile !== undefined}
          />
        </Suspense>

        <Card as="section" padded="md">
          <CardTitle as="h2" size="md">
            Contact Information
          </CardTitle>
          <CandidateProfileFactList facts={contactFacts} />
        </Card>

        <CandidateProfileUnavailableCard title="Skills & Expertise" />
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <CandidateProfileUnavailableCard title="Work Experience" />

        <CandidateProfileUnavailableCard title="Education" />

        <Suspense
          fallback={<CandidateProfileResumeCard isLoading isError={false} />}
        >
          <CandidateProfileResumeSection documentsPromise={documentsPromise} />
        </Suspense>

        <CandidateProfileUnavailableCard title="Job Preferences" />
      </div>
    </div>
  );
}
