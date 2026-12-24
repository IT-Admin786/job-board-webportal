import { z } from "zod";

import {
  emailSchema,
  nameSchema,
  stringSchema,
  urlSchema,
} from "@/lib/schemas/common";

export const resumeEducationSchema = z.object({
  organization: stringSchema({ name: "Organization" }).nullish(),
  degree: stringSchema({ name: "Degree" }).nullish(),
  startDate: stringSchema({ name: "Start Date" }).nullish(),
  endDate: stringSchema({ name: "End Date" }).nullish(),
  isCurrent: z.boolean().nullish(),
});

export const resumeWorkExperienceSchema = z.object({
  organization: stringSchema({ name: "Organization" }).nullish(),
  jobTitle: stringSchema({ name: "Job Title" }).nullish(),
  startDate: stringSchema({ name: "Start Date" }).nullish(),
  endDate: stringSchema({ name: "End Date" }).nullish(),
  isCurrent: z.boolean().nullish(),
});

export const resumeDateSchema = z.object({
  date: stringSchema({ name: "Date" }).nullish(),
  precision: stringSchema({ name: "Precision" }).nullish(),
});

export const resumeCertificationSchema = z.object({
  name: stringSchema({ name: "Name" }).nullish(),
  issuer: stringSchema({ name: "Issuer" }).nullish(),
  date: resumeDateSchema.nullish(),
});

export const resumeContactSchema = z.object({
  firstName: nameSchema({ name: "First Name" }).nullish(),
  lastName: nameSchema({ name: "Last Name" }).nullish(),
  email: emailSchema.nullish(),
  phone: stringSchema({ name: "Phone" }).nullish(),
  linkedinUrl: urlSchema({ name: "Linkedin URL" }).nullish(),
  state: stringSchema({ name: "State" }).nullish(),
  city: stringSchema({ name: "City" }).nullish(),
  country: stringSchema({ name: "Country" }).nullish(),
  postalCode: stringSchema({ name: "Zip Code" }).nullish(),
  education: z.array(resumeEducationSchema).nullish(),
  workExperience: z.array(resumeWorkExperienceSchema).nullish(),
  certifications: z.array(resumeCertificationSchema).nullish(),
});

export type ResumeContact = z.infer<typeof resumeContactSchema>;
export type ResumeEducation = z.infer<typeof resumeEducationSchema>;
export type ResumeWorkExperience = z.infer<typeof resumeWorkExperienceSchema>;
export type ResumeCertification = z.infer<typeof resumeCertificationSchema>;
