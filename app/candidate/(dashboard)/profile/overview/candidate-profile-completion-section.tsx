"use client";

import type { ApiContactDocument } from "@/lib/schemas";
import { useContactResume } from "@/hooks";
import { CandidateProfileCompletionCard } from "./candidate-profile-completion-card";

interface CandidateProfileCompletionSectionProps {
  documentsPromise: Promise<ApiPaginationResponse<ApiContactDocument[]>>;
  isContactComplete: boolean;
}

export function CandidateProfileCompletionSection({
  documentsPromise,
  isContactComplete,
}: CandidateProfileCompletionSectionProps) {
  const { resume, isLoading, isError } = useContactResume(documentsPromise);

  const completionSteps = [isContactComplete, resume !== undefined];
  const completionPercent = Math.round(
    (completionSteps.filter((isDone) => isDone).length /
      completionSteps.length) *
      100,
  );

  return (
    <CandidateProfileCompletionCard
      completionPercent={completionPercent}
      isLoading={isLoading}
      isError={isError}
    />
  );
}
