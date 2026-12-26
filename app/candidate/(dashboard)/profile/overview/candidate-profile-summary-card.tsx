import { Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";

import { ProfilePhoto } from "@/components/profile";
import { Card } from "@/components/ui";

import { hasText } from "@/lib/utils";
import { CandidateProfileCompletionRing } from "./candidate-profile-completion-ring";

interface CandidateProfileSummaryCardProps {
  fullName: string;
  profileUrl?: string;
  email?: string;
  location?: string;
  completionPercent: number;
  /** The edit button for the photo and name. */
  action: ReactNode;
  children: ReactNode;
}

export function CandidateProfileSummaryCard({
  fullName,
  profileUrl,
  email,
  location,
  completionPercent,
  action,
  children,
}: CandidateProfileSummaryCardProps) {
  const completion = Math.min(100, Math.max(0, Math.round(completionPercent)));
  const contactDetails = [
    { icon: Mail, value: email },
    { icon: MapPin, value: location },
  ].filter(({ value }) => hasText(value));

  return (
    <Card as="section" padded="md" className="relative flex flex-col gap-6">
      <div className="absolute top-5 right-5">{action}</div>
      <div className="flex flex-col items-center gap-3 text-center">
        <CandidateProfileCompletionRing completion={completion}>
          <ProfilePhoto fullName={fullName} profileUrl={profileUrl} />
        </CandidateProfileCompletionRing>
        <h2 className="text-heading-sm font-semibold wrap-break-word text-primary">
          {fullName}
        </h2>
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
      </div>

      {children}
    </Card>
  );
}
