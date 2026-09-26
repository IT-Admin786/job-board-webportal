import { CircleCheck } from "lucide-react";
import type { Metadata } from "next";

import { Button, Card, CardHeader } from "@/components/ui";

import { ABOUT_AUDIENCES, ABOUT_HIGHLIGHTS, PATHS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: "Rolenaro connects candidates with schools that value great work.",
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="primary"
        layout="banner"
        aria-label="About Rolenaro"
      >
        <div className="mx-auto flex w-full max-w-content flex-col gap-4 lg:items-center lg:text-center">
          <h1 className="text-heading-lg font-bold text-primary-foreground">
            About Rolenaro
          </h1>
          <p className="text-body-md text-primary-foreground lg:max-w-xl">
            We connect passionate educators and support staff with schools that
            value great work, so every student gets the support they deserve.
          </p>
        </div>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Our mission"
      >
        <CardHeader>Our Mission</CardHeader>
        <p className="text-body-md text-muted-foreground">
          Finding the right role should be simple. Rolenaro brings local job
          openings from schools and programs into one place, with the details
          that matter — pay, schedule, and benefits — shown up front. Whether you
          are starting your career or looking for your next step, we help you
          find work close to home that makes a real difference.
        </p>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Why Rolenaro"
      >
        <CardHeader>Why Rolenaro</CardHeader>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2" role="list">
          {ABOUT_HIGHLIGHTS.map((highlight) => (
            <li key={highlight.title}>
              <Card raised className="flex h-full flex-col gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary"
                >
                  <highlight.icon size={20} />
                </span>
                <h3 className="text-body-md font-semibold text-foreground">
                  {highlight.title}
                </h3>
                <p className="text-body-sm text-muted-foreground">
                  {highlight.description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Who we serve"
      >
        <CardHeader>Who We Serve</CardHeader>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {ABOUT_AUDIENCES.map((audience) => (
            <Card key={audience.title} className="flex flex-col gap-3">
              <h3 className="text-heading-sm font-semibold text-foreground">
                {audience.title}
              </h3>
              <ul className="flex flex-col gap-2" role="list">
                {audience.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-body-md text-muted-foreground"
                  >
                    <CircleCheck size={20} className="shrink-0 text-success-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="muted"
        layout="banner"
        aria-label="Get started"
      >
        <div className="mx-auto flex max-w-content flex-col items-center gap-3 text-center">
          <CardHeader>Ready to find your next role?</CardHeader>
          <p className="max-w-lg text-body-md text-muted-foreground">
            Explore open positions near you and apply in minutes.
          </p>
          <Button href={PATHS.JOBS.LIST}>Browse Jobs</Button>
        </div>
      </Card>
    </main>
  );
}
