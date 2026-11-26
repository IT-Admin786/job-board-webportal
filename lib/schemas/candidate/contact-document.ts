import { z } from "zod";

import {
  booleanSchema,
  dateStringSchema,
  enumSchema,
  numberSchema,
  stringSchema,
  uuidSchema,
} from "@/lib/schemas/common";
import { ContactDocumentTypeEnum } from "@/lib/types";

/** Document entity as returned by GET /contact-documents and the upload endpoints. */
export const contactDocumentApiSchema = z.object({
  contactDocumentId: uuidSchema({ name: "Document ID" }),
  type: enumSchema(ContactDocumentTypeEnum, { name: "Document type" }),
  fileName: stringSchema({ name: "File name" }),
  mediaType: stringSchema({ name: "Media type" }),
  mimeType: stringSchema({ name: "MIME type" }),
  fileSize: numberSchema({ name: "File size" }),
  isPrimary: booleanSchema({ name: "Primary" }),
  createdAt: dateStringSchema({ name: "Uploaded at" }),
});

export const contactDocumentApiDataSchema = z.array(contactDocumentApiSchema);

export type ApiContactDocument = z.infer<typeof contactDocumentApiSchema>;
