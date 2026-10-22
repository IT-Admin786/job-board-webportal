import { type DefaultValues } from "react-hook-form";
import { z } from "zod";

import { LINKEDIN_URL_REGEX } from "@/lib/constants";
import {
  emailSchema,
  genderSchema,
  mobileSchema,
  nameSchema,
  stringSchema,
  urlSchema,
} from "@/lib/schemas/common";

export const employerSignUpSchema = z.object({
  workEmail: emailSchema,
  firstName: nameSchema({ name: "First name" }),
  lastName: nameSchema({ name: "Last name" }),
  mobile: mobileSchema({ name: "Mobile" }).transform(String),
  gender: genderSchema({ name: "Gender" }).nullish(),
  dob: stringSchema({ name: "Date of birth" }).nullish(),
  linkedinUrl: urlSchema({ name: "Linkedin URL" })
    .refine(
      (url) => LINKEDIN_URL_REGEX.test(url),
      "Linkedin URL must be a linkedin.com link",
    )
    .nullish(),
  unverifiedSchoolName: stringSchema({ name: "School name" }).min(
    1,
    "School name is required",
  ),
  agreedToTerms: z.literal(true, "You must agree to the terms to continue"),
});

export type EmployerSignUpInput = z.input<typeof employerSignUpSchema>;
export type EmployerSignUp = z.infer<typeof employerSignUpSchema>;

export const employerSignUpDefaultValues: DefaultValues<EmployerSignUpInput> = {
  workEmail: "",
  firstName: "",
  lastName: "",
  mobile: "",
  gender: null,
  dob: null,
  linkedinUrl: null,
  unverifiedSchoolName: "",
  agreedToTerms: undefined,
};
