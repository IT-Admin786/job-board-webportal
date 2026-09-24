import { z } from "zod";

type CommonSchemaOptions = {
  name?: string;
  regex?: RegExp;
};

const DEFAULT_FIELD_NAME = "This field";

export const numberSchema = (options?: CommonSchemaOptions) => {
  return z.coerce.number<string>(`${options?.name ?? DEFAULT_FIELD_NAME}`);
};
