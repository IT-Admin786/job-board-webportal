import { ArrowRight } from "lucide-react";

import { JobCard } from "@/components/jobs";
import { HeroSearchForm } from "@/components/landing";
import { Button, Card, CardHeader } from "@/components/ui";

import { JobCategoryCard } from "@/components/jobs/job-category-card";
import { getFeaturedJobs, getJobsCategories } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import type { HomeStat } from "@/lib/types/home";

/**
 * Candidate — Homepage / landing (Figma node 20:3947). Featured jobs are
 * fetched from the public jobs API (featured=true); everything else here
 * remains presentational.
 */
export default async function HomeScreen() {
  const response = await getFeaturedJobs({ limit: "4" });
  const Categories = await getJobsCategories({ limit: "30" })
  const jobs = response.data ?? [];


  const homeStats: HomeStat[] = [
    { id: "open-roles", label: "Open Roles", value: "1,240+" },
    { id: "employers", label: "Local Employers", value: "380+" },
    { id: "candidates-hired", label: "Candidates Hired", value: "9,600+" },
  ];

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
        <ul className="flex flex-col gap-3 md:grid md:grid-cols-2" role="list">
          {jobs.map((job) => (
            <li key={job.jobId}>
              <JobCard job={job} />
            </li>
          ))}
        </ul>
      </Card>

      {homeStats.length > 0 ? (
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
          <dl className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {homeStats.map((stat) => (
              <Card
                key={stat.id}
                as="div"
                raised
                align="center"
                className="flex-col-reverse"
              >
                <dt className="text-body-sm text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="text-heading-lg font-bold text-primary">
                  {stat.value}
                </dd>
              </Card>
            ))}
          </dl>
        </Card>
      ) : null}
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Popular searches"
      >
        <CardHeader>Popular Categories</CardHeader>
        <div className="max-w-5xl grid grid-cols-1 mx-auto gap-12 md:grid-cols-5">
          {Categories?.data?.map((category) => (
            <JobCategoryCard key={category.jobCategoryId} category={category} />
          ))}
        </div>
      </Card>

      <Card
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
      </Card>
    </main>
  );
}
