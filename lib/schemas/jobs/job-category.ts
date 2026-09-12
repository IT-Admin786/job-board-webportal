import { z } from "zod";

/** Category entity as returned by GET /job-categories and nested on GET /jobs/:slug. */
export const jobCategoryApiSchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
  deactivatedAt: z.string().nullish(),
  imageURL: z.string().nullish(),
});

export const jobCategoriesSchema = z.array(jobCategoryApiSchema);

export type ApiJobCategory = z.infer<typeof jobCategoryApiSchema>;
export type ApiJobCategoryList = z.infer<typeof jobCategoriesSchema>;
