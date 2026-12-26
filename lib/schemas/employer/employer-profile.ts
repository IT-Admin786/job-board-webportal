import { z } from "zod";

import { COUNTRY_NAME_MAX_LENGTH } from "@/lib/constants";
import {
  basicInformationFormSchema,
  type AboutFormValues,
  type ProfileNameFormValues,
} from "@/lib/schemas/candidate/candidate-profile";
import {
  mobileSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import {
  contactEmailSchema,
  contactMobileSchema,
  contactSchema,
} from "@/lib/schemas/contact/contact";
import { jobApiSchema } from "@/lib/schemas/jobs/job";
import { schoolApiSchema } from "@/lib/schemas/schools/school";
import { SchoolSectorEnum, SchoolTypeEnum } from "@/lib/types/school";
import { getExternalUrl } from "@/lib/utils";
import { applicantEmploymentHistoryApiSchema } from "./employer-applications";

/** Response of PUT /employer, only the fields kept in step after a save. */
export const employerAccountApiSchema = contactSchema
  .pick({
    firstName: true,
    lastName: true,
    profileUrl: true,
  })
  .extend({ mobiles: z.array(contactMobileSchema).nullish() });

export type ApiEmployerAccount = z.infer<typeof employerAccountApiSchema>;

/** The school in GET employer profile, only the fields the profile reads. */
const employerProfileSchoolApiSchema = schoolApiSchema.pick({
  schoolId: true,
  name: true,
  slug: true,
  verifiedAt: true,
  sector: true,
  type: true,
  studentCount: true,
  website: true,
});

export type ApiEmployerProfileSchool = z.infer<
  typeof employerProfileSchoolApiSchema
>;

/** Response of GET employer profile: the employer's own details, school and work history. */
export const employerProfileApiSchema = z.object({
  contactId: uuidSchema({ name: "Contact ID" }),
  firstName: stringSchema({ name: "First Name" }),
  lastName: stringSchema({ name: "Last Name" }).nullish(),
  jobTitle: stringSchema({ name: "Role / Title" }).nullish(),
  department: stringSchema({ name: "Department" }).nullish(),
  bio: stringSchema({ name: "Bio" }).nullish(),
  profileUrl: stringSchema({ name: "Profile photo" }).nullish(),
  linkedinUrl: stringSchema({ name: "LinkedIn" }).nullish(),
  unverifiedSchoolName: stringSchema({ name: "School name" }).nullish(),
  emails: z.array(contactEmailSchema.pick({ email: true })).nullish(),
  mobiles: z.array(contactMobileSchema.pick({ mobile: true })).nullish(),
  school: employerProfileSchoolApiSchema.nullish(),
  employmentHistories: z.array(applicantEmploymentHistoryApiSchema).nullish(),
});

export type ApiEmployerProfile = z.infer<typeof employerProfileApiSchema>;

/** One of the employer's most recently posted active jobs. Dates come as "yyyy-MM-dd". */
const employerActiveJobApiSchema = jobApiSchema
  .pick({
    jobId: true,
    title: true,
    slug: true,
    contractType: true,
    locationType: true,
  })
  .extend({
    postedOn: stringSchema({ name: "Posted On" }).nullish(),
    city: stringSchema({ name: "City" }).nullish(),
    state: stringSchema({ name: "State" }).nullish(),
    stateCode: stringSchema({ name: "State code" }).nullish(),
    /** The API sends the count as a string, such as "34". */
    totalApplicants: numberSchema({ name: "Total Applicants" }),
  });

export type ApiEmployerActiveJob = z.infer<typeof employerActiveJobApiSchema>;

const employerRecruitingStatsApiSchema = z.object({
  activeJobs: numberSchema({ name: "Active Jobs" }),
  totalApplicants: numberSchema({ name: "Total Applicants" }),
  /** Hired applicants. */
  positionsFilled: numberSchema({ name: "Positions Filled" }),
});

/** Response of GET employer recruiting overview: the latest active jobs and the stats. */
export const employerRecruitingOverviewApiSchema = z.object({
  recentActiveJobs: z.array(employerActiveJobApiSchema),
  stats: employerRecruitingStatsApiSchema,
});

export type ApiEmployerRecruitingOverview = z.infer<
  typeof employerRecruitingOverviewApiSchema
>;

const textSchema = (name: string) =>
  stringSchema({ name }).max(
    COUNTRY_NAME_MAX_LENGTH,
    `${name} cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
  );

const requiredTextSchema = (name: string) =>
  textSchema(name).min(1, `${name} is required.`);

/** Role, department, phone and LinkedIn; the work email is the login address and isn't edited here. */
const employerBasicInformationFormSchema = basicInformationFormSchema
  .pick({ linkedinUrl: true })
  .extend({
    jobTitle: textSchema("Role / Title"),
    department: textSchema("Department"),
    mobile: mobileSchema({ name: "Phone Number" }),
  });

export type EmployerBasicInformationFormValues = z.infer<
  typeof employerBasicInformationFormSchema
>;

/** A saved phone can be changed but not removed, since the backend can't clear it. */
export function getEmployerBasicInformationFormSchema(hasSavedMobile: boolean) {
  return hasSavedMobile
    ? employerBasicInformationFormSchema.extend({
        mobile: mobileSchema({ name: "Phone Number" }).min(
          1,
          "Phone Number is required.",
        ),
      })
    : employerBasicInformationFormSchema;
}

export type EmployerProfileFormValues = ProfileNameFormValues &
  AboutFormValues &
  EmployerBasicInformationFormValues;

/** Starts empty (null) in the form, and must be filled in before saving. */
const requiredSelection = <TSchema extends z.ZodType>(
  schema: TSchema,
  message: string,
) =>
  schema.nullable().superRefine((value, context) => {
    if (value === null) {
      context.addIssue({ code: "custom", message });
    }
  });

/** The school's details, all filled in together. */
export const employerSchoolFormSchema = z.object({
  sector: requiredSelection(z.enum(SchoolSectorEnum), "Sector is required."),
  type: requiredSelection(z.enum(SchoolTypeEnum), "School type is required."),
  studentCount: requiredSelection(
    z
      .number("Student count is invalid.")
      .int("Student count is invalid.")
      .min(1, "Student count must be at least 1."),
    "Student count is required.",
  ),
  website: requiredTextSchema("Website")
    .transform((value) => getExternalUrl(value) ?? value)
    .refine(
      (value) => getExternalUrl(value) !== undefined,
      "Enter a website, such as www.your-school.org.",
    ),
});

export type EmployerSchoolFormValues = z.infer<typeof employerSchoolFormSchema>;
