"use client";

import type { FormEvent } from "react";

import { JobCard } from "@/components/jobs";
import {
  ArrowRightIcon,
  Button,
  Card,
  Input,
  LocationIcon,
  SearchIcon,
} from "@/components/ui";
import type { HomeStat, HomeCategory } from "@/lib/types/home";
import type { JobSummary } from "@/lib/types";

const sectionClassName =
  "mx-auto flex w-full max-w-content flex-col gap-4 px-4 py-6 md:px-6 md:py-8";

/**
 * Candidate — Homepage / landing (Figma node 20:3947). Presentational only:
 * search submit, category selection, job selection, and CTA clicks all
 * surface via callback props — there is no fetching, filtering, or routing
 * performed here.
 */
export default function HomeScreen() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // const data = new FormData(event.currentTarget);
    // onSearch?.({
    //   keywords: String(data.get("keywords") ?? ""),
    //   location: String(data.get("location") ?? ""),
    // });
  };

  const categories: HomeCategory[] = [
    { id: "frontend", label: "Frontend" },
    { id: "design", label: "Design" },
    { id: "data", label: "Data" },
    { id: "remote", label: "Remote" },
    { id: "marketing", label: "Marketing" },
  ];

  const jobs: JobSummary[] = [
    {
      id: "senior-frontend-engineer-northstar-labs",
      title: "Senior Frontend Engineer",
      companyName: "Northstar Labs",
      postedLabel: "2 days ago",
      location: {
        city: "Brooklyn",
        region: "NY",
        distanceLabel: "3.2 mi",
      },
      jobType: "full-time",
      workMode: "hybrid",
      isEasyApply: true,
      salary: {
        min: 120000,
        max: 145000,
        currency: "$",
        period: "year",
      },
    },
    {
      id: "product-designer-pixelcraft",
      title: "Product Designer",
      companyName: "PixelCraft",
      postedLabel: "4 days ago",
      location: {
        city: "DUMBO",
        region: "Brooklyn",
        distanceLabel: "2.4 mi",
      },
      jobType: "full-time",
      workMode: "onsite",
      salary: {
        min: 110000,
        max: 135000,
        currency: "$",
        period: "year",
      },
    },
  ];

  const homeStats: HomeStat[] = [
    { id: "open-roles", label: "Open Roles", value: "1,240+" },
    { id: "employers", label: "Local Employers", value: "380+" },
    { id: "candidates-hired", label: "Candidates Hired", value: "9,600+" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <section className="bg-primary px-4 py-8 md:px-6 md:py-10" aria-label="Job search">
        <div className="mx-auto flex w-full max-w-content flex-col gap-4 lg:items-center lg:text-center">
          <h1 className="text-heading-lg font-bold text-primary-foreground">
            Find work close to home
          </h1>
          <p className="text-body-sm text-primary-foreground lg:max-w-xl">
            Search thousands of jobs within 25 miles of your preferred location.
          </p>

          <form
            className="flex flex-col gap-3 md:flex-row md:items-center lg:w-full lg:max-w-3xl"
            onSubmit={handleSubmit}
            role="search"
          >
            <Input
              className="flex-1"
              name="keywords"
              aria-label="Job title or keyword"
              placeholder="Job title or keyword"
              leadingIcon={<SearchIcon size={16} />}
            />
            <Input
              className="flex-1"
              name="location"
              aria-label="City or ZIP code"
              placeholder="City or ZIP code"
              leadingIcon={<LocationIcon size={16} />}
            />
            <Button
              type="submit"
              fullWidth
              className="md:w-auto md:shrink-0 md:px-8"
            >
              Search Jobs
            </Button>
          </form>
        </div>
      </section>

      <section className={sectionClassName} aria-label="Popular searches">
        <h2 className="text-heading-sm font-bold text-foreground">
          Popular Searches
        </h2>
        <ul className="flex flex-wrap gap-2" role="list">
          {categories.map((category) => (
            <li key={category.id}>
              <Button
                className="inline-flex min-h-11 items-center rounded-full bg-muted px-4 text-body-sm font-medium text-muted-foreground transition-colors hover:bg-primary-subtle hover:text-primary"
              >
                {category.label}
              </Button>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionClassName} aria-label="Featured jobs">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-heading-sm font-bold text-foreground">
            Featured Jobs
          </h2>
          <Button
            type="button"
            variant="link"
            className="font-semibold"
            href="/"
          >
            View All <ArrowRightIcon />
          </Button>
        </div>
        <ul
          className="flex flex-col gap-3 md:grid md:grid-cols-2"
          role="list"
        >
          {jobs.map((job) => (
            <li key={job.id}>
              <JobCard job={job} />
            </li>
          ))}
        </ul>
      </section>

      {homeStats.length > 0 ? (
        <section className={sectionClassName} aria-label="Stats">
            <h2 className="text-center text-heading-sm font-bold text-foreground">
              Trusted by candidates and employers alike
            </h2>
          <ul
            className="grid grid-cols-1 gap-3 md:grid-cols-3"
            role="list"
          >
            {homeStats.map((stat) => (
              <li key={stat.id}>
                <Card
                  raised
                  className="flex flex-col items-center gap-1 text-center"
                >
                  <span className="text-heading-lg font-bold text-primary">
                    {stat.value}
                  </span>
                  <span className="text-body-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="bg-muted px-4 py-8 md:px-6 md:py-10" aria-label="For employers">
        <div className="mx-auto flex max-w-content flex-col items-center gap-3 text-center">
          <h2 className="text-heading-sm font-bold text-foreground">
            Hiring in Brooklyn?
          </h2>
          <p className="max-w-lg text-body-md text-muted-foreground">
            Reach thousands of local candidates actively searching for their next role.
          </p>
          <Button variant="secondary">Post a Job</Button>
        </div>
      </section>
    </div>
  );
}
