import { ArrowRight } from "lucide-react";

import { HeroSearchForm } from "@/components/landing";
import { JobCard } from "@/components/jobs";
import { Button, Card, CardHeader } from "@/components/ui";

import { getFeaturedJobs } from "@/lib/api";
import type { HomeCategory, HomeStat } from "@/lib/types/home";
import { toJobSummary } from "@/lib/utils";

/**
 * Candidate — Homepage / landing (Figma node 20:3947). Featured jobs are
 * fetched from the public jobs API (featured=true); everything else here
 * remains presentational.
 */
export default async function HomeScreen() {
  const response = await getFeaturedJobs({ limit: "4" });
  const jobs = response.data ? response.data.map(toJobSummary) : [];

  const categories: HomeCategory[] = [
    { id: "frontend", label: "Frontend" },
    { id: "design", label: "Design" },
    { id: "data", label: "Data" },
    { id: "remote", label: "Remote" },
    { id: "marketing", label: "Marketing" },
  ];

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
        aria-label="Popular searches"
      >
        <CardHeader>Popular Searches</CardHeader>
        <ul className="flex flex-wrap gap-2" role="list">
          {categories.map((category) => (
            <li key={category.id}>
              <Button className="inline-flex min-h-11 items-center rounded-full bg-muted px-4 text-body-sm font-medium text-muted-foreground transition-colors hover:bg-primary-subtle hover:text-primary">
                {category.label}
              </Button>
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
        aria-label="Featured jobs"
      >
        <div className="flex items-center justify-between gap-3">
          <CardHeader>Featured Jobs</CardHeader>
          <Button
            type="button"
            variant="link"
            className="font-semibold"
            href="/"
          >
            View All <ArrowRight />
          </Button>
        </div>
        <ul className="flex flex-col gap-3 md:grid md:grid-cols-2" role="list">
          {jobs.map((job) => (
            <li key={job.id}>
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
