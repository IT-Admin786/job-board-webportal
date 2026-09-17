import { z } from "zod";

/** Category entity as returned by GET /job-categories and nested on GET /jobs/:slug. */
export const jobCategoryApiSchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
  deactivatedAt: z.string().nullish(),
  imageUrl: z.string().nullish(),
});

export const jobCategoryApiDataSchema = z.array(jobCategoryApiSchema);

export type ApiJobCategory = z.infer<typeof jobCategoryApiSchema>;
export type ApiJobCategoryList = z.infer<typeof jobCategoryApiDataSchema>;

/** Minimal shape JobCategoryCard needs, kept independent of the API schema above. */
export const jobCategorySchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
  deactivatedAt: z.string().nullish(),
  imageUrl: z.string().nullish(),
});

export type JobCategory = z.infer<typeof jobCategorySchema>;
