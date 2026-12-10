import { z } from "zod";

import { numberSchema, stringSchema, uuidSchema } from "@/lib/schemas/common";
import { schoolApiSchema } from "./school";

/** A row of GET /schools, and GET /schools/:slug: a listed school with its open jobs count. */
export const schoolPublicApiSchema = schoolApiSchema
    .pick({
        schoolId: true,
        name: true,
        slug: true,
        description: true,
        website: true,
        logoUrl: true,
        coverImageUrl: true,
        sector: true,
        type: true,
        levels: true,
        lowestGrade: true,
        highestGrade: true,
        studentCount: true,
        contactMobile: true,
        contactEmail: true,
        facebookUrl: true,
        instagramUrl: true,
        linkedinUrl: true,
        xUrl: true,
        youtubeUrl: true,
    })
    .extend({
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
                addressLine1: z.string().nullish(),
                city: z.string().nullish(),
                state: z.string().nullish(),
                stateCode: z.string().nullish(),
                zipCode: z.coerce.string().nullish(),
                location: z
                    .object({
                        coordinates: z.tuple([numberSchema(), numberSchema()]),
                    })
                    .nullish(),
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
