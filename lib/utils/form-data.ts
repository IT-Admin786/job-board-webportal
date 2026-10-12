function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function appendFormDataValue(formData: FormData, key: string, value: unknown) {
  if (value === undefined || value === null || value === "") {
    return;
  }

  if (value instanceof Blob) {
    formData.append(key, value);
  } else if (value instanceof Date) {
    formData.append(key, value.toISOString());
  } else if (Array.isArray(value)) {
    value.forEach((item, index) =>
      appendFormDataValue(formData, `${key}[${index}]`, item),
    );
  } else if (isRecord(value)) {
    toFormData(value, formData, key);
  } else {
    formData.append(key, String(value));
  }
}

/** Serializes a record into multipart FormData using bracket notation, e.g. `educations[0][degree]`. Skips nullish and empty values. */
export function toFormData(
  record: Record<string, unknown>,
  formData = new FormData(),
  parentKey?: string,
): FormData {
  Object.entries(record).forEach(([key, value]) => {
    appendFormDataValue(
      formData,
      parentKey ? `${parentKey}[${key}]` : key,
      value,
    );
  });

  return formData;
}
