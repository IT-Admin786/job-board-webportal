import type { Metadata } from "next";

import { ContactForm } from "@/components/contact";
import { Card, CardHeader } from "@/components/ui";

import { CONTACT_DETAILS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Rolenaro team.",
};

export default function ContactUsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="primary"
        layout="banner"
        aria-label="Contact Rolenaro"
      >
        <div className="mx-auto flex w-full max-w-content flex-col gap-4 lg:items-center lg:text-center">
          <CardHeader className="text-heading-lg text-primary-foreground">
            Contact Us
          </CardHeader>
          <p className="text-body-md text-primary-foreground lg:max-w-xl">
            Have a question about a job, your application, or hiring with
            Rolenaro? We&apos;d love to hear from you.
          </p>
        </div>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Contact details and form"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <Card className="flex min-w-0 flex-1 flex-col gap-4">
            <CardHeader>Send Us a Message</CardHeader>
            <ContactForm />
          </Card>

          <Card as="aside" className="flex flex-col gap-4 lg:w-sm lg:shrink-0">
            <CardHeader>Get in Touch</CardHeader>
            <ul className="flex flex-col gap-4" role="list">
              {CONTACT_DETAILS.map((detail) => (
                <li key={detail.label} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary"
                  >
                    <detail.icon size={20} />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-body-sm text-muted-foreground">
                      {detail.label}
                    </span>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-body-md font-medium text-foreground hover:text-primary"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-body-md font-medium text-foreground">
                        {detail.value}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Card>
    </main>
  );
}
