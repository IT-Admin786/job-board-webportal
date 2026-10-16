import type { Route } from "next";
import Link from "next/link";

import { Badge, Button, Card, CardTitle, Input } from "@/components/ui";

import { BLOG_CATEGORIES, BLOG_POPULAR_TAGS } from "@/lib/constants";

export function BlogSidebar() {
  return (
    <aside className="flex flex-col gap-6" aria-label="Blog sidebar">
      <Card padded="sm" className="flex flex-col gap-3">
        <CardTitle className="border-b border-border pb-3 text-body-md">
          Browse Categories
        </CardTitle>
        <ul className="flex flex-col gap-2" role="list">
          {BLOG_CATEGORIES.filter((category) => category.slug).map(
            (category) => (
              <li
                key={category.slug}
                className="flex items-center justify-between text-body-md"
              >
                <Link
                  href={"#" as Route}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {category.label}
                </Link>
                <span className="text-caption text-muted-foreground">
                  {category.count}
                </span>
              </li>
            ),
          )}
        </ul>
      </Card>

      <Card padded="sm" className="flex flex-col gap-3">
        <CardTitle className="border-b border-border pb-3 text-body-md">
          Popular Tags
        </CardTitle>
        <ul className="flex flex-wrap gap-2" role="list">
          {BLOG_POPULAR_TAGS.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
      </Card>

      <Card padded="sm" tone="primary" className="flex flex-col gap-3">
        <CardTitle className="text-body-md text-primary-foreground">
          Stay Updated
        </CardTitle>
        <p className="text-caption text-primary-foreground/80">
          Get the latest job tips and education news in your inbox.
        </p>
        <Input
          type="email"
          placeholder="Your email address"
          aria-label="Email address"
        />
        <Button variant="secondary" fullWidth>
          Subscribe
        </Button>
      </Card>
    </aside>
  );
}
