import { z } from "zod";

import { APPLICANT_NOTE_MAX_LENGTH } from "@/lib/constants";
import {
  dateStringSchema,
  nameSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import { contactSchema } from "@/lib/schemas/contact/contact";
import {
  ApplicationDateFilterEnum,
  JobApplicationActivityTypeEnum,
  JobApplicationStatusEnum,
  PreferredContactMethodEnum,
} from "@/lib/types/job";
import {
  jobApplicationStatusSchema,
  recentApplicantApiSchema,
} from "./employer-dashboard";
import { screeningQuestionApiSchema } from "./screening-question";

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

export const applicantEducationApiSchema = z.object({
  contactEducationId: uuidSchema({ name: "Education ID" }),
  educationLevel: stringSchema({ name: "Education Level" }),
  nameOfSchool: stringSchema({ name: "School Name" }),
  typeOfSchool: stringSchema({ name: "School Type" }).nullish(),
  degree: stringSchema({ name: "Degree" }).nullish(),
  state: stringSchema({ name: "State" }).nullish(),
  graduationDate: stringSchema({ name: "Graduation Date" }).nullish(),
  isCurrentlyPersuing: z.boolean().nullish(),
});

export type ApiApplicantEducation = z.infer<typeof applicantEducationApiSchema>;

export const applicantEmploymentHistoryApiSchema = z.object({
  contactEmploymentHistoryId: uuidSchema({ name: "Employment ID" }),
  title: stringSchema({ name: "Title" }),
  schoolName: stringSchema({ name: "School Name" }),
  employerName: stringSchema({ name: "Employer Name" }).nullish(),
  employerCity: stringSchema({ name: "Employer City" }).nullish(),
  employerState: stringSchema({ name: "Employer State" }).nullish(),
  fromDate: stringSchema({ name: "From Date" }),
  toDate: stringSchema({ name: "To Date" }).nullish(),
  currentlyWorking: z.boolean().nullish(),
  description: stringSchema({ name: "Description" }).nullish(),
});

export type ApiApplicantEmploymentHistory = z.infer<
  typeof applicantEmploymentHistoryApiSchema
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
  /** The applicant's profile; null for guest applicants. */
  contact: contactSchema
    .pick({ profileUrl: true })
    .extend({
      educations: z.array(applicantEducationApiSchema).nullish(),
      employmentHistories: z
        .array(applicantEmploymentHistoryApiSchema)
        .nullish(),
    })
    .nullish(),
});

export type ApiApplicantDetails = z.infer<typeof applicantDetailsApiSchema>;

const screeningMatchScoreApiSchema = z.object({
  percentage: numberSchema({ name: "Match Percentage" }).nullish(),
  matchedQuestions: numberSchema({ name: "Matched Questions" }),
  unmatchedQuestions: numberSchema({ name: "Unmatched Questions" }),
  notEvaluatedQuestions: numberSchema({ name: "Not Evaluated Questions" }),
  totalApplicableQuestions: numberSchema({ name: "Applicable Questions" }),
});

const screeningApplicationAnswerApiSchema = z.object({
  jobApplicationQuestionAnswerId: uuidSchema({ name: "Answer ID" }),
  answerLabel: stringSchema({ name: "Answer" }),
  answerValue: stringSchema({ name: "Answer Value" }),
  isIdeal: z.boolean(),
});

/** A screening question with what the applicant answered to it. */
const screeningAnsweredQuestionApiSchema = screeningQuestionApiSchema.extend({
  applicationAnswers: z
    .array(screeningApplicationAnswerApiSchema)
    .nullish()
    .transform((answers) => answers ?? []),
});

/** Response shape for GET /employer/jobs/applicants/:jobApplicationId/screening-answers. */
export const screeningAnswerApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  matchScore: screeningMatchScoreApiSchema,
  questions: z.array(screeningAnsweredQuestionApiSchema),
});

export type ApiScreeningAnswer = z.infer<typeof screeningAnswerApiSchema>;

const applicantNoteContactApiSchema = z.object({
  contactId: uuidSchema({ name: "Contact ID" }),
  firstName: nameSchema({ name: "First Name" }),
  lastName: nameSchema({ name: "Last Name" }).nullish(),
  profileUrl: stringSchema({ name: "Profile Picture" }).nullish(),
});

