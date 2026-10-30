import { format, isValid, parseISO } from "date-fns";
import {
  ArrowRight,
  Copy,
  MessageSquare,
  Share2,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  BlogCommentForm,
  BlogCommentList,
  BlogLikeButton,
} from "@/components/blog";
import { ImagePlaceholder, ShareDialog } from "@/components/common";
import { BlogLikeProvider } from "@/components/context/blog-like-provider";
import { JobCard } from "@/components/jobs";
import { Avatar, Button, Card, CardHeader } from "@/components/ui";

import { getBlogBySlug } from "@/lib/api";
import {
  BLOG_RELATED_JOBS_LIMIT,
  BLOG_SHARE_CHANNELS,
  DateFormat,
  PATHS,
} from "@/lib/constants";
import {
  getFullName,
  getJobDetailLink,
  getJobsByCategoryLink,
  getReadTimeInMinutes,
  pluralize,
  renderBlogHtml,
} from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/** No posts are pre-built; each is rendered on first visit, then cached until revalidated. */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data: blog } = await getBlogBySlug(slug);

  if (!blog) return {};

  return {
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt || undefined,
    keywords: blog.metaKeywords || undefined,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const { data: blog } = await getBlogBySlug(slug);

  if (!blog) notFound();

  const relatedJobs = blog.latestJobs.slice(0, BLOG_RELATED_JOBS_LIMIT);

  const authorName = getFullName(
    blog?.author?.firstName ?? "",
    blog.author?.lastName,
  );
  const publishedDate = blog.publishedAt ? parseISO(blog.publishedAt) : null;

  return (
    <BlogLikeProvider blogId={blog.blogId} likeCount={blog.likeCount}>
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
              <li aria-current="page" className="line-clamp-1 text-foreground">
                {blog.title}
              </li>
            </ol>
          </nav>

          <header className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
            <h1 className="text-heading-lg font-bold">{blog.title}</h1>
            <div className="flex flex-wrap items-center justify-center gap-2 text-body-md text-muted-foreground">
              {authorName && (
                <>
                  <Avatar name={authorName} size={24} shape="circle" />
                  {authorName}
                  <span aria-hidden="true">·</span>
                </>
              )}
              {publishedDate && isValid(publishedDate) && (
                <>
                  <time dateTime={blog.publishedAt ?? undefined}>
                    {format(publishedDate, DateFormat.LONG_DATE)}
                  </time>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>{getReadTimeInMinutes(blog.content)} min read</span>
            </div>
          </header>

          <div className="mx-auto flex w-full max-w-3xl items-center justify-between">
            <div className="flex items-center gap-4">
              <BlogLikeButton />
              <Button
                variant="transparent"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
                leadingIcon={<MessageSquare size={16} aria-hidden="true" />}
              >
                {pluralize({
                  length: blog.commentCount,
                  singular: "Comment",
                  plural: "Comments",
                  showCount: true,
                })}
              </Button>
              <ShareDialog
                title={blog?.title}
                path={getJobDetailLink(blog.slug)}
                dialogTitle="Share this blog"
              >
                <Button
                  variant="ghost"
                  title={`Share ${blog.title}`}
                  size="icon"
                >
                  <Share2 className="size-4" />
                </Button>
              </ShareDialog>
            </div>
            <Button
              size="sm"
              disabled
              leadingIcon={<Sparkles size={14} aria-hidden="true" />}
            >
              Ask AI
            </Button>
          </div>

          <figure className="mx-auto flex w-full max-w-3xl flex-col gap-2">
            {blog.featuredImage ? (
              <Image
                src={blog.featuredImage}
                alt={blog.title}
                width={1200}
                height={288}
                unoptimized
                priority
                className="h-72 w-full rounded-xl border border-border object-cover"
              />
            ) : (
              <ImagePlaceholder
                className="h-72 rounded-xl border border-border"
                aria-label={blog.title}
              />
            )}
          </figure>

          <article className="mx-auto flex w-full max-w-3xl flex-col gap-6">
            {blog.excerpt && (
              <p className="text-body-lg text-muted-foreground">
                {blog.excerpt}
              </p>
            )}

            <div className="rich-text blog-content text-body-md text-muted-foreground">
              {renderBlogHtml(blog.content)}
            </div>

            <Card
              tone="primary-muted"
              padded="sm"
              className="flex items-start justify-between gap-4 border-primary/30"
            >
              <div>
                <p className="text-body-md font-medium text-foreground">
                  Ready to find your next role?
                </p>
                <p className="text-caption text-muted-foreground">
                  Browse open positions across the U.S.
                </p>
              </div>
              <Button
                href={PATHS.JOBS.LIST}
                size="sm"
                trailingIcon={<ArrowRight size={14} aria-hidden="true" />}
              >
                Browse Jobs
              </Button>
            </Card>

            <div className="flex items-center justify-between border-t border-border pt-4">
              <BlogLikeButton label="Like this article" iconSize={14} />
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
        </Card>

        {relatedJobs.length > 0 && (
          <Card
            as="section"
            padded="none"
            edge="flush"
            tone="transparent"
            layout="container"
            aria-labelledby="related-jobs-heading"
          >
            <div className="flex flex-col items-center gap-1 text-center">
              <CardHeader id="related-jobs-heading" className="text-heading-lg">
                Jobs Related to This Article
              </CardHeader>
              <p className="text-body-md text-muted-foreground">
                Latest open positions in the same field as this article
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3" role="list">
              {relatedJobs.map((job) => (
                <li key={job.jobId}>
                  <JobCard job={job} variant="compact" />
                </li>
              ))}
            </ul>
            <Button
              href={getJobsByCategoryLink(blog.jobCategory)}
              variant="link"
              className="self-center"
              trailingIcon={<ArrowRight size={14} aria-hidden="true" />}
            >
              View All Jobs
            </Button>
          </Card>
        )}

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
            <CardHeader className="text-heading-lg">Comments</CardHeader>
            <p className="text-body-md text-muted-foreground">
              Comments are published after review.
            </p>
          </div>
          <BlogCommentForm blogId={blog.blogId} />
          <Card>
            <BlogCommentList blogId={blog.blogId} />
          </Card>
        </Card>
      </main>
    </BlogLikeProvider>
  );
}

//  <Button
//               variant="transparent"
//               size="icon-sm"
//               aria-label="Bookmark article"
//               className="text-muted-foreground hover:text-foreground"
//             >
//               <Bookmark size={16} aria-hidden="true" />
//             </Button>
