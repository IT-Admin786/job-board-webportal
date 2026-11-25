import { z } from "zod";

import { ContactDocumentTypeEnum } from "@/lib/types";

/** Document entity as returned by GET /contact-documents and the upload endpoints. */
export const contactDocumentApiSchema = z.object({
  contactDocumentId: z.string(),
  type: z.enum(ContactDocumentTypeEnum),
  fileName: z.string(),
  mediaType: z.string(),
  mimeType: z.string(),
  fileSize: z.number(),
  isPrimary: z.boolean(),
  createdAt: z.string(),
});

export const contactDocumentApiDataSchema = z.array(contactDocumentApiSchema);

export type ApiContactDocument = z.infer<typeof contactDocumentApiSchema>;
