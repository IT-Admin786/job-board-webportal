import { z } from "zod";

import { dateStringSchema } from "@/lib/schemas/common";

/** Job's employing school, hydrated on GET /jobs/:slug and the employer job endpoints. */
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
  marketingSubscribedAt: dateStringSchema({
    name: "Marketing subscribed at",
  }).nullish(),
  /** Null until staff verify a school an employer added. */
  verifiedAt: dateStringSchema({ name: "Verified at" }).nullish(),
});

/** Just enough of a job's school to tell if it is still awaiting verification. */
export const jobSchoolVerificationApiSchema = schoolApiSchema.pick({
  verifiedAt: true,
});
