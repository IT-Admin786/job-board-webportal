import { z } from "zod";

import { numberSchema, stringSchema, uuidSchema } from "@/lib/schemas/common";
import { SchoolLevelEnum, SchoolTypeEnum } from "@/lib/types/school";

/** A row of GET /schools: a listed school with its open jobs count. */
export const schoolPublicApiSchema = z.object({
  schoolId: uuidSchema({ name: "School ID" }),
  name: stringSchema({ name: "Name" }),
  slug: stringSchema({ name: "Slug" }),
  description: z.string().nullish(),
  website: z.string().nullish(),
  logoUrl: z.string().nullish(),
  coverImageUrl: z.string().nullish(),
  type: z.enum(SchoolTypeEnum).nullish(),
  levels: z.array(z.enum(SchoolLevelEnum)).default([]),
  studentCount: numberSchema({ name: "Student count" }).nullish(),
  openJobsCount: numberSchema({ name: "Open jobs count" }).default(0),
  district: z
    .object({
      districtId: uuidSchema({ name: "District ID" }),
      name: stringSchema({ name: "District name" }),
    })
    .nullish(),
  address: z
    .object({
      addressId: uuidSchema({ name: "Address ID" }),
      city: z.string().nullish(),
      state: z.string().nullish(),
      stateCode: z.string().nullish(),
      zipCode: z.coerce.string().nullish(),
    })
    .nullish(),
});

export type ApiSchoolPublic = z.infer<typeof schoolPublicApiSchema>;

export const schoolPublicListApiSchema = z.array(schoolPublicApiSchema);

/** GET /schools/summary: totals for the listing header. */
export const schoolPublicSummaryApiSchema = z.object({
  totalSchools: numberSchema({ name: "Total schools" }),
  totalOpenJobs: numberSchema({ name: "Total open jobs" }),
});

export type ApiSchoolPublicSummary = z.infer<
  typeof schoolPublicSummaryApiSchema
>;
