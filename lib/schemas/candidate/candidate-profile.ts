import { z } from "zod";

import {
  CONTACT_NAME_MIN_LENGTH,
  COUNTRY_NAME_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH,
  DOCUMENT_MAX_SIZE_IN_BYTES,
  DOCUMENT_MAX_SIZE_IN_MB,
  GPA_REGEX,
  LINKEDIN_URL_REGEX,
  NAME_REGEX,
  PROFILE_PHOTO_MIME_TYPES,
  ZIP_CODE_REGEX,
} from "@/lib/constants";
import { PURSUABLE_EDUCATION_LEVELS } from "@/lib/constants/job-applications";
import {
  genderSchema,
  mobileSchema,
  nameSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import {
  contactEmailSchema,
  contactMobileSchema,
  contactSchema,
} from "@/lib/schemas/contact/contact";
import {
  applicantEducationApiSchema,
  applicantEmploymentHistoryApiSchema,
} from "@/lib/schemas/employer/employer-applications";
import { PreferredContactMethodEnum } from "@/lib/types";
import { EducationLevel } from "@/lib/types/job-application";
import { getExternalUrl } from "@/lib/utils";
import { contactDocumentApiSchema } from "./contact-document";

export const candidateEducationApiSchema = applicantEducationApiSchema.extend({
  gpa: stringSchema({ name: "GPA" }).nullish(),
});

export type ApiCandidateEducation = z.infer<typeof candidateEducationApiSchema>;

export const candidateCertificationApiSchema = z.object({
  contactCertificationId: uuidSchema({ name: "Certification ID" }),
  certificationArea: stringSchema({ name: "Certification Area" }),
  certificateId: stringSchema({ name: "Certificate ID" }).nullish(),
  issueDate: stringSchema({ name: "Issue Date" }).nullish(),
  expirationDate: stringSchema({ name: "Expiration Date" }).nullish(),
  doesNotExpire: z.boolean().nullish(),
});

export type ApiCandidateCertification = z.infer<
  typeof candidateCertificationApiSchema
>;

const candidateAddressApiSchema = z.object({
  contactAddressId: uuidSchema({ name: "Address ID" }),
  label: stringSchema({ name: "Address Label" }),
  city: stringSchema({ name: "City" }),
  state: stringSchema({ name: "State" }),
  zipCode: stringSchema({ name: "ZIP Code" }),
});

/** Response shape for GET and PUT /candidate/profile. */
export const candidateProfileApiSchema = contactSchema
  .pick({ firstName: true, lastName: true, profileUrl: true })
  .extend({
    contactId: uuidSchema({ name: "Contact ID" }),
    gender: genderSchema({ name: "Gender" }).nullish(),
    dob: stringSchema({ name: "Date of Birth" }).nullish(),
    bio: stringSchema({ name: "Bio" }).nullish(),
    linkedinUrl: stringSchema({ name: "LinkedIn URL" }).nullish(),
    preferredContactMethod: z.enum(PreferredContactMethodEnum).nullish(),
    emails: z.array(contactEmailSchema).nullish(),
    mobiles: z.array(contactMobileSchema).nullish(),
    addresses: z.array(candidateAddressApiSchema).nullish(),
    employmentHistories: z.array(applicantEmploymentHistoryApiSchema).nullish(),
    educations: z.array(candidateEducationApiSchema).nullish(),
    documents: z.array(contactDocumentApiSchema).nullish(),
    certifications: z.array(candidateCertificationApiSchema).nullish(),
    profileCompletion: z.object({
      percentage: numberSchema({ name: "Profile Completion" }),
    }),
  });

export type ApiCandidateProfile = z.infer<typeof candidateProfileApiSchema>;

const requiredTextSchema = (name: string) =>
  stringSchema({ name })
    .min(1, `${name} is required.`)
    .max(
      COUNTRY_NAME_MAX_LENGTH,
      `${name} cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
    );

const nameMinLengthMessage = (name: string) =>
  `${name} must be at least ${CONTACT_NAME_MIN_LENGTH} characters.`;

const nameMaxLengthMessage = (name: string) =>
  `${name} cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`;

const profileNameFormSchema = z.object({
  firstName: nameSchema({ name: "First Name" }).min(
    CONTACT_NAME_MIN_LENGTH,
    nameMinLengthMessage("First Name"),
  ),
  lastName: stringSchema({ name: "Last Name" })
    .max(COUNTRY_NAME_MAX_LENGTH, nameMaxLengthMessage("Last Name"))
    .regex(NAME_REGEX, "Last Name contains invalid characters.")
    .refine(
      (value) => value === "" || value.length >= CONTACT_NAME_MIN_LENGTH,
      nameMinLengthMessage("Last Name"),
    ),
});

export type ProfileNameFormValues = z.infer<typeof profileNameFormSchema>;

export const aboutFormSchema = z.object({
  bio: stringSchema({ name: "Bio" }).max(
    DESCRIPTION_MAX_LENGTH,
    `Bio cannot exceed ${DESCRIPTION_MAX_LENGTH} characters.`,
  ),
});

export type AboutFormValues = z.infer<typeof aboutFormSchema>;

export const basicInformationFormSchema = z.object({
  gender: genderSchema({ name: "Gender" }).nullable(),
  dob: stringSchema({ name: "Date of Birth" }),
  mobile: mobileSchema({ name: "Phone Number" }).min(
    1,
    "Phone Number is required.",
  ),
  linkedinUrl: stringSchema({ name: "LinkedIn URL" })
    .transform((value) => getExternalUrl(value) ?? value)
    .refine(
      (value) => value === "" || LINKEDIN_URL_REGEX.test(value),
      "Enter a linkedin.com link.",
    ),
  preferredContactMethod: z.enum(PreferredContactMethodEnum).nullable(),
  city: requiredTextSchema("City"),
  state: requiredTextSchema("State"),
  zipCode: stringSchema({ name: "ZIP Code" })
    .min(1, "ZIP Code is required.")
    .regex(ZIP_CODE_REGEX, "Enter a 5-digit ZIP code or ZIP+4."),
});

export type BasicInformationFormValues = z.infer<
  typeof basicInformationFormSchema
>;

export type CandidateProfileFormValues = ProfileNameFormValues &
  AboutFormValues &
  BasicInformationFormValues;

/** Free text the backend checks only for length, such as a school name. */
const namedTextSchema = (name: string) =>
  stringSchema({ name })
    .min(CONTACT_NAME_MIN_LENGTH, nameMinLengthMessage(name))
    .max(COUNTRY_NAME_MAX_LENGTH, nameMaxLengthMessage(name));

export const candidateEducationFormSchema = z
  .object({
    educationLevel: z.enum(EducationLevel, "Education Level is required."),
    nameOfSchool: namedTextSchema("Name"),
    degree: stringSchema({ name: "Degree" }),
    gpa: stringSchema({ name: "GPA" }).refine(
      (value) => value === "" || GPA_REGEX.test(value),
      "Enter a GPA with up to 2 decimals, such as 3.75.",
    ),
    state: stringSchema({ name: "State" }),
    graduationDate: stringSchema({ name: "Graduation Date" }),
    isCurrentlyPersuing: z.boolean(),
  })
  .refine(
    ({ educationLevel, isCurrentlyPersuing, graduationDate }) =>
      (isCurrentlyPersuing &&
        PURSUABLE_EDUCATION_LEVELS.includes(educationLevel)) ||
      graduationDate !== "",
    { message: "Graduation Date is required.", path: ["graduationDate"] },
  );

export type CandidateEducationFormValues = z.infer<
  typeof candidateEducationFormSchema
>;

export const candidateCertificationFormSchema = z
  .object({
    certificationArea: namedTextSchema("Certification Area"),
    certificateId: stringSchema({ name: "Certificate ID" }),
    issueDate: stringSchema({ name: "Issue Date" }),
    expirationDate: stringSchema({ name: "Expiration Date" }),
    doesNotExpire: z.boolean(),
  })
  .superRefine(({ doesNotExpire, issueDate, expirationDate }, context) => {
    if (doesNotExpire) {
      return;
    }

    if (expirationDate === "") {
      context.addIssue({
        code: "custom",
        message: "Expiration Date is required.",
        path: ["expirationDate"],
      });
    } else if (issueDate !== "" && expirationDate < issueDate) {
      context.addIssue({
        code: "custom",
        message: "Expiration Date can't be before the Issue Date.",
        path: ["expirationDate"],
      });
    }
  });

export type CandidateCertificationFormValues = z.infer<
  typeof candidateCertificationFormSchema
>;

export const candidateExperienceFormSchema = z
  .object({
    title: namedTextSchema("Job Title"),
    schoolName: namedTextSchema("School Name"),
    employerName: stringSchema({ name: "Employer" }).max(
      COUNTRY_NAME_MAX_LENGTH,
      nameMaxLengthMessage("Employer"),
    ),
    employerCity: stringSchema({ name: "City" }),
    employerState: stringSchema({ name: "State" }),
    fromDate: stringSchema({ name: "Start Date" }).min(
      1,
      "Start Date is required.",
    ),
    toDate: stringSchema({ name: "End Date" }),
    currentlyWorking: z.boolean(),
    description: stringSchema({ name: "Description" }).max(
      DESCRIPTION_MAX_LENGTH,
      `Description cannot exceed ${DESCRIPTION_MAX_LENGTH} characters.`,
    ),
  })
  .superRefine(({ currentlyWorking, fromDate, toDate }, context) => {
    if (currentlyWorking) {
      return;
    }

    if (toDate === "") {
      context.addIssue({
        code: "custom",
        message: "End Date is required.",
        path: ["toDate"],
      });
    } else if (fromDate !== "" && toDate < fromDate) {
      context.addIssue({
        code: "custom",
        message: "End Date can't be before the Start Date.",
        path: ["toDate"],
      });
    }
  });

export type CandidateExperienceFormValues = z.infer<
  typeof candidateExperienceFormSchema
>;

export const profilePhotoSchema = z
  .file("Photo is required.")
  .max(
    DOCUMENT_MAX_SIZE_IN_BYTES,
    `Photo cannot exceed ${DOCUMENT_MAX_SIZE_IN_MB}MB.`,
  )
  .mime(PROFILE_PHOTO_MIME_TYPES, "Photo must be a JPG or PNG image.");

/** The name and photo at the top of a profile; photo stays null until a new one is picked. */
export const profileIntroFormSchema = profileNameFormSchema.extend({
  photo: profilePhotoSchema.nullable(),
});

export type ProfileIntroFormValues = z.infer<typeof profileIntroFormSchema>;
