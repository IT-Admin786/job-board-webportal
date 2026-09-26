import { z } from "zod";

import {
  COUNTRY_NAME_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH,
  NAME_REGEX,
} from "@/lib/constants";
import type {
  CommonSchemaOptions,
  CommonSchemaOptionsOptional,
  CommonSchemaOptionsRequired,
} from "@/lib/types";
import { getSchemaFieldName } from "@/lib/utils";

export const numberSchema = (options?: CommonSchemaOptions) => {
  return z.coerce.number<string>(getSchemaFieldName(options?.name));
};

/**
 * Validates a Name field
 */
export function nameSchema(options?: CommonSchemaOptionsRequired): z.ZodString;
export function nameSchema(
  options?: CommonSchemaOptionsOptional,
): z.ZodOptional<z.ZodNullable<z.ZodString>>;
export function nameSchema(options?: CommonSchemaOptions) {
  const isRequired = options?.required ?? true;
  const fieldName = getSchemaFieldName(options?.name);
  const pattern = options?.regex ?? NAME_REGEX;
  let base = z.string().trim();

  if (isRequired) {
    base = base.min(1, `${fieldName} is required.`);
  }

  base = base
    .max(
      COUNTRY_NAME_MAX_LENGTH,
      `${fieldName} cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
    )
    .regex(pattern, `${fieldName} contains invalid characters.`);

  if (!isRequired) {
    return base.nullish();
  }

  return base;
}

export const emailSchema = z
  .email("Please enter a valid email address")
  .trim()
  .min(1, "Email is required");

export function descriptionSchema(
  options: CommonSchemaOptionsRequired & { required: true },
): z.ZodString;
export function descriptionSchema(
  options?: CommonSchemaOptionsOptional,
): z.ZodOptional<z.ZodNullable<z.ZodString>>;
export function descriptionSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);

  const baseSchema = z
    .string()
    .trim()
    .max(
      DESCRIPTION_MAX_LENGTH,
      `${fieldName} cannot exceed ${DESCRIPTION_MAX_LENGTH} characters`,
    );

  if (!options?.required) {
    return baseSchema.nullish();
  }

  return baseSchema.min(1, `${fieldName} is required.`);
}
