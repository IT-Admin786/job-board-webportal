import { Link, Mail, MapPin, Phone } from "lucide-react";

import { ApplicationStatusBadge } from "@/components/employer";
import { Avatar, Card, CardContent, CardHeader } from "@/components/ui";

import { HTTPS_REGEX } from "@/lib/constants";
import { ApiApplicantDetails } from "@/lib/schemas";
import {
  getFullName,
  getGmailComposeUrl,
  getPhoneCallUrl,
  pluralize,
} from "@/lib/utils";

interface ApplicationHeaderProps {
  application: ApiApplicantDetails;
}

export function ApplicationHeader({ application }: ApplicationHeaderProps) {
  const fullName = getFullName(
    application.firstName ?? "",
    application.lastName,
  );
  const location = [application.city, application.state]
    .filter(Boolean)
    .join(", ");
  const contacts = [
    {
      icon: Mail,
      label: application.email,
      href: application.email && getGmailComposeUrl(application.email),
    },
    {
      icon: Phone,
      label: application.primaryMobile,
      href:
        application.primaryMobile && getPhoneCallUrl(application.primaryMobile),
    },
    {
      icon: Phone,
      label: application.alternateMobile,
      href:
        application.alternateMobile &&
        getPhoneCallUrl(application.alternateMobile),
    },
    {
      icon: Link,
      label: application.linkedinUrl?.replace(HTTPS_REGEX, ""),
      href: application.linkedinUrl,
    },
  ].filter(({ label, href }) => label && href);

  return (
    <Card as="section" padded="md" raised aria-label={`${fullName} profile`}>
      <CardHeader className="flex flex-wrap items-start gap-4 text-body-md font-normal">
        <Avatar
          name={fullName}
          imageUrl={application.profilePicture ?? undefined}
          size={64}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 className="text-heading-lg font-bold text-foreground">
            {fullName}
          </h2>
          <p className="text-muted-foreground">
            Applied for {application.job.title}
          </p>
          <p className="flex flex-wrap items-center gap-3 text-body-sm text-muted-foreground">
            {location && (
              <span className="flex items-center gap-1">
                <MapPin
                  className="size-4 text-destructive"
                  aria-hidden="true"
                />
                {location}
              </span>
            )}
            {application.yearsOfExperience != null && (
              <span>
                {pluralize({
                  length: application.yearsOfExperience,
                  singular: "year",
                  plural: "years",
                  showCount: true,
                })}{" "}
                experience
              </span>
            )}
          </p>
        </div>
        <ApplicationStatusBadge status={application.status} />
      </CardHeader>

      {contacts.length > 0 && (
        <CardContent className="mt-4 border-t border-border-subtle pt-4">
          <ul
            className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm"
            role="list"
          >
            {contacts.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex min-w-0 items-center gap-1.5">
                <Icon
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <a
                  href={href ?? undefined}
                  className="break-all text-primary hover:underline"
                  target={href && HTTPS_REGEX.test(href) ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </CardContent>
      )}
    </Card>
  );
}
