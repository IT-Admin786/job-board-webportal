import { z } from "zod";

import {
  dateStringSchema,
  emailSchema,
  nameSchema,
  stringSchema,
  urlSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import { roleSchema } from "@/lib/schemas/role";
import { EmailMobileTypeEnum } from "@/lib/types";

export const contactEmailSchema = z.object({
  emailId: uuidSchema(),
  contactId: uuidSchema(),
  email: emailSchema,
  verifiedAt: dateStringSchema().nullish(),
  emailType: z.enum(EmailMobileTypeEnum),
});

export const contactMobileSchema = z.object({
  mobileId: uuidSchema(),
  contactId: uuidSchema(),
  mobile: stringSchema().nullish(),
  verifiedAt: dateStringSchema().nullish(),
  mobileType: z.enum(EmailMobileTypeEnum),
});

export const contactSchema = z.object({
  contactId: uuidSchema().nullish(),
  firstName: nameSchema(),
  lastName: nameSchema().nullish(),
  profileUrl: urlSchema().nullish(),
  unverifiedSchoolName: nameSchema().nullish(),
  role: roleSchema,
  emails: z.array(contactEmailSchema),
  mobiles: z.array(contactMobileSchema),
});

export type Contact = z.infer<typeof contactSchema>;
