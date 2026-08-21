"use client";

import { useState } from "react";

// import { MapPlaceholder } from "@/components/common";
import {
  ActiveFilters,
  FilterPanel,
  JobCard,
  JobSearchBar,
  Pagination,
} from "@/components/jobs";
import { Card, Select } from "@/components/ui";
import type {
  ActiveFilter,
  FilterGroup,
  // JobMapMarker,
  JobSearchValues,
  JobSummary,
  SelectOption,
} from "@/lib/types";
// import { formatSalaryRange, formatSalaryShort } from "@/lib/utils";

const SEARCH_VALUES: Partial<JobSearchValues> = {
  category: "product-design",
  location: "San Francisco, CA",
  radius: "25",
};

const CATEGORY_OPTIONS: SelectOption[] = [
  { value: "product-design", label: "Product Design" },
  { value: "engineering", label: "Engineering" },
  { value: "marketing", label: "Marketing" },
  { value: "data", label: "Data & Analytics" },
];

const SORT_OPTIONS: SelectOption[] = [
  { value: "relevant", label: "Sort: Most Relevant" },
  { value: "recent", label: "Sort: Most Recent" },
  { value: "salary", label: "Sort: Highest Salary" },
];

const ACTIVE_FILTERS: ActiveFilter[] = [
  { id: "full-time", label: "Full-time" },
  { id: "remote", label: "Remote" },
  { id: "80k", label: "$80k+" },
];

const FILTER_GROUPS: FilterGroup[] = [
  {
    id: "job-type",
    title: "Job Type",
    options: [
      { id: "full-time", label: "Full-time", checked: true },
      { id: "part-time", label: "Part-time" },
      { id: "contract", label: "Contract" },
      { id: "internship", label: "Internship" },
      { id: "temporary", label: "Temporary" },
    ],
  },
  {
    id: "work-mode",
    title: "Work Mode",
    options: [
      { id: "onsite", label: "Onsite" },
      { id: "hybrid", label: "Hybrid", checked: true },
      { id: "remote", label: "Remote", checked: true },
    ],
  },
  {
    id: "experience",
    title: "Experience Level",
    options: [
      { id: "entry", label: "Entry Level" },
      { id: "mid", label: "Mid Level" },
      { id: "senior", label: "Senior", checked: true },
      { id: "executive", label: "Executive" },
    ],
  },
  {
    id: "date-posted",
    title: "Date Posted",
    options: [
      { id: "24h", label: "Last 24 hours" },
      { id: "3d", label: "Last 3 days" },
      { id: "7d", label: "Last 7 days", checked: true },
      { id: "14d", label: "Last 14 days" },
      { id: "30d", label: "Last 30 days" },
    ],
  },
];

const JOBS: JobSummary[] = [
  {
    id: "data-scientist-notion",
    title: "Data Scientist",
    companyName: "Notion",
    postedLabel: "2 hours ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "1.8 mi",
      mapX: 0.42,
      mapY: 0.35,
    },
    jobType: "full-time",
    workMode: "hybrid",
    isEasyApply: true,
    salary: { min: 130000, max: 175000, currency: "$", period: "year" },
  },
  {
    id: "senior-product-designer-figma",
    title: "Senior Product Designer",
    companyName: "Figma",
    postedLabel: "1 day ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "3.1 mi",
      mapX: 0.58,
      mapY: 0.52,
    },
    jobType: "full-time",
    workMode: "remote",
    salary: { min: 140000, max: 180000, currency: "$", period: "year" },
  },
  {
    id: "frontend-engineer-stripe",
    title: "Frontend Engineer",
    companyName: "Stripe",
    postedLabel: "3 days ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "2.4 mi",
      mapX: 0.3,
      mapY: 0.65,
    },
    jobType: "full-time",
    workMode: "onsite",
    isEasyApply: true,
    salary: { min: 135000, max: 165000, currency: "$", period: "year" },
  },
  {
    id: "marketing-manager-airbnb",
    title: "Marketing Manager",
    companyName: "Airbnb",
    postedLabel: "5 days ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "4.6 mi",
      mapX: 0.68,
      mapY: 0.28,
    },
    jobType: "full-time",
    workMode: "hybrid",
    salary: { min: 110000, max: 140000, currency: "$", period: "year" },
  },
];

const TOTAL_COUNT = 247;
const PAGES: Array<number | "ellipsis"> = [1, 2, 3, "ellipsis", 12];
const CURRENT_PAGE = 1;
const TOTAL_PAGES = 12;

// const MAP_MARKERS: JobMapMarker[] = JOBS.map((job) => ({
//   id: job.id,
//   label: formatSalaryShort(job.salary.min, job.salary.currency),
//   x: job.location.mapX ?? 0.5,
//   y: job.location.mapY ?? 0.5,
//   jobTitle: job.title,
//   companyName: job.companyName,
//   salaryLabel: formatSalaryRange(
//     job.salary.min,
//     job.salary.max,
//     job.salary.currency,
//   ),
//   detailHref: `/jobs/${job.id}`,
// }));

/**
 * Candidate — Search Results. Local UI state only (selection); search,
 * filtering, sorting, and pagination surface via callback props on the
 * child components and are wired up once real data fetching lands.
 */
export default function JobSearchPage() {
  const [selectedJobId ] = useState<string | undefined>(
    JOBS[0]?.id,
  );

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
      <section className="border-b border-border bg-card" aria-label="Search">
        <div className="mx-auto flex w-full max-w-app flex-col gap-3 px-6 py-4">
          <JobSearchBar
            values={SEARCH_VALUES}
            categoryOptions={CATEGORY_OPTIONS}
          />
          <ActiveFilters filters={ACTIVE_FILTERS} />
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-app flex-1 flex-col gap-6 p-6 lg:flex-row lg:items-start">
        <FilterPanel
          className="w-full lg:w-sidebar lg:shrink-0"
          groups={FILTER_GROUPS}
          showSalaryRange
        />

        <div className="grid flex-1 gap-6">
          <Card as="section" edge="flush" tone="transparent" layout="container" aria-label="Search results">
            <div className="flex items-center justify-between gap-3">
              <p className="text-heading-sm font-semibold text-foreground whitespace-nowrap">
                {TOTAL_COUNT.toLocaleString()} jobs found
              </p>
              <Select
                aria-label="Sort results"
                className="w-fit"
                options={SORT_OPTIONS}
                defaultValue={SORT_OPTIONS[0]?.value}
              />
            </div>

            <ul className="flex flex-col gap-3" role="list">
              {JOBS.map((job) => (
                <li key={job.id}>
                  <JobCard
                    job={job}
                    selected={job.id === selectedJobId}
                    onToggleSave={() => undefined}
                    onOpenExternal={() => undefined}
                  />
                </li>
              ))}
            </ul>

            <Pagination
              className="mt-4"
              currentPage={CURRENT_PAGE}
              totalPages={TOTAL_PAGES}
              pages={PAGES}
            />
          </Card>
        </div>
      </div>
    </main>
  );
}

          // <aside
          //   className="md:sticky md:top-header"
          //   aria-label="Map of results"
          // >
          //   <MapPlaceholder
          //     markers={MAP_MARKERS}
          //     activeMarkerId={selectedJobId}
          //     onMarkerSelect={setSelectedJobId}
          //   />
          // </aside>