/** A row of GET /employer/jobs/applicants/:jobApplicationId/activities. */
export const applicantActivityApiSchema = z.object({
  jobApplicationActivityId: uuidSchema({ name: "Activity ID" }),
  activityType: z.enum(JobApplicationActivityTypeEnum),
  status: z.enum(JobApplicationStatusEnum).nullish(),
  description: stringSchema({ name: "Description" }),
  createdAt: dateStringSchema({ name: "Activity Time" }),
  performer: applicantNoteContactApiSchema.nullish(),
});

export type ApiApplicantActivity = z.infer<typeof applicantActivityApiSchema>;

export const applicantActivityListApiSchema = z.array(
  applicantActivityApiSchema,
);

/** A row of GET /employer/jobs/applicants/:jobApplicationId/notes. */
export const applicantNoteApiSchema = z.object({
  jobApplicationNoteId: uuidSchema({ name: "Note ID" }),
  note: stringSchema({ name: "Note" }),
  createdBy: uuidSchema({ name: "Created By" }),
  updatedBy: uuidSchema({ name: "Updated By" }).nullish(),
  creator: applicantNoteContactApiSchema,
  createdAt: dateStringSchema({ name: "Created At" }),
});

export type ApiApplicantNote = z.infer<typeof applicantNoteApiSchema>;

export const applicantNoteListApiSchema = z.array(applicantNoteApiSchema);

export const applicantNoteFormSchema = z.object({
  note: stringSchema({ name: "Note" })
    .min(1, "Note is required")
    .max(
      APPLICANT_NOTE_MAX_LENGTH,
      `Note must be at most ${APPLICANT_NOTE_MAX_LENGTH} characters`,
    ),
});

export type ApplicantNoteForm = z.infer<typeof applicantNoteFormSchema>;

export const applicantNoteFormDefaultValues: ApplicantNoteForm = {
  note: "",
};

const applicantCertificationApiSchema = z.object({
  jobCertificationId: uuidSchema({ name: "Certification ID" }),
  certificationArea: stringSchema({ name: "Certification Area" }),
  certificationAreaType: stringSchema({ name: "Certification Type" }).nullish(),
  certificateId: stringSchema({ name: "Certificate ID" }).nullish(),
  issueDate: stringSchema({ name: "Issue Date" }).nullish(),
  expirationDate: stringSchema({ name: "Expiration Date" }).nullish(),
  doesNotExpire: z.boolean().nullish(),
});

export type ApiApplicantCertification = z.infer<
  typeof applicantCertificationApiSchema
>;

/** A row of GET /employer/jobs/applicants/documents, only the fields read. */
export const applicantWithDocumentsApiSchema = z.object({
  jobApplicationId: uuidSchema({ name: "Job Application ID" }),
  certifications: z
    .array(applicantCertificationApiSchema)
    .nullish()
    .transform((certifications) => certifications ?? []),
});

export type ApiApplicantWithDocuments = z.infer<
  typeof applicantWithDocumentsApiSchema
>;

export const applicantWithDocumentsListApiSchema = z.array(
  applicantWithDocumentsApiSchema,
);

const optionCountSchema = numberSchema({ name: "Count" });

/** GET /employer/jobs/applicants/filter-counts; each list counts with every filter but its own. */
export const applicantFilterCountsApiSchema = z.object({
  stage: z.array(
    z.object({ value: jobApplicationStatusSchema, count: optionCountSchema }),
  ),
  isAuthorizedToWork: z.array(
    z.object({ value: z.boolean(), count: optionCountSchema }),
  ),
  willingToRelocate: z.array(
    z.object({ value: z.boolean(), count: optionCountSchema }),
  ),
  applicationDate: z.array(
    z.object({
      value: z.enum(ApplicationDateFilterEnum),
      count: optionCountSchema,
    }),
  ),
  location: z.array(
    z.object({
      value: stringSchema({ name: "Location" }),
      count: optionCountSchema,
    }),
  ),
});

export type ApiApplicantFilterCounts = z.infer<
  typeof applicantFilterCountsApiSchema
>;

/** A row of GET /employer/jobs/applicants/locations. */
export const applicantLocationApiSchema = z.object({
  city: stringSchema({ name: "City" }),
  count: optionCountSchema,
});

export type ApiApplicantLocation = z.infer<typeof applicantLocationApiSchema>;

export const applicantLocationListApiSchema = z.array(
  applicantLocationApiSchema,
);
