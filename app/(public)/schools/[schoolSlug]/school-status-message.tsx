import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/common";
import { Card } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SchoolStatusMessageProps {
  /** Decorative icon shown above the heading. */
  icon: ReactNode;
  tone: "primary" | "danger";
  /** Short status label above the heading, e.g. "404". */
  eyebrow: string;
  /** Last breadcrumb item, e.g. "Not found". */
  breadcrumbLabel: string;
  title: string;
  description: string;
  /** Buttons for the next step; the first should be the main one. */
  actions: ReactNode;
  /** Extra help below the actions, such as a search form. */
  children?: ReactNode;
}

const ICON_TONE_CLASS_NAMES = {
  primary: "bg-primary-subtle text-primary",
  danger: "bg-destructive-subtle text-destructive",
} satisfies Record<SchoolStatusMessageProps["tone"], string>;

/** Full-page message for a school that can't be shown, keeping the reader inside the schools section. */
export function SchoolStatusMessage({
  icon,
  tone,
  eyebrow,
  breadcrumbLabel,
  title,
  description,
  actions,
  children,
}: SchoolStatusMessageProps) {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
      <div className="mx-auto flex w-full max-w-app flex-1 flex-col gap-6 p-6">
        <Breadcrumb
          items={[
            { label: "Home", href: PATHS.HOME },
            { label: "Schools", href: PATHS.SCHOOLS.LIST },
            { label: breadcrumbLabel },
          ]}
        />

        <section
          aria-labelledby="school-status-heading"
          className="flex justify-center py-6 sm:py-16"
        >
          <Card
            align="center"
            className="w-full max-w-2xl gap-6 px-6 py-10 sm:px-10"
          >
            <span
              className={cn(
                "flex size-16 items-center justify-center rounded-full",
                ICON_TONE_CLASS_NAMES[tone],
              )}
            >
              {icon}
            </span>

            <header className="flex flex-col items-center gap-2">
              <p className="text-label-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {eyebrow}
              </p>
              <h1
                id="school-status-heading"
                className="text-heading-lg font-bold text-foreground"
              >
                {title}
              </h1>
              <p className="max-w-lg text-body-md text-muted-foreground">
                {description}
              </p>
            </header>

            <div className="flex flex-wrap justify-center gap-3">{actions}</div>

            {children && (
              <div className="flex w-full max-w-lg flex-col gap-3 border-t border-border pt-6">
                {children}
              </div>
            )}
          </Card>
        </section>
      </div>
    </main>
  );
}
