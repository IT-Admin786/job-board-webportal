import { z } from "zod";

import { numberSchema, stringSchema, uuidSchema } from "@/lib/schemas/common";

export const addressSchema = z.object({
  addressLine1: stringSchema({ name: "Address line 1" }).nullish(),
  addressLine2: stringSchema({ name: "Address line 2" }).nullish(),
  city: stringSchema({ name: "City" }),
  state: stringSchema({ name: "State" }),
  stateCode: stringSchema({ name: "State code" }).nullish(),
  country: stringSchema({ name: "Country" }),
  countryCode: stringSchema({ name: "Country Code" }).nullish(),
  zipCode: numberSchema({ name: "Zip code" }),
  latitude: numberSchema({ name: "Latitude" }).nullish(),
  longitude: numberSchema({ name: "Longitude" }).nullish(),
});

/** Job's address, hydrated only on GET /jobs/:slug. */
export const addressApiSchema = addressSchema
  .omit({
    latitude: true,
    longitude: true,
  })
  .extend({
    addressId: uuidSchema({ name: "Address ID" }),
    location: z
      .object({
        type: z.literal("Point"),
        coordinates: z.tuple([numberSchema(), numberSchema()]),
      })
      .nullish(),
  });

export type AddressInput = z.input<typeof addressSchema>;
export type Address = z.infer<typeof addressSchema>;
export type ApiAddress = z.infer<typeof addressApiSchema>;
