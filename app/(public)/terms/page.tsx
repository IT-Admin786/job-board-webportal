import type { Metadata } from "next";

import { LegalDocument } from "@/components/legal";

import {
  TERMS_OF_SERVICE_INTRO,
  TERMS_OF_SERVICE_RELATED_DOCUMENTS,
  TERMS_OF_SERVICE_SECTIONS,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: TERMS_OF_SERVICE_INTRO,
};

export default function TermsOfServicePage() {
  return (
    <LegalDocument
      title="Terms of Service"
      intro={TERMS_OF_SERVICE_INTRO}
      sections={TERMS_OF_SERVICE_SECTIONS}
      relatedDocuments={TERMS_OF_SERVICE_RELATED_DOCUMENTS}
    />
  );
}
