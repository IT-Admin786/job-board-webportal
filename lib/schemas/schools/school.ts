import { z } from "zod";

import {
    dateStringSchema,
    numberSchema,
    stringSchema,
    uuidSchema,
} from "@/lib/schemas/common";
import {
    SchoolGradeEnum,
    SchoolLevelEnum,
    SchoolSectorEnum,
    SchoolTypeEnum,
} from "@/lib/types/school";

/** The school entity as the API returns it; every school shape is picked from this. */
export const schoolApiSchema = z.object({
    schoolId: uuidSchema({ name: "School ID" }),
    districtId: uuidSchema({ name: "District ID" }).nullish(),
    addressId: uuidSchema({ name: "Address ID" }).nullish(),
    name: stringSchema({ name: "School name" }),
    description: stringSchema({ name: "Description" }).nullish(),
    slug: stringSchema({ name: "Slug" }),
    website: stringSchema({ name: "Website" }).nullish(),
    logoUrl: stringSchema({ name: "Logo" }).nullish(),
    coverImageUrl: stringSchema({ name: "Cover image" }).nullish(),
    sector: z.enum(SchoolSectorEnum).nullish(),
    type: z.enum(SchoolTypeEnum).nullish(),
    levels: z.array(z.enum(SchoolLevelEnum)).default([]),
    lowestGrade: z.enum(SchoolGradeEnum).nullish(),
    highestGrade: z.enum(SchoolGradeEnum).nullish(),
    studentCount: numberSchema({ name: "Student count" }).nullish(),
    contactMobile: stringSchema({ name: "Contact mobile" }).nullish(),
    contactEmail: stringSchema({ name: "Contact email" }).nullish(),
    facebookUrl: stringSchema({ name: "Facebook" }).nullish(),
    instagramUrl: stringSchema({ name: "Instagram" }).nullish(),
    linkedinUrl: stringSchema({ name: "LinkedIn" }).nullish(),
    xUrl: stringSchema({ name: "X" }).nullish(),
    youtubeUrl: stringSchema({ name: "YouTube" }).nullish(),
    marketingSubscribedAt: dateStringSchema({
        name: "Marketing subscribed at",
    }).nullish(),
    /** Null until staff verify a school an employer added. */
    verifiedAt: dateStringSchema({ name: "Verified at" }).nullish(),
});

export type ApiSchool = z.infer<typeof schoolApiSchema>;

/** Just enough of a job's school to tell if it is still awaiting verification. */
export const jobSchoolVerificationApiSchema = schoolApiSchema.pick({
    verifiedAt: true,
});
