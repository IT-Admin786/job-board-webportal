import type { Metadata } from "next";

import { LegalDocument } from "@/components/legal";

import {
  PRIVACY_POLICY_INTRO,
  PRIVACY_POLICY_RELATED_DOCUMENTS,
  PRIVACY_POLICY_SECTIONS,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: PRIVACY_POLICY_INTRO,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      intro={PRIVACY_POLICY_INTRO}
      sections={PRIVACY_POLICY_SECTIONS}
      relatedDocuments={PRIVACY_POLICY_RELATED_DOCUMENTS}
    />
  );
}
