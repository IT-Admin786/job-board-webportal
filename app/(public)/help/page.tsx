import { ArrowRight } from "lucide-react";
import type { Metadata, Route } from "next";

import { FaqAccordion, SearchInput } from "@/components/common";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import {
  HELP_AUDIENCE_TABS,
  HELP_CATEGORIES,
  HELP_FAQ_ITEMS,
  HELP_SUPPORT_CARDS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Search our documentation or browse step-by-step guidance for candidates and employers.",
};

export default function HelpCenterPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="muted"
        layout="banner"
        aria-label="Search help articles"
      >
        <div className="mx-auto flex max-w-md flex-col items-center gap-3 text-center">
          <p className="text-label-sm font-semibold uppercase text-primary">
            Knowledge Base
          </p>
          <h1 className="text-heading-lg font-bold">How can we help?</h1>
          <p className="text-body-md text-muted-foreground">
            Search our comprehensive documentation database or choose an
            audience track below to get step-by-step guidance.
          </p>
          <div role="search" className="flex w-full items-center gap-2">
            <SearchInput
              placeholder="Search help articles..."
              aria-label="Search help articles"
              containerClassName="flex-1"
            />
            <Button>Search</Button>
          </div>
        </div>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Help categories"
      >
        <div className="flex gap-4 border-b border-border">
          {HELP_AUDIENCE_TABS.map((tab, index) => (
            <Button
              key={tab}
              variant="transparent"
              size="sm"
              aria-pressed={index === 0}
              className={cn(
                "-mb-px rounded-none px-0 pb-3",
                index === 0
                  ? "border-b-2 border-b-primary text-primary"
                  : "font-medium text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </Button>
          ))}
        </div>

        <ul
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="list"
        >
          {HELP_CATEGORIES.map((category) => (
            <li key={category.title}>
              <Card interactive className="flex h-full flex-col gap-2">
                <category.icon
                  size={20}
                  aria-hidden="true"
                  className="text-primary"
                />
                <CardTitle className="text-body-md">{category.title}</CardTitle>
                <p className="text-caption text-muted-foreground">
                  {category.description}
                </p>
                <Button
                  href={"#" as Route}
                  variant="link"
                  size="sm"
                  className="self-start"
                  trailingIcon={<ArrowRight size={12} aria-hidden="true" />}
                >
                  Explore Articles
                </Button>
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
        aria-label="Popular questions"
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-label-sm font-semibold uppercase text-primary">
            FAQ
          </p>
          <CardHeader className="text-heading-lg">Popular Questions</CardHeader>
        </div>
        <FaqAccordion items={HELP_FAQ_ITEMS} className="mx-auto max-w-2xl" />
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Still need help"
      >
        <div className="flex flex-col items-center gap-1 text-center">
          <CardHeader className="text-heading-lg">Still need help?</CardHeader>
          <p className="text-body-md text-muted-foreground">
            We&apos;re here to support you at every stage of your local job
            search.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3" role="list">
          {HELP_SUPPORT_CARDS.map((card) => (
            <li key={card.title}>
              <Card className="flex h-full flex-col gap-2">
                <card.icon
                  size={20}
                  aria-hidden="true"
                  className="text-muted-foreground"
                />
                <CardTitle className="text-body-md">{card.title}</CardTitle>
                <p className="text-caption text-muted-foreground">
                  {card.description}
                </p>
                <Button
                  href={card.href}
                  variant="link"
                  size="sm"
                  className="self-start"
                  trailingIcon={<ArrowRight size={12} aria-hidden="true" />}
                >
                  {card.ctaLabel}
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
