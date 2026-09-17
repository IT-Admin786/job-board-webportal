import { z } from "zod";

/** Job's employing school, hydrated only on GET /jobs/:slug. */
export const schoolApiSchema = z.object({
  schoolId: z.string(),
  districtId: z.string().nullish(),
  addressId: z.string().nullish(),
  name: z.string(),
  description: z.string().nullish(),
  slug: z.string().nullish(),
  website: z.string().nullish(),
  logoUrl: z.string().nullish(),
  contactMobile: z.string().nullish(),
  marketingSubscribedAt: z.string().nullish(),
});
