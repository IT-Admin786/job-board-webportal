import { z } from "zod";

import { CONTACT_MESSAGE_MIN_LENGTH } from "@/lib/constants";
import {
  descriptionSchema,
  emailSchema,
  nameSchema,
} from "@/lib/schemas/common";

export const contactUsSchema = z.object({
  name: nameSchema({ name: "Full Name" }),
  email: emailSchema,
  subject: descriptionSchema({ name: "Subject", required: true }),
  message: descriptionSchema({ name: "Message", required: true }).min(
    CONTACT_MESSAGE_MIN_LENGTH,
    `Message must be at least ${CONTACT_MESSAGE_MIN_LENGTH} characters`,
  ),
});

export type ContactUs = z.input<typeof contactUsSchema>;

export const contactUsDefaultValues: ContactUs = {
  name: "",
  email: "",
  subject: "",
  message: "",
};
