import { z } from "zod";

import {
  dateStringSchema,
  nameSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import {
  PreferredContactMethodEnum,
  ScreeningQuestionInputTypeEnum,
} from "@/lib/types/job";
import {
  jobApplicationStatusSchema,
  recentApplicantApiSchema,
} from "./employer-dashboard";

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

const screeningQuestionOptionApiSchema = z.object({
  jobScreeningQuestionOptionId: uuidSchema({ name: "Option ID" }),
  value: stringSchema({ name: "Option Value" }),
  label: stringSchema({ name: "Option Label" }),
});

const screeningIdealAnswerApiSchema = z.object({
  jobScreeningIdealAnswerId: uuidSchema({ name: "Ideal Answer ID" }),
  idealAnswer: stringSchema({ name: "Ideal Answer" }),
});

export const screeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: uuidSchema({ name: "Question ID" }),
  question: stringSchema({ name: "Question" }),
  questionInputType: z.enum(ScreeningQuestionInputTypeEnum),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  minValue: numberSchema({ name: "Minimum Value" }).nullish(),
  maxValue: numberSchema({ name: "Maximum Value" }).nullish(),
  options: z.array(screeningQuestionOptionApiSchema),
  idealAnswers: z.array(screeningIdealAnswerApiSchema),
  isMatched: z.boolean().nullish(),
});

export type ApiScreeningQuestion = z.infer<typeof screeningQuestionApiSchema>;

const screeningMatchScoreApiSchema = z.object({
  percentage:  numberSchema({ name: "Match Percentage" }).nullish(),
  matchedQuestions: numberSchema({ name: "Matched Questions" }),
  unmatchedQuestions: numberSchema({ name: "Unmatched Questions" }),
  notEvaluatedQuestions: numberSchema({ name: "Not Evaluated Questions" }),
  totalApplicableQuestions: numberSchema({ name: "Applicable Questions" }),
});

/** Response shape for GET /employer/jobs/applicants/:jobApplicationId/screening-answers. */
export const screeningAnswerApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  matchScore: screeningMatchScoreApiSchema,
  questions: z.array(screeningQuestionApiSchema),
});

export type ApiScreeningAnswer = z.infer<typeof screeningAnswerApiSchema>;
