import type { JobSummary } from "@/lib/types/job";

export interface HomeSearchValues {
  keywords: string;
  location: string;
}

export interface HomeCategory {
  id: string;
  label: string;
}

export interface HomeStat {
  id: string;
  label: string;
  value: string;
}

export interface HomeScreenProps {
  heroTitle: string;
  heroSubtitle: string;
  searchValues?: Partial<HomeSearchValues>;
  categoriesHeading?: string;
  categories: HomeCategory[];
  featuredJobsHeading?: string;
  viewAllJobsLabel?: string;
  featuredJobs: JobSummary[];
  statsHeading?: string;
  stats: HomeStat[];
  employerCtaHeading: string;
  employerCtaBody: string;
  employerCtaButtonLabel?: string;
  onSearch?: (values: HomeSearchValues) => void;
  onSelectCategory?: (categoryId: string) => void;
  onSelectJob?: (jobId: string) => void;
  onBrowseJobs?: () => void;
  onPostJob?: () => void;
}
