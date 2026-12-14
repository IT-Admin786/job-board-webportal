import { CircleCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Logo } from "@/components/layout";

import { EMPLOYER_SIGN_UP_PROMO, PATHS } from "@/lib/constants";
import employerSignUpIllustration from "@/public/images/employer-sign-up-illustration.svg";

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

        <aside className="hidden flex-1 flex-col items-center justify-center gap-8 bg-muted p-10 lg:flex">
          <Image
            src={employerSignUpIllustration}
            alt="Employer reviewing verified candidates on a job board"
            className="h-auto w-full max-w-md"
            priority
          />

          <div className="flex max-w-md flex-col gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="text-heading-sm font-bold text-foreground">
                {EMPLOYER_SIGN_UP_PROMO.title}
              </h2>
              <p className="text-body-md text-muted-foreground">
                {EMPLOYER_SIGN_UP_PROMO.description}
              </p>
            </div>

            <ul className="flex flex-col gap-3" role="list">
              {EMPLOYER_SIGN_UP_PROMO.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-3 text-body-md font-medium text-foreground"
                >
                  <CircleCheck
                    size={20}
                    className="shrink-0 text-success"
                    aria-hidden="true"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
