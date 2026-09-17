import { z } from "zod";

/** Job's address, hydrated only on GET /jobs/:slug. */
export const addressApiSchema = z.object({
  addressId: z.string(),
  addressLine1: z.string().nullish(),
  addressLine2: z.string().nullish(),
  city: z.string(),
  state: z.string(),
  stateCode: z.string(),
  country: z.string(),
  countryCode: z.string().nullish(),
  zipCode: z.string(),
});
