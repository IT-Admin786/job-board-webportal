import { z } from "zod";

/** Job's employing school, hydrated only on GET /jobs/:slug. */
export const jobSchoolApiSchema = z.object({
  schoolId: z.string(),
  name: z.string(),
  logoUrl: z.string().nullish(),
  website: z.string().nullish(),
});
