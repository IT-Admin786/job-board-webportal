import { z } from "zod";

import {
  COUNTRY_NAME_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH,
  NAME_REGEX,
} from "@/lib/constants";
import type { CommonSchemaOptions } from "@/lib/types";
import { getSchemaFieldName } from "@/lib/utils";

export const numberSchema = (options?: CommonSchemaOptions) => {
  return z.coerce.number<string>(getSchemaFieldName(options?.name));
};

/**
 * Validates a Name field
 */
export function nameSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);
  const pattern = options?.regex ?? NAME_REGEX;

  return z
    .string()
    .trim()
    .min(1, `${fieldName} is required.`)
    .max(
      COUNTRY_NAME_MAX_LENGTH,
      `${fieldName} cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
    )
    .regex(pattern, `${fieldName} contains invalid characters.`);
}

export const emailSchema = z
  .email("Please enter a valid email address")
  .trim()
  .min(1, "Email is required");

export function descriptionSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);

  return z
    .string()
    .trim()
    .min(1, `${fieldName} is required.`)
    .max(
      DESCRIPTION_MAX_LENGTH,
      `${fieldName} cannot exceed ${DESCRIPTION_MAX_LENGTH} characters`,
    );
}
