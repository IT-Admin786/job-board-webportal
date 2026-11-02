import { Globe, Link, Mail, MapPin, Phone, Star } from "lucide-react";

import { ApplicationStatusBadge } from "@/components/employer";
import { Avatar, Card, CardContent, CardHeader } from "@/components/ui";

import { APPLICATION_RATING_MAX, HTTPS_REGEX } from "@/lib/constants";
import { EmployerApplicationDetail } from "@/lib/types";
import {
  cn,
  getFullName,
  getGmailComposeUrl,
  getPhoneCallUrl,
} from "@/lib/utils";

interface ApplicationHeaderProps {
  application: EmployerApplicationDetail;
}

export function ApplicationHeader({ application }: ApplicationHeaderProps) {
  const fullName = getFullName(application.firstName, application.lastName);
  const rating = application.rating ?? 0;
  const contacts = [
    {
      icon: Mail,
      label: application.email,
      href: getGmailComposeUrl(application.email),
    },
    {
      icon: Phone,
      label: application.phone,
      href: application.phone && getPhoneCallUrl(application.phone),
    },
    {
      icon: Link,
      label: application.linkedinUrl?.replace(HTTPS_REGEX, ""),
      href: application.linkedinUrl,
    },
    {
      icon: Globe,
      label: application.portfolioUrl?.replace(HTTPS_REGEX, ""),
      href: application.portfolioUrl,
    },
  ].filter(({ label, href }) => label && href);

  return (
    <Card as="section" raised aria-label={`${fullName} profile`}>
      <CardHeader className="flex flex-wrap items-start gap-4 text-body-md font-normal">
        <Avatar name={fullName} size={64} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 className="text-heading-lg font-bold text-foreground">
            {fullName}
          </h2>
          <p className="text-muted-foreground">{application.headline}</p>
          <p className="flex flex-wrap items-center gap-3 text-body-sm text-muted-foreground">
            {application.location && (
              <span className="flex items-center gap-1">
                <MapPin
                  className="size-4 text-destructive"
                  aria-hidden="true"
                />
                {application.location}
              </span>
            )}
            {application.experienceLabel && (
              <span>{application.experienceLabel}</span>
            )}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          {application.rating !== undefined && (
            <span
              className="flex gap-0.5"
              role="img"
              aria-label={`Rated ${rating} out of ${APPLICATION_RATING_MAX}`}
            >
              {Array.from({ length: APPLICATION_RATING_MAX }, (_, index) => (
                <Star
                  key={index}
                  className={cn(
                    "size-4",
                    index < rating
                      ? "fill-current text-warning"
                      : "text-border-strong",
                  )}
                  aria-hidden="true"
                />
              ))}
            </span>
          )}
          <ApplicationStatusBadge status={application.status} />
        </div>
      </CardHeader>

      <CardContent className="mt-5 border-t border-border-subtle pt-4">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm" role="list">
          {contacts.map(({ icon: Icon, label, href }) => (
            <li key={label} className="flex items-center gap-1.5">
              <Icon
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <a
                href={href}
                className="text-primary hover:underline"
                target={href && HTTPS_REGEX.test(href) ? "_blank" : undefined}
                rel="noreferrer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
