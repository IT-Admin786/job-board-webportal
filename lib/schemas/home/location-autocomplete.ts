import { z } from "zod";

/** Minimal shape for GET /global/locations/autocomplete results — only what LocationSelectOption needs. */
export const locationAutocompleteApiSchema = z.object({
  placeId: z.string(),
  displayName: z.string(),
  latitude: z.string(),
  longitude: z.string(),
});

export const locationAutocompleteApiDataSchema = z.array(
  locationAutocompleteApiSchema,
);

export type ApiLocationAutocomplete = z.infer<
  typeof locationAutocompleteApiSchema
>;
