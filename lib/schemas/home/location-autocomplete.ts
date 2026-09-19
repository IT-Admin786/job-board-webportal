import { z } from "zod";

/** Minimal shape for GET /global/locations/autocomplete results — only what LocationSelectOption needs. */
export const locationAutocompleteApiSchema = z.object({
  placeId: z.string().optional(),
  displayName: z.string().optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
});

export const locationAutocompleteApiDataSchema = z.array(
  locationAutocompleteApiSchema,
);

export type ApiLocationAutocomplete = z.infer<
  typeof locationAutocompleteApiSchema
>;
