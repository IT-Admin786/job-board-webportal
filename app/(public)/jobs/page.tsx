import { Metadata } from "next";
import { connection } from "next/server";

import { ActiveFilters, FilterPanel, JobSearchBar } from "@/components/jobs";

import { JobList } from "./job-list";
import { JobSearchProvider } from "./job-search-provider";

export const metadata: Metadata = {
  title: "Education Jobs",
  description: "Search for education jobs",
};

/**
 * Candidate — Search Results. Local UI state only (selection); search,
 * filtering, sorting, and pagination surface via callback props on the
 * child components and are wired up once real data fetching lands.
 */
export default async function Page() {
  await connection();
  return (
    <JobSearchProvider>
      <main className="flex min-h-screen flex-1 flex-col bg-background">
        <section className="border-b border-border bg-card" aria-label="Search">
          <div className="mx-auto flex w-full max-w-app flex-col gap-3 px-6 py-4">
            <JobSearchBar />
            <ActiveFilters />
          </div>
        </section>

        <div className="mx-auto flex w-full max-w-app flex-1 flex-col gap-6 p-6 lg:flex-row">
          <FilterPanel />
          <JobList />
        </div>
      </main>
    </JobSearchProvider>
  );
}
