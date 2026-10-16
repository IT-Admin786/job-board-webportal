import {
  ArrowRight,
  Bookmark,
  Copy,
  Heart,
  MessageSquare,
  Share2,
  Sparkles,
} from "lucide-react";
import type { Metadata, Route } from "next";
import Link from "next/link";

import { BlogCommentForm, BlogRelatedJobCard } from "@/components/blog";
import { ImagePlaceholder } from "@/components/common";
import { Avatar, Badge, Button, Card, CardHeader } from "@/components/ui";

import {
  BLOG_AUTHOR_NAME,
  BLOG_POST_SECTIONS,
  BLOG_POST_TABLE_OF_CONTENTS,
  BLOG_POST_TAGS,
  BLOG_RELATED_JOBS,
  BLOG_SHARE_CHANNELS,
  PATHS,
} from "@/lib/constants";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const metadata: Metadata = {
  title: "Special Education Paid Relocation Jobs",
  description:
    "Explore how employer-dependent relocation packages can support your next move and what to ask before accepting an offer.",
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  await params;

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Article"
      >
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-caption text-muted-foreground">
            <li>
              <Link href={PATHS.HOME} className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={PATHS.BLOG.LIST} className="hover:text-foreground">
                Blogs
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={"#" as Route} className="hover:text-foreground">
                Special Education
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              Article
            </li>
          </ol>
        </nav>

        <header className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <Badge tone="success">Special Education</Badge>
          <h1 className="text-heading-lg font-bold">
            Special Education Paid Relocation Jobs
          </h1>
          <div className="flex items-center justify-center gap-2 text-body-md text-muted-foreground">
            <Avatar name={BLOG_AUTHOR_NAME} size={24} shape="circle" />
            HireScope Editorial Team
            <span aria-hidden="true">·</span>
            <time>October 3, 2026</time>
            <span aria-hidden="true">·</span>
            <span>9 min read</span>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-3xl items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="transparent"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              leadingIcon={<Heart size={16} aria-hidden="true" />}
            >
              0 Likes
            </Button>
            <Button
              variant="transparent"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              leadingIcon={<MessageSquare size={16} aria-hidden="true" />}
            >
              0 Comments
            </Button>
            <Button
              variant="transparent"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              leadingIcon={<Share2 size={16} aria-hidden="true" />}
            >
              Share
            </Button>
            <Button
              variant="transparent"
              size="icon-sm"
              aria-label="Bookmark article"
              className="text-muted-foreground hover:text-foreground"
            >
              <Bookmark size={16} aria-hidden="true" />
            </Button>
          </div>
          <Button
            size="sm"
            leadingIcon={<Sparkles size={14} aria-hidden="true" />}
          >
            Ask AI
          </Button>
        </div>

        <figure className="mx-auto flex w-full max-w-3xl flex-col gap-2">
          <ImagePlaceholder
            className="h-72 rounded-xl border border-border"
            aria-label="Special Education Paid Relocation Jobs"
          />
          <figcaption className="text-center text-caption text-muted-foreground">
            Image: Special Education Paid Relocation Jobs
          </figcaption>
        </figure>

        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-10 lg:grid-cols-4">
          <aside className="hidden lg:block">
            <nav
              aria-label="In this article"
              className="sticky top-24 flex flex-col gap-3"
            >
              <p className="text-label-sm font-semibold uppercase text-muted-foreground">
                In This Article
              </p>
              <ul className="flex flex-col gap-2" role="list">
                {BLOG_POST_TABLE_OF_CONTENTS.map((item, index) => (
                  <li key={item}>
                    <Link
                      href={`#section-${index}` as Route}
                      className="text-caption text-primary hover:underline"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="flex flex-col gap-6 lg:col-span-3">
            <p className="text-body-md text-muted-foreground">
              Searching for Special Education Paid Relocation Jobs can be a
              smart career move for educators who are open to relocating for the
              right position... A clear understanding of moving support can help
              you compare offers and plan your transition.
            </p>

            <Card
              tone="primary-muted"
              padded="sm"
              className="flex items-start justify-between gap-4 border-primary/30"
            >
              <div>
                <p className="text-body-md font-medium text-foreground">
                  Ready to find paid relocation jobs?
                </p>
                <p className="text-caption text-muted-foreground">
                  Browse open positions with moving support across the U.S.
                </p>
              </div>
              <Button
                size="sm"
                trailingIcon={<ArrowRight size={14} aria-hidden="true" />}
              >
                Apply Now
              </Button>
            </Card>

            {BLOG_POST_SECTIONS.map((section, index) => (
              <section
                key={section.heading}
                id={`section-${index}`}
                className="flex flex-col gap-2"
              >
                <h2 className="text-heading-sm font-bold">{section.heading}</h2>
                <p className="text-body-md text-muted-foreground">
                  {section.body}
                </p>
                {section.list && (
                  <ul className="list-disc space-y-1 pl-5 text-body-md text-muted-foreground">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-body-md font-medium">Tags:</span>
              {BLOG_POST_TAGS.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4">
              <Button
                variant="transparent"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
                leadingIcon={<Heart size={14} aria-hidden="true" />}
              >
                Like this article (0)
              </Button>
              <div className="flex items-center gap-3">
                {BLOG_SHARE_CHANNELS.map((channel) => (
                  <Button
                    key={channel}
                    variant="transparent"
                    size="sm"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {channel}
                  </Button>
                ))}
                <Button
                  variant="transparent"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                  leadingIcon={<Copy size={14} aria-hidden="true" />}
                >
                  Copy Link
                </Button>
              </div>
            </div>
          </article>
        </div>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Jobs related to this article"
      >
        <div className="flex flex-col items-center gap-1 text-center">
          <CardHeader className="text-heading-lg">
            Jobs Related to This Article
          </CardHeader>
          <p className="text-body-md text-muted-foreground">
            Explore open special education positions
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3" role="list">
          {BLOG_RELATED_JOBS.map((job) => (
            <li key={job.title}>
              <BlogRelatedJobCard job={job} />
            </li>
          ))}
        </ul>
        <Button
          href={PATHS.BLOG.LIST}
          variant="link"
          className="self-center"
          trailingIcon={<ArrowRight size={14} aria-hidden="true" />}
        >
          View All Special Education Jobs
        </Button>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Comments"
        className="max-w-3xl"
      >
        <div className="flex flex-col gap-1">
          <CardHeader className="text-heading-lg">Comments (0)</CardHeader>
          <p className="text-body-md text-muted-foreground">
            Be the first to comment on this article.
          </p>
        </div>
        <BlogCommentForm />
      </Card>
    </main>
  );
}
