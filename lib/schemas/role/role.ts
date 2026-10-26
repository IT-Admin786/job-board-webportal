import { z } from "zod";

import { nameSchema, stringSchema, uuidSchema } from "@/lib/schemas/common";

export const roleSchema = z.object({
  roleId: uuidSchema(),
  name: nameSchema(),
  description: stringSchema().nullish(),
});
