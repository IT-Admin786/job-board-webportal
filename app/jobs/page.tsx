"use client";

import { useState } from "react";

import { CommonSelect } from "@/components/common";
// import { MapPlaceholder } from "@/components/common";
import {
  ActiveFilters,
  FilterPanel,
  JobCard,
  JobSearchBar,
  Pagination,
} from "@/components/jobs";
import { Card } from "@/components/ui";

import { getJobs } from "@/lib/api";
import type {
  ActiveFilter,
  FilterGroup,
  // JobMapMarker,
  JobSearchValues,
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

const JOBS = getJobs();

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
  const [selectedJobId] = useState<string | undefined>(JOBS[0]?.jobId);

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

      <div className="mx-auto flex w-full max-w-app flex-1 flex-col gap-6 p-6 lg:flex-row">
        <FilterPanel
          className="w-full lg:w-sidebar lg:shrink-0"
          groups={FILTER_GROUPS}
          showSalaryRange
        />

        <Card
          as="section"
          edge="flush"
          tone="transparent"
          layout="container"
          aria-label="Search results"
          className="md:py-0"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-heading-sm font-semibold text-foreground whitespace-nowrap">
              {TOTAL_COUNT.toLocaleString()} jobs found
            </p>

            <CommonSelect
              options={SORT_OPTIONS}
              defaultValue={SORT_OPTIONS[0]?.value}
            />
          </div>

          <ul className="flex flex-col gap-3" role="list">
            {JOBS.map((job) => (
              <li key={job.jobId}>
                <JobCard
                  job={job}
                  selected={job.jobId === selectedJobId}
                  onToggleSave={() => undefined}
                  onOpenExternal={() => undefined}
                />
              </li>
            ))}
          </ul>

          <Pagination
            currentPage={CURRENT_PAGE}
            totalPages={TOTAL_PAGES}
            pages={PAGES}
          />
        </Card>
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
