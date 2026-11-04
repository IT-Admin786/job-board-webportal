import { z } from "zod";

import {
  dateStringSchema,
  nameSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import {
  addressApiSchema,
  jobApiSchema,
  jobCategoryApiSchema,
} from "@/lib/schemas/jobs";
import {
  JobApplicationStatusEnum,
  JobStatusEnum,
  PreferredContactMethodEnum,
} from "@/lib/types/job";
import { jobProfileApiSchema } from "./post-job";

export const jobApplicationStatusSchema = z.enum(JobApplicationStatusEnum);

export const jobStatusSchema = z.enum(JobStatusEnum);

/** Response shape for GET /employer/jobs/dashboard-summary. */
export const employerDashboardSummaryApiSchema = z.object({
  activeJobs: numberSchema({ name: "Active Jobs" }),
  totalApplicants: numberSchema({ name: "Total Applicants" }),
  expiringSoon: numberSchema({ name: "Expiring Soon" }),
});

export type ApiEmployerDashboardSummary = z.infer<
  typeof employerDashboardSummaryApiSchema
>;

/** A row of GET /employer/jobs/performance. Dates come as "yyyy-MM-dd". */
export const jobPerformanceApiSchema = z.object({
  jobId: uuidSchema({ name: "Job ID" }),
  title: stringSchema({ name: "Job Title" }),
  slug: stringSchema({ name: "Job Slug" }),
  status: jobStatusSchema.nullish(),
  totalApplicants: numberSchema({ name: "Total Applicants" }),
  postedOn: stringSchema({ name: "Posted On" }).nullish(),
  expiresAt: stringSchema({ name: "Expires At" }).nullish(),
});

export type ApiJobPerformance = z.infer<typeof jobPerformanceApiSchema>;

export const jobPerformanceListApiSchema = z.array(jobPerformanceApiSchema);

/** Response shape for GET /employer/jobs/:jobId/details. */
export const employerJobDetailApiSchema = jobApiSchema.extend({
  status: jobStatusSchema.nullish(),
  category: jobCategoryApiSchema.nullish(),
  profile: jobProfileApiSchema.nullish(),
  address: addressApiSchema.nullish(),
});

export type ApiEmployerJobDetail = z.infer<typeof employerJobDetailApiSchema>;

/** A row of GET /employer/jobs/applicants/recent. */
export const recentApplicantApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  firstName: nameSchema({ name: "First Name" }).nullish(),
  middleName: stringSchema({ name: "Middle Name" }).nullish(),
  lastName: nameSchema({ name: "Last Name" }).nullish(),
  status: jobApplicationStatusSchema.nullish(),
  appliedAt: dateStringSchema({ name: "Applied At" }).nullish(),
  job: z.object({
    jobId: uuidSchema({ name: "Job ID" }),
    title: stringSchema({ name: "Job Title" }),
  }),
});

export type ApiRecentApplicant = z.infer<typeof recentApplicantApiSchema>;

export const recentApplicantListApiSchema = z.array(recentApplicantApiSchema);

/** A row of GET /employer/jobs/applicants. */
export const applicantApiSchema = recentApplicantApiSchema.extend({
  yearsOfExperience: numberSchema({ name: "Years of Experience" }).nullish(),
  city: stringSchema({ name: "City" }).nullish(),
  state: stringSchema({ name: "State" }).nullish(),
  country: stringSchema({ name: "Country" }).nullish(),
});

export type ApiApplicant = z.infer<typeof applicantApiSchema>;

export const applicantListApiSchema = z.array(applicantApiSchema);

export const applicantAttachmentApiSchema = z.object({
  jobAttachmentId: uuidSchema({ name: "Attachment ID" }),
  name: stringSchema({ name: "File Name" }),
  attachmentUrl: stringSchema({ name: "File URL" }),
  mimeType: stringSchema({ name: "File Type" }).nullish(),
  size: numberSchema({ name: "File Size" }).nullish(),
});

export type ApiApplicantAttachment = z.infer<
  typeof applicantAttachmentApiSchema
>;

/** Response shape for GET /employer/jobs/applicants/:jobApplicationId. */
export const applicantDetailsApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  firstName: nameSchema({ name: "First Name" }).nullish(),
  middleName: stringSchema({ name: "Middle Name" }).nullish(),
  lastName: nameSchema({ name: "Last Name" }).nullish(),
  email: stringSchema({ name: "Email" }).nullish(),
  primaryMobile: stringSchema({ name: "Mobile" }).nullish(),
  alternateMobile: stringSchema({ name: "Alternate Mobile" }).nullish(),
  linkedinUrl: stringSchema({ name: "LinkedIn URL" }).nullish(),
  profilePicture: stringSchema({ name: "Profile Picture" }).nullish(),
  yearsOfExperience: numberSchema({ name: "Years of Experience" }).nullish(),
  city: stringSchema({ name: "City" }).nullish(),
  state: stringSchema({ name: "State" }).nullish(),
  country: stringSchema({ name: "Country" }).nullish(),
  postalCode: stringSchema({ name: "Postal Code" }).nullish(),
  isAuthorizedToWork: z.boolean().nullish(),
  willingToRelocate: z.boolean().nullish(),
  referralSource: stringSchema({ name: "Referral Source" }).nullish(),
  preferredContactMethod: z.enum(PreferredContactMethodEnum).nullish(),
  status: jobApplicationStatusSchema.nullish(),
  appliedAt: dateStringSchema({ name: "Applied At" }).nullish(),
  reviewedAt: dateStringSchema({ name: "Reviewed At" }).nullish(),
  remark: stringSchema({ name: "Remark" }).nullish(),
  resume: applicantAttachmentApiSchema.nullish(),
  coverLetter: applicantAttachmentApiSchema.nullish(),
  job: z.object({
    jobId: uuidSchema({ name: "Job ID" }),
    title: stringSchema({ name: "Job Title" }),
  }),
  reviewer: z
    .object({
      contactId: uuidSchema({ name: "Reviewer ID" }),
      firstName: nameSchema({ name: "Reviewer First Name" }),
      lastName: nameSchema({ name: "Reviewer Last Name" }).nullish(),
    })
    .nullish(),
});

export type ApiApplicantDetails = z.infer<typeof applicantDetailsApiSchema>;
