import { Globe, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";

import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  XLogoIcon,
  YoutubeIcon,
} from "@/components/icons";
import { Card, CardHeader, CardTitle } from "@/components/ui";

import type { ApiSchoolPublic } from "@/lib/schemas";
import type { SchoolContactChannel, SchoolSocialPlatform } from "@/lib/types";
import { getSchoolContactLinks, getSchoolSocialLinks } from "@/lib/utils";

interface SchoolContactProps {
  school: ApiSchoolPublic;
}

const CONTACT_ICONS: Record<SchoolContactChannel, ReactNode> = {
  Website: <Globe size={16} aria-hidden="true" />,
  Email: <Mail size={16} aria-hidden="true" />,
  Phone: <Phone size={16} aria-hidden="true" />,
};

const SOCIAL_ICONS: Record<SchoolSocialPlatform, ReactNode> = {
  Facebook: <FacebookIcon size={18} />,
  Instagram: <InstagramIcon size={18} />,
  LinkedIn: <LinkedinIcon size={18} color="currentColor" />,
  X: <XLogoIcon size={16} />,
  YouTube: <YoutubeIcon size={18} />,
};

export function SchoolContact({ school }: SchoolContactProps) {
  const socialLinks = getSchoolSocialLinks(school);
  const contactItems = getSchoolContactLinks(school);

  if (contactItems.length === 0 && socialLinks.length === 0) return null;

  return (
    <Card as="section" aria-labelledby="school-contact-heading">
      <CardHeader className="mb-3">
        <CardTitle id="school-contact-heading" as="h2" size="md">
          Contact
        </CardTitle>
      </CardHeader>

      {contactItems.length > 0 && (
        <dl className="flex flex-col gap-3">
          {contactItems.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary">
                {CONTACT_ICONS[item.label]}
              </span>
              <div className="flex min-w-0 flex-col">
                <dt className="text-caption text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="min-w-0">
                  <a
                    href={item.href}
                    {...(item.isExternal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="break-all text-body-md font-medium text-primary hover:underline"
                  >
                    {item.value}
                    {item.isExternal && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      )}

      {socialLinks.length > 0 && (
        <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
          <h3 className="text-body-sm font-medium text-muted-foreground">
            Follow {school.name}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${school.name} on ${link.label} (opens in a new tab)`}
                  className="inline-flex size-control-md items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {SOCIAL_ICONS[link.label]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
