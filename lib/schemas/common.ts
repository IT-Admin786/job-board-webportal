import { z } from "zod";

import {
  COUNTRY_NAME_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH,
  DOCUMENT_ALLOWED_MIME_TYPES,
  DOCUMENT_MAX_SIZE_IN_BYTES,
  DOCUMENT_MAX_SIZE_IN_MB,
  NAME_REGEX,
  PASSWORD_RULES,
} from "@/lib/constants";
import { GenderEnum, type CommonSchemaOptions } from "@/lib/types";
import { getSchemaFieldName } from "@/lib/utils";

export const numberSchema = (options?: CommonSchemaOptions) => {
  const fieldName = getSchemaFieldName(options?.name);
  return z.coerce.number<string>(`${fieldName} is invalid`);
};

export const dateStringSchema = (options?: CommonSchemaOptions) => {
  const fieldName = getSchemaFieldName(options?.name);

  return z.coerce.date<string>(`${fieldName} is invalid`);
};

export const stringSchema = (options?: CommonSchemaOptions) => {
  const fieldName = getSchemaFieldName(options?.name);

  return z.string(`${fieldName} is invalid`).trim();
};

export function booleanSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);

  return z.boolean(`${fieldName} is invalid`);
}

export function enumSchema<TEnum extends z.core.util.EnumLike>(
  values: TEnum,
  options?: CommonSchemaOptions,
) {
  const fieldName = getSchemaFieldName(options?.name);

  return z.enum(values, `${fieldName} is invalid`);
}

export function uuidSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);

  return z.uuid(`${fieldName} is invalid`).trim();
}

/**
 * Validates a Name field
 */
export function nameSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);
  const pattern = options?.regex ?? NAME_REGEX;

  return stringSchema(options)
    .min(1, `${fieldName} is required.`)
    .max(
      COUNTRY_NAME_MAX_LENGTH,
      `${fieldName} cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
    )
    .regex(pattern, `${fieldName} contains invalid characters.`);
}

export function urlSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);

  return z.preprocess(
    (val) => {
      if (typeof val !== "string") return val;

      let trimmed = val.trim();
      if (!/^https?:\/\//i.test(trimmed)) {
        trimmed = `https://${trimmed}`;
      }
      return trimmed;
    },
    z.url(`${fieldName} is invalid`).trim(),
  );
}

export function genderSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);
  return z.enum(GenderEnum, `${fieldName} is invalid`);
}

export function mobileSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);
  return numberSchema(options).refine(
    (value) => value.toString().length === 10,
    `${fieldName} must be of 10 digits`,
  );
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

export function documentSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);

  return z
    .file(`${fieldName} is required.`)
    .max(
      DOCUMENT_MAX_SIZE_IN_BYTES,
      `${fieldName} cannot exceed ${DOCUMENT_MAX_SIZE_IN_MB}MB.`,
    )
    .mime(
      DOCUMENT_ALLOWED_MIME_TYPES,
      `${fieldName} must be a PDF, DOCX or image.`,
    );
}

/**
 * Dynamically composes a Zod password validation schema from `PASSWORD_RULES`.
 * Ensures a non-empty string and chains each rule's `isMet` predicate as a `.refine()` check
 * so UI checklist indicators and form validation share a single source of truth.
 */

export const passwordSchema = PASSWORD_RULES.reduce(
  (schema, rule) =>
    schema.refine(rule.isMet, `Password must have ${rule.label.toLowerCase()}`),
  stringSchema({ name: "Password" }).min(1, "Password is required"),
);
