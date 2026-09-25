import { z } from "zod";

import { JobShowPayByEnum, JobSortByEnum } from "@/lib/types";

export const jobSearchFiltersSchema = z.object({
  search: z.string().nullish(),
  jobCategoryId: z.uuid().nullish(),
  categoryName: z.string().nullish(),
  coordinates: z.string().nullish(),
  address: z.string().nullish(),
  radialDistanceInMiles: z.coerce.number().nullish(),
  limit: z.coerce.number().min(1).max(100).nullish(),
  page: z.coerce.number().min(1).nullish(),
});

export const jobSearchFiltersSchemaKeys = z.keyof(jobSearchFiltersSchema);
export type JobSearchFiltersInput = z.input<typeof jobSearchFiltersSchema>;
export type JobSearchFilters = z.infer<typeof jobSearchFiltersSchema>;

export const jobSortByEnumSchema = z.enum(JobSortByEnum).nullish();
export const jobPayByEnumSchema = z.enum(JobShowPayByEnum).nullish();
