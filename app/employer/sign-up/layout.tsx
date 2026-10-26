import Link from "next/link";
import type { ReactNode } from "react";

import { Logo } from "@/components/layout";

import {
  EMPLOYER_SIGN_UP_STATS,
  EMPLOYER_TESTIMONIAL,
  PATHS,
} from "@/lib/constants";

export default function EmployerSignUpLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex min-h-16 items-center justify-between gap-4 border-b border-border px-4 md:px-8">
        <div className="flex items-center gap-3">
          <Logo href={PATHS.HOME} />
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <span className="text-body-sm text-muted-foreground">
            for Employers
          </span>
        </div>
        <p className="flex items-center gap-2 text-body-sm">
          <span className="hidden text-muted-foreground sm:inline">
            Already have an account?
          </span>
          <Link
            href={PATHS.EMPLOYER.SIGN_IN}
            className="font-semibold text-primary hover:underline"
          >
            Sign In
          </Link>
        </p>
      </header>

      <div className="flex flex-1">
        <main className="flex flex-1 flex-col items-center px-6 pt-10 pb-16">
          <div className="flex w-full max-w-md flex-col">{children}</div>
        </main>

        <aside
          aria-label="Employer testimonial"
          className="hidden flex-1 flex-col justify-start gap-8 bg-muted p-10 lg:flex"
        >
          <figure className="flex max-w-lg flex-col gap-4">
            <span
              className="text-heading-lg font-bold text-primary"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <blockquote className="text-heading-sm font-medium text-foreground">
              &ldquo;{EMPLOYER_TESTIMONIAL.quote}&rdquo;
            </blockquote>
            <figcaption className="flex flex-col gap-1 text-body-md">
              <span className="font-semibold text-foreground">
                — {EMPLOYER_TESTIMONIAL.author}
              </span>
              <span className="text-muted-foreground">
                {EMPLOYER_TESTIMONIAL.organization}
              </span>
            </figcaption>
          </figure>

          <ul className="flex max-w-lg flex-wrap gap-3" role="list">
            {EMPLOYER_SIGN_UP_STATS.map((stat) => (
              <li
                key={stat}
                className="rounded-full bg-card px-3 py-2 text-body-sm font-medium text-foreground shadow-sm"
              >
                {stat}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
