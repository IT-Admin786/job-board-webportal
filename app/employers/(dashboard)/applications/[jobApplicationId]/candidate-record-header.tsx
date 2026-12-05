"use client";

import { Copy, Link, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

import { ActionMenu } from "@/components/common";
import { ApplicationStatusBadge } from "@/components/employer";
import { Avatar, Button, Card } from "@/components/ui";

import {
  DateFormat,
  HTTPS_REGEX,
  NOT_RATED_LABEL,
  UNASSIGNED_LABEL,
} from "@/lib/constants";
import { ApiApplicantDetails } from "@/lib/schemas";
import { JobApplicationStatusEnum } from "@/lib/types";
import {
  getApplicantName,
  getGmailComposeUrl,
  getPhoneCallUrl,
  pluralize,
  safeDateFormat,
} from "@/lib/utils";
import { DispositionActionButtons } from "./disposition-action-buttons";

interface CandidateRecordHeaderProps {
  application: ApiApplicantDetails;
  pendingStatus?: JobApplicationStatusEnum;
  onAction: (status: JobApplicationStatusEnum) => void;
  onAddNote: () => void;
  onViewActivity: () => void;
}

export function CandidateRecordHeader({
  application,
  pendingStatus,
  onAction,
  onAddNote,
  onViewActivity,
}: CandidateRecordHeaderProps) {
  const name = getApplicantName(application);
  const location = [application.city, application.state]
    .filter(Boolean)
    .join(", ");
  const summary = [
    location,
    application.yearsOfExperience == null
      ? null
      : pluralize({
          length: application.yearsOfExperience,
          singular: "year experience",
          plural: "years experience",
          empty: "Less than a year experience",
          showCount: true,
        }),
    `Applied ${safeDateFormat(application.appliedAt, DateFormat.DATE)}`,
  ].filter(Boolean);
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: application.email,
      href: application.email && getGmailComposeUrl(application.email),
    },
    {
      icon: Phone,
      label: "Phone",
      value: application.primaryMobile,
      href:
        application.primaryMobile && getPhoneCallUrl(application.primaryMobile),
    },
    {
      icon: Link,
      label: "LinkedIn",
      value: application.linkedinUrl?.replace(HTTPS_REGEX, ""),
      href: application.linkedinUrl,
    },
  ].filter(({ value, href }) => value && href);

  const reviewerName = application.reviewer
    ? getApplicantName(application.reviewer)
    : UNASSIGNED_LABEL;

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error(
        `Couldn't copy the ${label.toLowerCase()}. Copy it manually.`,
      );
    }
  };

  return (
    <Card
      as="header"
      padded="md"
      raised
      className="flex flex-wrap items-start justify-between gap-4 md:flex-nowrap"
    >
      <div className="contents md:flex md:min-w-0 md:flex-1 md:gap-4">
        <Avatar
          name={name}
          imageUrl={application.profilePicture ?? undefined}
          size={56}
          shape="rounded"
        />
        <div className="order-last flex w-full min-w-0 flex-col gap-1 md:order-none md:w-auto">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-heading-sm font-bold text-foreground">
              {name}
            </h2>
            <ApplicationStatusBadge status={application.status} />
          </div>
          <p className="text-body-sm text-foreground">
            Applied for {application.job.title}
          </p>
          <p className="text-body-sm text-muted-foreground">
            {location && (
              <MapPin
                className="mr-1 inline size-4 align-text-bottom"
                aria-hidden="true"
              />
            )}
            {summary.join(" · ")}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body-sm">
            <span className="text-muted-foreground">{NOT_RATED_LABEL}</span>
            <span className="text-muted-foreground">
              Reviewer:{" "}
              <span className="font-medium text-foreground">
                {reviewerName}
              </span>
            </span>
          </div>
          {contacts.length > 0 && (
            <ul
              className="mt-1 flex flex-col gap-x-4 sm:flex-row sm:flex-wrap"
              role="list"
            >
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <li
                  key={label}
                  className="flex min-w-0 items-center gap-1.5 text-body-sm"
                >
                  <Icon
                    className="size-4 shrink-0 text-muted-foreground md:hidden"
                    aria-hidden="true"
                  />
                  <a
                    href={href ?? undefined}
                    className="truncate font-medium text-primary hover:underline"
                    target={
                      href && HTTPS_REGEX.test(href) ? "_blank" : undefined
                    }
                    rel="noreferrer"
                  >
                    {value}
                  </a>
                  <Button
                    variant="tertiary"
                    size="icon-xs"
                    aria-label={`Copy ${label.toLowerCase()} ${value}`}
                    onClick={() => copy(label, value ?? "")}
                  >
                    <Copy className="size-3.5" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {application.status && (
          <DispositionActionButtons
            status={application.status}
            pendingStatus={pendingStatus}
            onAction={onAction}
            className="hidden md:flex"
          />
        )}
        <ActionMenu
          ariaLabel={`More actions for ${name}`}
          options={[
            { label: "Add team note", onClick: onAddNote },
            { label: "View activity", onClick: onViewActivity },
          ]}
        />
      </div>
    </Card>
  );
}
