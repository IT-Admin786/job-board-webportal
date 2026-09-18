import { z } from "zod";

/** Minimal shape for OpenStreetMap Nominatim's reverse-geocoding response. */
export const reverseGeocodeApiSchema = z.object({
  place_id: z.union([z.number(), z.string()]).optional(),
  display_name: z.string().optional(),
});

export type ApiReverseGeocode = z.infer<typeof reverseGeocodeApiSchema>;
