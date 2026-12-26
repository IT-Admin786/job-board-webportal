import { z } from "zod";

import {
  booleanSchema,
  enumSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import { GenderEnum } from "@/lib/types";
import { EducationLevel } from "@/lib/types/job-application";
import { addressApiSchema } from "./address";

/**
 * Response of GET /contacts/application-autofill. Formats are left to the form
 * to check, so one outdated profile value doesn't drop the whole autofill.
 */
export const jobApplicationAutofillApiSchema = z.object({
  firstName: stringSchema({ name: "First name" }).nullish(),
  lastName: stringSchema({ name: "Last name" }).nullish(),
  email: stringSchema({ name: "Email" }).nullish(),
  primaryMobile: stringSchema({ name: "Primary mobile" }).nullish(),
  linkedinUrl: stringSchema({ name: "Linkedin URL" }).nullish(),
  gender: enumSchema(GenderEnum, { name: "Gender" }).nullish(),
  address: addressApiSchema
    .omit({ addressId: true })
    .extend({ zipCode: stringSchema({ name: "Zip code" }) })
    .nullish(),
  educations: z.array(
    z.object({
      educationLevel: enumSchema(EducationLevel, { name: "Education level" }),
      nameOfSchool: stringSchema({ name: "School name" }),
      degree: stringSchema({ name: "Degree" }).nullish(),
      gpa: stringSchema({ name: "GPA" }).nullish(),
      graduationDate: stringSchema({ name: "Graduation date" }).nullish(),
      address: stringSchema({ name: "Address" }).nullish(),
      isCurrentlyPersuing: booleanSchema({
        name: "Currently pursuing",
      }).nullish(),
    }),
  ),
  employmentHistories: z.array(
    z.object({
      schoolName: stringSchema({ name: "School name" }),
      title: stringSchema({ name: "Title" }),
      description: stringSchema({ name: "Description" }).nullish(),
      fromDate: stringSchema({ name: "From date" }),
      toDate: stringSchema({ name: "To date" }).nullish(),
      currentlyWorking: booleanSchema({ name: "Currently working" }).nullish(),
    }),
  ),
  certifications: z.array(
    z.object({
      certificationArea: stringSchema({ name: "Certification area" }),
      certificateId: stringSchema({ name: "Certificate ID" }).nullish(),
      issueDate: stringSchema({ name: "Issue date" }).nullish(),
      expirationDate: stringSchema({ name: "Expiration date" }).nullish(),
      doesNotExpire: booleanSchema({ name: "Does not expire" }).nullish(),
      address: stringSchema({ name: "Address" }).nullish(),
    }),
  ),
  resumeUrl: stringSchema({ name: "Resume URL" }).nullish(),
  coverLetterDocumentId: uuidSchema({ name: "Cover letter ID" }).nullish(),
});

export type ApiJobApplicationAutofill = z.infer<
  typeof jobApplicationAutofillApiSchema
>;
