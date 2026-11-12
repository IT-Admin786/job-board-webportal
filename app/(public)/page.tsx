import {
  ArrowRight,
  BriefcaseBusiness,
  School,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";

import { JobCard, JobCardListSkeleton } from "@/components/jobs";
import { JobCategoryCard } from "@/components/jobs/job-category-card";
import { JobCategoryListSkeleton } from "@/components/jobs/job-category-card-skeleton";
import { HeroSearchForm, HomeStatsSkeleton } from "@/components/landing";
import { Button, Card, CardHeader } from "@/components/ui";

import {
  getFeaturedJobs,
  getGlobalMetrics,
  getJobsCategories,
} from "@/lib/api";
import { PATHS } from "@/lib/constants";
import type { ApiGlobalMetrics } from "@/lib/schemas/home";
import type { HomeStat } from "@/lib/types/home";

const STAT_CONFIG: Record<
  keyof ApiGlobalMetrics,
  { label: string; icon: LucideIcon }
> = {
  openRoles: { label: "Open Roles", icon: BriefcaseBusiness },
  localEmployers: { label: "Local Schools", icon: School },
  candidatesHired: { label: "Candidates Hired", icon: UserCheck },
};

function FeaturedJobsContainer({ children }: { children: ReactNode }) {
  return (
    <Card
      as="section"
      padded="none"
      edge="flush"
      tone="transparent"
      layout="container"
      aria-label="Featured jobs"
    >
      <div className="flex items-center justify-between gap-3">
        <CardHeader>Featured Jobs</CardHeader>
        <Button
          type="button"
          variant="link"
          className="font-semibold"
          href={PATHS.JOBS.FEATURED}
        >
          View All <ArrowRight />
        </Button>
      </div>
      {children}
    </Card>
  );
}

async function FeaturedJobsSection() {
  const response = await getFeaturedJobs({ limit: "4" });
  const jobs = response.data ?? [];

  if (jobs.length === 0) return null;

  return (
    <FeaturedJobsContainer>
      <ul
        className="flex flex-col gap-3 md:grid md:auto-rows-fr md:grid-cols-2"
        role="list"
      >
        {jobs.map((job) => (
          <li key={job.jobId}>
            <JobCard job={job} />
          </li>
        ))}
      </ul>
    </FeaturedJobsContainer>
  );
}

async function HomeStatsSection() {
  const response = await getGlobalMetrics();
  const metrics = response.data;

  if (!metrics) return null;

  const stats: HomeStat[] = (
    Object.keys(STAT_CONFIG) as Array<keyof ApiGlobalMetrics>
  ).map((key) => ({
    id: key,
    label: STAT_CONFIG[key].label,
    icon: STAT_CONFIG[key].icon,
    value: metrics[key].toLocaleString(),
  }));

  return (
    <dl className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {stats.map((stat) => (
        <Card
          key={stat.id}
          as="div"
          raised
          align="center"
          className="flex-col-reverse"
        >
          <dt className="text-body-sm text-muted-foreground">{stat.label}</dt>
          <dd className="text-heading-lg font-bold text-primary">
            {stat.value}
          </dd>
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary"
          >
            <stat.icon size={20} />
          </span>
        </Card>
      ))}
    </dl>
  );
}

async function PopularCategoriesSection() {
  const response = await getJobsCategories({ limit: "30" });
  const categories = response.data ?? [];

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-5 md:gap-12">
      {categories.map((category) => (
        <JobCategoryCard key={category.jobCategoryId} category={category} />
      ))}
    </div>
  );
}

/**
 * Candidate — Homepage / landing (Figma node 20:3947). Featured jobs and
 * popular categories are each fetched from the public API inside their own
 * Suspense boundary below, so the rest of the page doesn't wait on them.
 */
export default async function HomeScreen() {
  await connection();
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="primary"
        layout="banner"
        aria-label="Job search"
      >
        <div className="mx-auto flex w-full max-w-content flex-col gap-4 lg:items-center lg:text-center">
          <h1 className="text-heading-lg font-bold text-primary-foreground">
            Find work close to home
          </h1>
          <p className="text-body-sm text-primary-foreground lg:max-w-xl">
            Search thousands of jobs within 25 miles of your preferred location.
          </p>
          <HeroSearchForm />
        </div>
      </Card>
      {/* This Suspense boundary is what shows JobCardListSkeleton while FeaturedJobsSection awaits the API. */}
      <Suspense
        fallback={
          <FeaturedJobsContainer>
            <JobCardListSkeleton count={2} />
          </FeaturedJobsContainer>
        }
      >
        <FeaturedJobsSection />
      </Suspense>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Stats"
      >
        <CardHeader className="text-center">
          Trusted by candidates and employers alike
        </CardHeader>
        {/* This Suspense boundary is what shows HomeStatsSkeleton while HomeStatsSection awaits the API. */}
        <Suspense fallback={<HomeStatsSkeleton />}>
          <HomeStatsSection />
        </Suspense>
      </Card>
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Popular searches"
      >
        <CardHeader>Popular Categories</CardHeader>
        {/* This Suspense boundary is what shows JobCategoryListSkeleton while PopularCategoriesSection awaits the API. */}
        <Suspense fallback={<JobCategoryListSkeleton count={5} />}>
          <PopularCategoriesSection />
        </Suspense>
      </Card>
    </main>
  );
}

{
  /* <Card
as="section"
padded="none"
edge="flush"
tone="muted"
layout="banner"
aria-label="For employers"
>
<div className="mx-auto flex max-w-content flex-col items-center gap-3 text-center">
  <CardHeader>Hiring in Brooklyn?</CardHeader>
  <p className="max-w-lg text-body-md text-muted-foreground">
    Reach thousands of local candidates actively searching for their
    next role.
  </p>
  <Button variant="secondary">Post a Job</Button>
</div>
</Card> */
}
