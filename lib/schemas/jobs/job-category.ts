import { z } from "zod";

/** Minimal category reference nested on a job (GET /jobs/:slug). */
export const jobCategoryApiSchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
});

/** Full category entity as returned by GET /job-categories. */
export const jobCategorySchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
  deactivatedAt: z.string().nullish(),
  imageURL: z.string().nullish(),
});

export const jobCategoriesSchema = z.array(jobCategorySchema);

export type JobCategory = z.infer<typeof jobCategorySchema>;
export type ApiJobCategoryList = z.infer<typeof jobCategoriesSchema>;
